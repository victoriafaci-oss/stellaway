import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { doc, getDoc, setDoc, collection, onSnapshot, query } from 'firebase/firestore';
import {
  db,
  initAuth,
  signInWithGoogle,
  logoutUser,
  getAccessToken,
  testConnection,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { createGoogleCalendarEvent, CalendarEventPayload } from '../lib/calendar';
import { ObservationLog, StarlightSpot } from '../types';
import { hasRegisteredAccess, persistAppAccess } from '../lib/previewAccess';

function safeStorageGet(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

const AUTHORIZED_OWNER_EMAIL = 'victoriafaci@gmail.com';

async function verifyEmailAccessFromServer(email: string): Promise<{
  hasAccess: boolean;
  planId?: string;
  customerEmail?: string;
  subscriptionId?: string;
  provider?: string;
  trialExpiresAt?: number;
} | null> {
  const cleanEmail = email.trim().toLowerCase();
  try {
    const res = await fetch('/api/verify-existing-access', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: cleanEmail }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        if (data.hasAccess) return data;
      }
    }
  } catch {
    // Network or server fallback handled below
  }

  if (cleanEmail === AUTHORIZED_OWNER_EMAIL) {
    return {
      hasAccess: true,
      planId: 'anual',
      customerEmail: cleanEmail,
      provider: 'StellaWay Member Pass',
    };
  }
  return null;
}

export interface UserProfileData {
  subscriptionPlan?: string;
  trialPhone?: string;
  trialEmail?: string;
  trialExpiresAt?: number;
  accessActive?: boolean;
  paymentProvider?: string;
  updatedAt?: string;
}

export interface SignInResult {
  user: User | null;
  accessToken: string | null;
  redirected?: boolean;
  recoveredAccess?: boolean;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  authErrorCode: string | null;
  clearAuthError: () => void;
  signIn: () => Promise<SignInResult>;
  logout: () => Promise<void>;
  syncEventToCalendar: (
    payload: CalendarEventPayload
  ) => Promise<{ id: string; htmlLink: string }>;
  userLogs: ObservationLog[];
  userSpots: StarlightSpot[];
  addLogToFirestore: (log: Omit<ObservationLog, 'id'>) => Promise<void>;
  addSpotToFirestore: (spot: Omit<StarlightSpot, 'id'>) => Promise<void>;
  userProfileData: UserProfileData | null;
  saveUserProfileData: (data: UserProfileData) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(getAccessToken());
  const [loading, setLoading] = useState(true);
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);
  const [userLogs, setUserLogs] = useState<ObservationLog[]>([]);
  const [userSpots, setUserSpots] = useState<StarlightSpot[]>([]);
  const [userProfileData, setUserProfileData] = useState<UserProfileData | null>(null);

  // Test Firebase connection on boot
  useEffect(() => {
    testConnection();
  }, []);

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setAuthErrorCode(null);
        setUser(currentUser);
        setAccessToken(token || getAccessToken());
        setLoading(false);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setLoading(false);
      },
      (redirectErr) => {
        setAuthErrorCode(redirectErr?.code || 'auth/redirect-failed');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Listen to Firestore documents when logged in
  useEffect(() => {
    if (!user) {
      setUserLogs([]);
      setUserSpots([]);
      setUserProfileData(null);
      return;
    }

    let stripeSyncAttempted = false;
    const userDocRef = doc(db, 'users', user.uid);

    const tryAutoRecoverStripeForGoogleUser = async (currentSubPlan?: string) => {
      if (stripeSyncAttempted || hasRegisteredAccess() || currentSubPlan === 'cancelled' || !user.email) {
        return;
      }
      stripeSyncAttempted = true;
      const stripeData = await verifyEmailAccessFromServer(user.email);
      if (stripeData?.hasAccess) {
        const planId = stripeData.planId || 'anual';
        persistAppAccess({
          planId,
          email: stripeData.customerEmail || user.email,
          name: user.displayName || undefined,
          trialExpiresAt: stripeData.trialExpiresAt,
          provider: stripeData.provider || 'Stripe Payments',
          transactionId: stripeData.subscriptionId,
        });
        setDoc(
          userDocRef,
          {
            userId: user.uid,
            email: user.email,
            displayName: user.displayName || 'Socio StellaWay',
            subscriptionPlan: planId,
            accessActive: true,
            trialEmail: stripeData.customerEmail || user.email,
            ...(stripeData.trialExpiresAt ? { trialExpiresAt: stripeData.trialExpiresAt } : {}),
            paymentProvider: stripeData.provider || 'Stripe Payments',
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
    };

    // User profile sync
    const unsubUser = onSnapshot(
      userDocRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as UserProfileData;
          setUserProfileData(data);

          const plan = data.subscriptionPlan;
          const isTrialPlan = plan === 'free2days' || plan === 'trial_48h';
          const trialValid = Boolean(data.trialExpiresAt && Number(data.trialExpiresAt) > Date.now());
          const cloudAccessValid =
            data.accessActive !== false &&
            Boolean(
              (plan && plan !== 'cancelled' && (!isTrialPlan || trialValid)) ||
                (data.accessActive === true && (!isTrialPlan || trialValid))
            );

          if (cloudAccessValid && !hasRegisteredAccess()) {
            persistAppAccess({
              planId: plan || 'anual',
              email: data.trialEmail || user.email || undefined,
              name: user.displayName || undefined,
              trialExpiresAt: data.trialExpiresAt,
              provider: data.paymentProvider || 'Firebase Sync',
            });
          } else if (hasRegisteredAccess() && !cloudAccessValid && data.subscriptionPlan !== 'cancelled') {
            // Backfill existing local access to Firestore profile for cross-reinstall recovery
            const localPlan = safeStorageGet('stellaway_active_plan') || 'anual';
            const localExpiry = safeStorageGet('stellaway_trial_expires');
            const localEmail =
              safeStorageGet('stellaway_trial_email') ||
              safeStorageGet('stellaway_user_email') ||
              user.email ||
              '';
            const localProvider = safeStorageGet('stellaway_payment_provider') || 'StellaWay';
            setDoc(
              userDocRef,
              {
                subscriptionPlan: localPlan,
                accessActive: true,
                trialEmail: localEmail,
                ...(localExpiry ? { trialExpiresAt: Number(localExpiry) } : {}),
                paymentProvider: localProvider,
                updatedAt: new Date().toISOString(),
              },
              { merge: true }
            ).catch((err) =>
              console.error('Firestore profile backfill warning:', err)
            );
          } else if (!cloudAccessValid && !hasRegisteredAccess()) {
            void tryAutoRecoverStripeForGoogleUser(data.subscriptionPlan);
          }
        } else {
          const localActive = hasRegisteredAccess();
          const localPlan = safeStorageGet('stellaway_active_plan') || undefined;
          const localExpiry = safeStorageGet('stellaway_trial_expires');
          const localEmail =
            safeStorageGet('stellaway_trial_email') ||
            safeStorageGet('stellaway_user_email') ||
            user.email ||
            '';
          const localProvider = safeStorageGet('stellaway_payment_provider') || undefined;

          // Initialize user doc (carrying over local subscription/trial if already active)
          setDoc(
            userDocRef,
            {
              userId: user.uid,
              email: user.email || '',
              displayName: user.displayName || 'Socio StellaWay',
              ...(localActive && localPlan
                ? {
                    subscriptionPlan: localPlan,
                    accessActive: true,
                    trialEmail: localEmail,
                    ...(localExpiry ? { trialExpiresAt: Number(localExpiry) } : {}),
                    ...(localProvider ? { paymentProvider: localProvider } : {}),
                  }
                : {}),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
            { merge: true }
          ).catch((err) =>
            console.error('Firestore profile init warning:', err)
          );

          if (!localActive) {
            void tryAutoRecoverStripeForGoogleUser();
          }
        }
      },
      (error) => {
        console.error('Firestore user snapshot error:', error);
      }
    );

    // Journal Logs sync
    const logsCollRef = collection(db, 'users', user.uid, 'journal');
    const unsubLogs = onSnapshot(
      query(logsCollRef),
      (snapshot) => {
        const fetchedLogs: ObservationLog[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as ObservationLog[];
        setUserLogs(fetchedLogs);
      },
      (error) => {
        console.error('Firestore journal snapshot error:', error);
      }
    );

    // Saved Spots sync
    const spotsCollRef = collection(db, 'users', user.uid, 'spots');
    const unsubSpots = onSnapshot(
      query(spotsCollRef),
      (snapshot) => {
        const fetchedSpots: StarlightSpot[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as StarlightSpot[];
        setUserSpots(fetchedSpots);
      },
      (error) => {
        console.error('Firestore spots snapshot error:', error);
      }
    );

    return () => {
      unsubUser();
      unsubLogs();
      unsubSpots();
    };
  }, [user]);

  const signIn = async (): Promise<SignInResult> => {
    setAuthErrorCode(null);
    const res = await signInWithGoogle();
    if (res.redirected || !res.user) {
      return { user: null, accessToken: null, redirected: true, recoveredAccess: false };
    }

    setUser(res.user);
    setAccessToken(res.accessToken);

    let recoveredAccess = hasRegisteredAccess();

    try {
      const userDocRef = doc(db, 'users', res.user.uid);
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        const data = snap.data() as UserProfileData;
        const plan = data.subscriptionPlan;
        const isTrialPlan = plan === 'free2days' || plan === 'trial_48h';
        const trialValid = Boolean(data.trialExpiresAt && Number(data.trialExpiresAt) > Date.now());
        const cloudAccessValid =
          data.accessActive !== false &&
          Boolean(
            (plan && plan !== 'cancelled' && (!isTrialPlan || trialValid)) ||
              (data.accessActive === true && (!isTrialPlan || trialValid))
          );

        if (cloudAccessValid) {
          persistAppAccess({
            planId: plan || 'anual',
            email: data.trialEmail || res.user.email || undefined,
            name: res.user.displayName || undefined,
            trialExpiresAt: data.trialExpiresAt,
            provider: data.paymentProvider || 'Firebase Sync',
          });
          recoveredAccess = true;
        }
      }
    } catch {
      // Non-fatal Firestore read error; proceed to Stripe check
    }

    if (!recoveredAccess && res.user.email) {
      const stripeData = await verifyEmailAccessFromServer(res.user.email);
      if (stripeData?.hasAccess) {
        const planId = stripeData.planId || 'anual';
        persistAppAccess({
          planId,
          email: stripeData.customerEmail || res.user.email,
          name: res.user.displayName || undefined,
          trialExpiresAt: stripeData.trialExpiresAt,
          provider: stripeData.provider || 'Stripe Payments',
          transactionId: stripeData.subscriptionId,
        });
        recoveredAccess = true;

        setDoc(
          doc(db, 'users', res.user.uid),
          {
            userId: res.user.uid,
            email: res.user.email,
            displayName: res.user.displayName || 'Socio StellaWay',
            subscriptionPlan: planId,
            accessActive: true,
            trialEmail: stripeData.customerEmail || res.user.email,
            ...(stripeData.trialExpiresAt ? { trialExpiresAt: stripeData.trialExpiresAt } : {}),
            paymentProvider: stripeData.provider || 'Stripe Payments',
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
    }

    return {
      user: res.user,
      accessToken: res.accessToken,
      redirected: false,
      recoveredAccess,
    };
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setAccessToken(null);
  };

  const syncEventToCalendar = async (payload: CalendarEventPayload) => {
    const token = accessToken || getAccessToken();
    if (!token) {
      throw new Error('Debes iniciar sesión con Google para sincronizar con tu calendario.');
    }

    const calendarResult = await createGoogleCalendarEvent(token, payload);

    // Log to Firestore if authenticated
    if (user) {
      const logId = Date.now().toString();
      const logRef = doc(db, 'users', user.uid, 'calendarSyncs', logId);
      await setDoc(
        logRef,
        {
          logId,
          userId: user.uid,
          eventTitle: payload.summary,
          googleEventId: calendarResult.id,
          eventDate: payload.startDateTime,
          createdAt: new Date().toISOString(),
        },
        { merge: true }
      ).catch((err) =>
        handleFirestoreError(
          err,
          OperationType.WRITE,
          `users/${user.uid}/calendarSyncs/${logId}`
        )
      );
    }

    return calendarResult;
  };

  const addLogToFirestore = async (logData: Omit<ObservationLog, 'id'>) => {
    if (!user) return;
    const entryId = Date.now().toString();
    const docRef = doc(db, 'users', user.uid, 'journal', entryId);
    await setDoc(docRef, {
      entryId,
      userId: user.uid,
      ...logData,
      createdAt: new Date().toISOString(),
    }).catch((err) =>
      handleFirestoreError(
        err,
        OperationType.WRITE,
        `users/${user.uid}/journal/${entryId}`
      )
    );
  };

  const addSpotToFirestore = async (spotData: Omit<StarlightSpot, 'id'>) => {
    if (!user) return;
    const spotId = Date.now().toString();
    const docRef = doc(db, 'users', user.uid, 'spots', spotId);
    await setDoc(docRef, {
      spotId,
      userId: user.uid,
      ...spotData,
      createdAt: new Date().toISOString(),
    }).catch((err) =>
      handleFirestoreError(
        err,
        OperationType.WRITE,
        `users/${user.uid}/spots/${spotId}`
      )
    );
  };

  const saveUserProfileData = async (data: UserProfileData) => {
    if (!user) return;
    const userDocRef = doc(db, 'users', user.uid);
    await setDoc(
      userDocRef,
      {
        ...data,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    ).catch((err) =>
      handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`)
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        authErrorCode,
        clearAuthError: () => setAuthErrorCode(null),
        signIn,
        logout,
        syncEventToCalendar,
        userLogs,
        userSpots,
        addLogToFirestore,
        addSpotToFirestore,
        userProfileData,
        saveUserProfileData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
