const ACCESS_COOKIE_NAME = 'stellaway_access_v2';
const LEGACY_ACCESS_COOKIE_NAME = 'stellaway_access_v1';
const INSTALLED_STORAGE_KEY = 'stellaway_app_installed';
const INSTALLED_COOKIE_NAME = 'stellaway_installed_v1';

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

function isLegacyUnverifiedAccess(transactionId?: string | null, provider?: string | null): boolean {
  const tx = (transactionId || '').trim();
  const prov = (provider || '').trim().toLowerCase();
  if (tx === 'stripe_checkout_success' || tx.startsWith('st_txn_') || tx.startsWith('PAYPAL-ORD-')) {
    return true;
  }
  if (!tx && (prov.includes('paypal') || prov.includes('stripe'))) {
    return true;
  }
  return false;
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
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('source') === 'pwa') return true;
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
  try {
    localStorage.setItem(INSTALLED_STORAGE_KEY, 'true');
  } catch {
    // Ignore storage errors
  }
  try {
    const maxAge = 60 * 60 * 24 * 365;
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${INSTALLED_COOKIE_NAME}=1; max-age=${maxAge}; path=/; SameSite=Lax${secureFlag}`;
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
  try {
    if (localStorage.getItem(INSTALLED_STORAGE_KEY) === 'true') {
      return true;
    }
  } catch {
    // Ignore storage errors
  }
  if (typeof document !== 'undefined') {
    const hasCookie = document.cookie
      .split('; ')
      .some((row) => row === `${INSTALLED_COOKIE_NAME}=1`);
    if (hasCookie) {
      try {
        localStorage.setItem(INSTALLED_STORAGE_KEY, 'true');
      } catch {
        // Ignore
      }
      return true;
    }
  }
  return false;
}

export function shouldSkipLanding(): boolean {
  if (typeof window === 'undefined') return false;
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('view') === 'landing') return false;
  return isPwaShortcutLaunch() || hasRegisteredAccess();
}

function clearUnverifiedLegacyStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    const tx = localStorage.getItem('stellaway_transaction_id');
    const prov = localStorage.getItem('stellaway_payment_provider');
    const ver = localStorage.getItem('stellaway_access_version');
    const hasLocalSub = localStorage.getItem('stellaway_subscription_active') === 'true';
    const hasLocalTrial = Boolean(localStorage.getItem('stellaway_trial_expires'));

    if ((hasLocalSub || hasLocalTrial) && (ver !== 'v2' || isLegacyUnverifiedAccess(tx, prov))) {
      localStorage.removeItem('stellaway_subscription_active');
      localStorage.removeItem('stellaway_trial_phone');
      localStorage.removeItem('stellaway_trial_email');
      localStorage.removeItem('stellaway_trial_expires');
      localStorage.removeItem('stellaway_active_plan');
      localStorage.removeItem('stellaway_payment_provider');
      localStorage.removeItem('stellaway_transaction_id');
      localStorage.removeItem('stellaway_access_version');
      deleteAccessCookie();
    }
  } catch {
    // Ignore
  }
}

function hydrateAccessFromCookie(): void {
  if (typeof window === 'undefined') return;
  clearUnverifiedLegacyStorage();
  if (localStorage.getItem('stellaway_subscription_status') === 'cancelled') return;

  const hasLocalSub = localStorage.getItem('stellaway_subscription_active') === 'true';
  const hasLocalTrial = Boolean(localStorage.getItem('stellaway_trial_expires'));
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

  localStorage.setItem('stellaway_access_version', 'v2');
  if (cookieData.planId) {
    localStorage.setItem('stellaway_active_plan', cookieData.planId);
  }
  if (cookieData.subscribed && !isTrialPlan) {
    localStorage.setItem('stellaway_subscription_active', 'true');
  }
  if (cookieData.trialExpiresAt) {
    localStorage.setItem('stellaway_trial_expires', String(cookieData.trialExpiresAt));
  }
  if (cookieData.email) {
    localStorage.setItem('stellaway_user_email', cookieData.email);
    if (isTrialPlan) {
      localStorage.setItem('stellaway_trial_email', cookieData.email);
    }
  }
  if (cookieData.name) {
    localStorage.setItem('stellaway_user_name', cookieData.name);
  }
  if (cookieData.provider) {
    localStorage.setItem('stellaway_payment_provider', cookieData.provider);
  }
  if (cookieData.transactionId) {
    localStorage.setItem('stellaway_transaction_id', cookieData.transactionId);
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

/**
 * Returns true ONLY when the user has a real persisted registration,
 * active 48h trial, or paid subscription (ignoring V2 studio bypass).
 */
export function hasRegisteredAccess(): boolean {
  if (typeof window === 'undefined') return false;
  hydrateAccessFromCookie();

  const activePlan = localStorage.getItem('stellaway_active_plan');
  const isSubscribed = localStorage.getItem('stellaway_subscription_active') === 'true';
  const savedExpires = localStorage.getItem('stellaway_trial_expires');
  const isTrialValid = Boolean(savedExpires && Number(savedExpires) > Date.now());

  if (activePlan === 'free2days' || activePlan === 'trial_48h') {
    return isTrialValid;
  }

  return isSubscribed || isTrialValid;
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

  localStorage.removeItem('stellaway_subscription_status');
  localStorage.setItem('stellaway_access_version', 'v2');
  localStorage.setItem('stellaway_active_plan', cleanPlan);

  if (isTrialPlan) {
    localStorage.setItem('stellaway_trial_expires', String(expiresAt));
    localStorage.removeItem('stellaway_subscription_active');
    localStorage.setItem('stellaway_device_trial_used', 'true');
  } else {
    localStorage.setItem('stellaway_subscription_active', 'true');
  }

  if (params.email) {
    const cleanEmail = params.email.trim().toLowerCase();
    localStorage.setItem('stellaway_user_email', cleanEmail);
    localStorage.setItem('stellaway_customer_email', cleanEmail);
    if (isTrialPlan) {
      localStorage.setItem('stellaway_trial_email', cleanEmail);
      try {
        const usedEmails = JSON.parse(localStorage.getItem('stellaway_used_trial_emails') || '[]');
        if (Array.isArray(usedEmails) && !usedEmails.includes(cleanEmail)) {
          usedEmails.push(cleanEmail);
          localStorage.setItem('stellaway_used_trial_emails', JSON.stringify(usedEmails));
        }
      } catch {
        // Ignore JSON parse errors
      }
    }
  }

  if (params.name) {
    localStorage.setItem('stellaway_user_name', params.name.trim());
  }
  if (params.provider) {
    localStorage.setItem('stellaway_payment_provider', params.provider);
  }
  if (params.transactionId) {
    localStorage.setItem('stellaway_transaction_id', params.transactionId);
  }

  writeAccessCookie({
    planId: cleanPlan,
    subscribed: !isTrialPlan,
    trialExpiresAt: expiresAt,
    email: params.email?.trim().toLowerCase(),
    name: params.name?.trim(),
    provider: params.provider,
    transactionId: params.transactionId,
    verified: true,
  });

  window.dispatchEvent(new CustomEvent('stellaway-access-updated'));
}

export function clearPersistedAppAccess(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('stellaway_subscription_active');
  localStorage.removeItem('stellaway_trial_phone');
  localStorage.removeItem('stellaway_trial_email');
  localStorage.removeItem('stellaway_trial_expires');
  localStorage.removeItem('stellaway_active_plan');
  localStorage.removeItem('stellaway_payment_provider');
  localStorage.removeItem('stellaway_transaction_id');
  localStorage.removeItem('stellaway_access_version');
  deleteAccessCookie();
  window.dispatchEvent(new CustomEvent('stellaway-access-updated'));
}
