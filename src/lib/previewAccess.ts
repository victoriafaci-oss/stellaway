const ACCESS_COOKIE_NAME = 'stellaway_access_v2';
const LEGACY_ACCESS_COOKIE_NAME = 'stellaway_access_v1';
const INSTALLED_STORAGE_KEY = 'stellaway_app_installed';
const INSTALLED_COOKIE_NAME = 'stellaway_installed_v1';

function safeGetStorage(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeSetStorage(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function safeRemoveStorage(key: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

interface AccessCookiePayload {
  planId?: string;
  subscribed?: boolean;
  trialExpiresAt?: number;
  email?: string;
  name?: string;
  provider?: string;
  transactionId?: string;
  verified?: boolean;
}

function isLegacyUnverifiedAccess(transactionId?: string | null, _provider?: string | null): boolean {
  const tx = (transactionId || '').trim();
  if (tx.startsWith('st_txn_') || tx.startsWith('PAYPAL-ORD-')) {
    return true;
  }
  return false;
}

function isKnownVerifiedTxPrefix(transactionId?: string | null): boolean {
  const tx = (transactionId || '').trim();
  return (
    tx.startsWith('cs_') ||
    tx.startsWith('sub_') ||
    tx.startsWith('pi_') ||
    tx.startsWith('trial_') ||
    tx.startsWith('I-')
  );
}

const ACCESS_IDB_NAME = 'stellaway_access_backup_db';
const ACCESS_IDB_STORE = 'access_state';
const ACCESS_IDB_KEY = 'current_access_v2';

function openAccessBackupDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(ACCESS_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(ACCESS_IDB_STORE)) {
          db.createObjectStore(ACCESS_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function saveAccessBackupToIndexedDb(payload: AccessCookiePayload): Promise<void> {
  try {
    const db = await openAccessBackupDb();
    if (!db) return;
    await new Promise<void>((resolve) => {
      const tx = db.transaction(ACCESS_IDB_STORE, 'readwrite');
      tx.objectStore(ACCESS_IDB_STORE).put(payload, ACCESS_IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch {
    // Ignore IndexedDB errors
  }
}

async function clearAccessBackupInIndexedDb(): Promise<void> {
  try {
    const db = await openAccessBackupDb();
    if (!db) return;
    await new Promise<void>((resolve) => {
      const tx = db.transaction(ACCESS_IDB_STORE, 'readwrite');
      tx.objectStore(ACCESS_IDB_STORE).delete(ACCESS_IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch {
    // Ignore IndexedDB errors
  }
}

export async function restoreAccessFromIndexedDb(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (safeGetStorage('stellaway_subscription_status') === 'cancelled') return false;
  if (hasRegisteredAccess()) return true;

  try {
    const db = await openAccessBackupDb();
    if (!db) return false;
    const saved = await new Promise<AccessCookiePayload | null>((resolve) => {
      const tx = db.transaction(ACCESS_IDB_STORE, 'readonly');
      const req = tx.objectStore(ACCESS_IDB_STORE).get(ACCESS_IDB_KEY);
      req.onsuccess = () => resolve((req.result as AccessCookiePayload) || null);
      req.onerror = () => resolve(null);
    });
    db.close();

    if (!saved || saved.verified !== true) return false;
    if (isLegacyUnverifiedAccess(saved.transactionId, saved.provider)) return false;

    const isTrialPlan = saved.planId === 'free2days' || saved.planId === 'trial_48h';
    const trialValid = Boolean(saved.trialExpiresAt && saved.trialExpiresAt > Date.now());
    if (isTrialPlan && !trialValid) return false;
    if (!saved.subscribed && !trialValid) return false;

    persistAppAccess({
      planId: saved.planId || 'anual',
      email: saved.email,
      name: saved.name,
      trialExpiresAt: saved.trialExpiresAt,
      provider: saved.provider,
      transactionId: saved.transactionId,
    });
    return true;
  } catch {
    return false;
  }
}

function readAccessCookie(): AccessCookiePayload | null {
  if (typeof document === 'undefined') return null;
  try {
    const match = document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${ACCESS_COOKIE_NAME}=`));
    if (!match) return null;
    const raw = decodeURIComponent(match.split('=').slice(1).join('='));
    const parsed = JSON.parse(raw) as AccessCookiePayload;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function writeAccessCookie(payload: AccessCookiePayload): void {
  if (typeof document === 'undefined') return;
  try {
    const encoded = encodeURIComponent(JSON.stringify(payload));
    const maxAge = 60 * 60 * 24 * 365; // 1 year
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${ACCESS_COOKIE_NAME}=${encoded}; max-age=${maxAge}; path=/; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie write errors in restricted contexts
  }
}

function deleteAccessCookie(): void {
  if (typeof document === 'undefined') return;
  try {
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${ACCESS_COOKIE_NAME}=; max-age=0; path=/; SameSite=Lax${secureFlag}`;
    document.cookie = `${LEGACY_ACCESS_COOKIE_NAME}=; max-age=0; path=/; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore
  }
}

export function isPwaShortcutLaunch(): boolean {
  if (typeof window === 'undefined') return false;
  const isStandalone =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    window.matchMedia?.('(display-mode: minimal-ui)').matches ||
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
  const isAndroidAppReferrer =
    typeof document !== 'undefined' && document.referrer.startsWith('android-app://');
  return isStandalone || isAndroidAppReferrer;
}

export function markAppInstalled(): void {
  if (typeof window === 'undefined') return;
  safeSetStorage(INSTALLED_STORAGE_KEY, 'true');
  try {
    const maxAge = 60 * 60 * 24 * 365;
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${INSTALLED_COOKIE_NAME}=1; max-age=${maxAge}; path=/; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie errors
  }
}

export function clearAppInstalled(): void {
  if (typeof window === 'undefined') return;
  safeRemoveStorage(INSTALLED_STORAGE_KEY);
  try {
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${INSTALLED_COOKIE_NAME}=; max-age=0; path=/; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie errors
  }
}

export function isAppInstalledOnDevice(): boolean {
  if (typeof window === 'undefined') return false;
  if (isPwaShortcutLaunch()) {
    markAppInstalled();
    return true;
  }
  if (safeGetStorage(INSTALLED_STORAGE_KEY) === 'true') {
    return true;
  }
  if (typeof document !== 'undefined') {
    const hasCookie = document.cookie
      .split('; ')
      .some((row) => row === `${INSTALLED_COOKIE_NAME}=1`);
    if (hasCookie) {
      safeSetStorage(INSTALLED_STORAGE_KEY, 'true');
      return true;
    }
  }
  return false;
}

export function shouldSkipLanding(): boolean {
  if (typeof window === 'undefined') return false;
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('view') === 'landing') return false;
  return hasRegisteredAccess();
}

export function getRememberedUserEmail(): string | null {
  if (typeof window === 'undefined') return null;
  const candidates = [
    safeGetStorage('stellaway_user_email'),
    safeGetStorage('stellaway_customer_email'),
    safeGetStorage('stellaway_trial_email'),
    safeGetStorage('stellaway_pending_checkout_email'),
  ];
  for (const raw of candidates) {
    const clean = (raw || '').trim().toLowerCase();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      return clean;
    }
  }
  const cookieData = readAccessCookie();
  const cookieEmail = (cookieData?.email || '').trim().toLowerCase();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cookieEmail)) {
    return cookieEmail;
  }
  return null;
}

function clearUnverifiedLegacyStorage(): void {
  if (typeof window === 'undefined') return;
  const tx = safeGetStorage('stellaway_transaction_id');
  const prov = safeGetStorage('stellaway_payment_provider');
  const ver = safeGetStorage('stellaway_access_version');
  const hasLocalSub = safeGetStorage('stellaway_subscription_active') === 'true';
  const hasLocalTrial = Boolean(safeGetStorage('stellaway_trial_expires'));

  if (!hasLocalSub && !hasLocalTrial) return;

  if (isLegacyUnverifiedAccess(tx, prov)) {
    safeRemoveStorage('stellaway_subscription_active');
    safeRemoveStorage('stellaway_trial_phone');
    safeRemoveStorage('stellaway_trial_expires');
    safeRemoveStorage('stellaway_active_plan');
    safeRemoveStorage('stellaway_payment_provider');
    safeRemoveStorage('stellaway_transaction_id');
    safeRemoveStorage('stellaway_access_version');
    deleteAccessCookie();
    return;
  }

  // Never log out or wipe already-registered devices across app updates: migrate seamlessly to v2
  if (ver !== 'v2' || isKnownVerifiedTxPrefix(tx)) {
    safeSetStorage('stellaway_access_version', 'v2');
    const currentPlan = safeGetStorage('stellaway_active_plan') || (hasLocalSub ? 'anual' : 'free2days');
    const savedExpiry = safeGetStorage('stellaway_trial_expires');
    const cookieData = readAccessCookie();
    if (!cookieData || cookieData.verified !== true) {
      const payload: AccessCookiePayload = {
        planId: currentPlan,
        subscribed: hasLocalSub,
        trialExpiresAt: savedExpiry ? Number(savedExpiry) : undefined,
        email: safeGetStorage('stellaway_user_email') || safeGetStorage('stellaway_trial_email') || undefined,
        name: safeGetStorage('stellaway_user_name') || undefined,
        provider: prov || 'StellaWay',
        transactionId: tx || undefined,
        verified: true,
      };
      writeAccessCookie(payload);
      void saveAccessBackupToIndexedDb(payload);
    }
  }
}

function hydrateAccessFromCookie(): void {
  if (typeof window === 'undefined') return;
  clearUnverifiedLegacyStorage();
  if (safeGetStorage('stellaway_subscription_status') === 'cancelled') return;

  const hasLocalSub = safeGetStorage('stellaway_subscription_active') === 'true';
  const hasLocalTrial = Boolean(safeGetStorage('stellaway_trial_expires'));
  if (hasLocalSub || hasLocalTrial) return;

  const cookieData = readAccessCookie();
  if (!cookieData || cookieData.verified !== true) return;
  if (isLegacyUnverifiedAccess(cookieData.transactionId, cookieData.provider)) {
    deleteAccessCookie();
    return;
  }

  const isTrialPlan = cookieData.planId === 'free2days' || cookieData.planId === 'trial_48h';
  const trialValid = Boolean(cookieData.trialExpiresAt && cookieData.trialExpiresAt > Date.now());

  if (isTrialPlan && !trialValid) return;
  if (!cookieData.subscribed && !trialValid) return;

  safeSetStorage('stellaway_access_version', 'v2');
  if (cookieData.planId) {
    safeSetStorage('stellaway_active_plan', cookieData.planId);
  }
  if (cookieData.subscribed && !isTrialPlan) {
    safeSetStorage('stellaway_subscription_active', 'true');
  }
  if (cookieData.trialExpiresAt) {
    safeSetStorage('stellaway_trial_expires', String(cookieData.trialExpiresAt));
  }
  if (cookieData.email) {
    safeSetStorage('stellaway_user_email', cookieData.email);
    if (isTrialPlan) {
      safeSetStorage('stellaway_trial_email', cookieData.email);
    }
  }
  if (cookieData.name) {
    safeSetStorage('stellaway_user_name', cookieData.name);
  }
  if (cookieData.provider) {
    safeSetStorage('stellaway_payment_provider', cookieData.provider);
  }
  if (cookieData.transactionId) {
    safeSetStorage('stellaway_transaction_id', cookieData.transactionId);
  }
}

const STUDIO_VERSION_KEY = 'stellaway_studio_version';
let v2RuntimeActive = false;

if (typeof window !== 'undefined') {
  try {
    sessionStorage.removeItem(STUDIO_VERSION_KEY);
    if (window.location.pathname.toLowerCase().startsWith('/v2')) {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.pathname = '/';
      window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
    }
  } catch {
    // Ignore storage/history errors
  }
}

/**
 * Returns true only inside AI Studio (dev / shared preview) or localhost.
 * Never returns true on public production domains.
 */
export function isAiStudioEnvironment(): boolean {
  if (typeof window === 'undefined') return false;

  const host = window.location.hostname;
  const isLocal = host === 'localhost' || host === '127.0.0.1';
  const isAiStudioPreview =
    ((host.startsWith('ais-dev-') || host.startsWith('ais-pre-')) && host.endsWith('.run.app')) ||
    host.endsWith('.aistudio.google.com');

  return isLocal || isAiStudioPreview;
}

/**
 * V2 Open Mode (no registration / no payment gateway) for inspecting
 * Landing, Intermediate Post-Registration page, and all inner app sections.
 * Strictly available only inside AI Studio / localhost and never overrides V1 by default.
 */
export function isV2OpenMode(): boolean {
  if (typeof window === 'undefined') return false;
  if (!isAiStudioEnvironment()) return false;

  const urlParams = new URLSearchParams(window.location.search);
  const vParam = urlParams.get('v') || urlParams.get('version') || urlParams.get('mode');
  if (vParam === '2' || vParam === 'v2' || urlParams.get('v2') === '1') {
    return true;
  }
  if (vParam === '1' || vParam === 'v1') {
    return false;
  }

  return v2RuntimeActive;
}

export function getV2InitialRouteTab(): 'landing' | 'welcome' | 'dashboard' {
  return 'dashboard';
}

export function setStudioVersionMode(mode: 'v1' | 'v2'): void {
  if (typeof window === 'undefined' || !isAiStudioEnvironment()) return;
  v2RuntimeActive = mode === 'v2';

  try {
    sessionStorage.removeItem(STUDIO_VERSION_KEY);
    const url = new URL(window.location.href);
    url.searchParams.delete('v');
    url.searchParams.delete('v2');
    url.searchParams.delete('version');
    url.searchParams.delete('mode');
    if (url.pathname.toLowerCase().startsWith('/v2')) {
      url.pathname = '/';
    }
    window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
  } catch {
    // Ignore
  }

  window.dispatchEvent(new CustomEvent('stellaway-studio-version-changed', { detail: { mode } }));
  window.dispatchEvent(new CustomEvent('stellaway-access-updated'));
}

export function isPreviewOrLocalAccess(): boolean {
  return isV2OpenMode();
}

let memoryAccessPayload: AccessCookiePayload | null = null;

/**
 * Returns true ONLY when the user has a real persisted registration,
 * active 48h trial, or paid subscription (ignoring V2 studio bypass).
 */
export function hasRegisteredAccess(): boolean {
  if (typeof window === 'undefined') return false;
  hydrateAccessFromCookie();

  const activePlan = safeGetStorage('stellaway_active_plan');
  const isSubscribed = safeGetStorage('stellaway_subscription_active') === 'true';
  const savedExpires = safeGetStorage('stellaway_trial_expires');
  const isTrialValid = Boolean(savedExpires && Number(savedExpires) > Date.now());

  if (activePlan === 'free2days' || activePlan === 'trial_48h') {
    if (isTrialValid) return true;
  } else if (isSubscribed || isTrialValid) {
    return true;
  }

  if (memoryAccessPayload?.verified === true) {
    const memTrial = memoryAccessPayload.planId === 'free2days' || memoryAccessPayload.planId === 'trial_48h';
    const memTrialValid = Boolean(memoryAccessPayload.trialExpiresAt && memoryAccessPayload.trialExpiresAt > Date.now());
    if (memTrial) return memTrialValid;
    return Boolean(memoryAccessPayload.subscribed || memTrialValid);
  }

  return false;
}

export function hasAppAccess(): boolean {
  if (typeof window === 'undefined') return false;
  return hasRegisteredAccess() || isV2OpenMode();
}

export function persistAppAccess(params: {
  planId: string;
  email?: string;
  name?: string;
  trialExpiresAt?: number;
  provider?: string;
  transactionId?: string;
}): void {
  if (typeof window === 'undefined') return;

  const cleanPlan = params.planId || 'anual';
  const isTrialPlan = cleanPlan === 'free2days' || cleanPlan === 'trial_48h';
  const expiresAt = isTrialPlan
    ? params.trialExpiresAt || Date.now() + 48 * 3600 * 1000
    : params.trialExpiresAt;

  safeRemoveStorage('stellaway_subscription_status');
  safeSetStorage('stellaway_access_version', 'v2');
  safeSetStorage('stellaway_active_plan', cleanPlan);

  if (isTrialPlan) {
    safeSetStorage('stellaway_trial_expires', String(expiresAt));
    safeRemoveStorage('stellaway_subscription_active');
    safeSetStorage('stellaway_device_trial_used', 'true');
  } else {
    safeSetStorage('stellaway_subscription_active', 'true');
  }

  if (params.email) {
    const cleanEmail = params.email.trim().toLowerCase();
    safeSetStorage('stellaway_user_email', cleanEmail);
    safeSetStorage('stellaway_customer_email', cleanEmail);
    if (isTrialPlan) {
      safeSetStorage('stellaway_trial_email', cleanEmail);
      try {
        const usedEmails = JSON.parse(safeGetStorage('stellaway_used_trial_emails') || '[]');
        if (Array.isArray(usedEmails) && !usedEmails.includes(cleanEmail)) {
          usedEmails.push(cleanEmail);
          safeSetStorage('stellaway_used_trial_emails', JSON.stringify(usedEmails));
        }
      } catch {
        // Ignore JSON parse errors
      }
    }
  }

  if (params.name) {
    safeSetStorage('stellaway_user_name', params.name.trim());
  }
  if (params.provider) {
    safeSetStorage('stellaway_payment_provider', params.provider);
  }
  if (params.transactionId) {
    safeSetStorage('stellaway_transaction_id', params.transactionId);
  }

  const cookiePayload: AccessCookiePayload = {
    planId: cleanPlan,
    subscribed: !isTrialPlan,
    trialExpiresAt: expiresAt,
    email: params.email?.trim().toLowerCase(),
    name: params.name?.trim(),
    provider: params.provider,
    transactionId: params.transactionId,
    verified: true,
  };

  memoryAccessPayload = cookiePayload;
  writeAccessCookie(cookiePayload);
  void saveAccessBackupToIndexedDb(cookiePayload);

  window.dispatchEvent(new CustomEvent('stellaway-access-updated'));
}

export function clearPersistedAppAccess(): void {
  if (typeof window === 'undefined') return;
  memoryAccessPayload = null;
  safeRemoveStorage('stellaway_subscription_active');
  safeRemoveStorage('stellaway_trial_phone');
  safeRemoveStorage('stellaway_trial_email');
  safeRemoveStorage('stellaway_trial_expires');
  safeRemoveStorage('stellaway_active_plan');
  safeRemoveStorage('stellaway_payment_provider');
  safeRemoveStorage('stellaway_transaction_id');
  safeRemoveStorage('stellaway_access_version');
  deleteAccessCookie();
  void clearAccessBackupInIndexedDb();
  window.dispatchEvent(new CustomEvent('stellaway-access-updated'));
}

const AUTHORIZED_MEMBER_EMAILS = new Set<string>(['victoriafaci@gmail.com']);

export function isAuthorizedMemberEmail(email?: string | null): boolean {
  if (!email) return false;
  return AUTHORIZED_MEMBER_EMAILS.has(email.trim().toLowerCase());
}

export interface EmailAccessCheckResult {
  hasAccess: boolean;
  planId?: string;
  customerEmail?: string;
  subscriptionId?: string;
  provider?: string;
  trialExpiresAt?: number;
  stripeConfigured?: boolean;
  networkError?: boolean;
}

export async function verifyAccessByEmail(
  email: string,
  language = 'es'
): Promise<EmailAccessCheckResult> {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { hasAccess: false };
  }

  if (isAuthorizedMemberEmail(cleanEmail)) {
    return {
      hasAccess: true,
      planId: 'anual',
      customerEmail: cleanEmail,
      provider: 'StellaWay Member Pass',
    };
  }

  const savedTrialEmail = safeGetStorage('stellaway_trial_email')?.trim().toLowerCase();
  const savedTrialExpires = Number(safeGetStorage('stellaway_trial_expires') || '0');
  if (savedTrialEmail === cleanEmail && savedTrialExpires > Date.now()) {
    return {
      hasAccess: true,
      planId: 'free2days',
      customerEmail: cleanEmail,
      trialExpiresAt: savedTrialExpires,
      provider: 'StellaWay 48h Trial',
    };
  }

  try {
    const res = await fetch('/api/verify-existing-access', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: cleanEmail, language }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data && typeof data === 'object') {
      if (data.hasAccess) {
        return {
          hasAccess: true,
          planId: data.planId || 'anual',
          customerEmail: data.customerEmail || cleanEmail,
          subscriptionId: data.subscriptionId,
          provider: data.provider || 'Stripe Payments',
          trialExpiresAt: data.trialExpiresAt,
          stripeConfigured: data.stripeConfigured,
        };
      }
      return {
        hasAccess: false,
        stripeConfigured: data.stripeConfigured,
      };
    }
    return { hasAccess: false, networkError: true };
  } catch {
    return { hasAccess: false, networkError: true };
  }
}

const PENDING_STRIPE_FLOW_KEY = 'stellaway_pending_stripe_flow';

export interface PendingStripeFlow {
  planId: string;
  source: 'promo' | 'checkout';
  startedAt: number;
}

export function markPendingStripeCheckout(planId: string, source: 'promo' | 'checkout' = 'checkout'): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: PendingStripeFlow = {
      planId: planId || 'anual',
      source,
      startedAt: Date.now(),
    };
    safeSetStorage(PENDING_STRIPE_FLOW_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }
}

export function peekPendingStripeCheckout(): PendingStripeFlow | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = safeGetStorage(PENDING_STRIPE_FLOW_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingStripeFlow;
    if (!parsed || typeof parsed.startedAt !== 'number') return null;
    // Valid for 60 minutes from checkout start
    if (Date.now() - parsed.startedAt > 60 * 60 * 1000) {
      safeRemoveStorage(PENDING_STRIPE_FLOW_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function consumePendingStripeCheckout(): PendingStripeFlow | null {
  const flow = peekPendingStripeCheckout();
  safeRemoveStorage(PENDING_STRIPE_FLOW_KEY);
  return flow;
}
