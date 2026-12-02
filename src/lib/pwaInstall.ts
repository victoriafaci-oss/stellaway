import {
  clearAppInstalled,
  getRememberedUserEmail,
  hasRegisteredAccess,
  markAppInstalled,
} from './previewAccess';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function setDeferredInstallPrompt(event: BeforeInstallPromptEvent | Event | null): void {
  if (typeof window === 'undefined') return;
  const win = window as unknown as { __stellawayDeferredPrompt?: BeforeInstallPromptEvent | null };
  win.__stellawayDeferredPrompt = (event as BeforeInstallPromptEvent | null) || null;
  if (event) {
    // If the browser fires beforeinstallprompt, the PWA is NOT currently installed
    clearAppInstalled();
  }
}

export function getDeferredInstallPrompt(): BeforeInstallPromptEvent | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as { __stellawayDeferredPrompt?: BeforeInstallPromptEvent | null };
  return win.__stellawayDeferredPrompt || null;
}

export function clearDeferredInstallPrompt(): void {
  if (typeof window === 'undefined') return;
  const win = window as unknown as { __stellawayDeferredPrompt?: BeforeInstallPromptEvent | null };
  win.__stellawayDeferredPrompt = null;
}

export function isIOSDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent || '';
  return (
    /iPhone|iPad|iPod/i.test(ua) ||
    (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1)
  );
}

export function isAndroidDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return /Android/i.test(window.navigator.userAgent || '');
}

export function isChromeAndroidBrowser(): boolean {
  if (!isAndroidDevice() || isRestrictedAndroidWebView()) return false;
  const ua = window.navigator.userAgent || '';
  return /Chrome\/\d+/i.test(ua) && !/EdgA|OPR|SamsungBrowser|Firefox/i.test(ua);
}

export function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    window.matchMedia?.('(display-mode: standalone)').matches ||
      window.matchMedia?.('(display-mode: fullscreen)').matches ||
      window.matchMedia?.('(display-mode: minimal-ui)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ||
      (typeof document !== 'undefined' && document.referrer.startsWith('android-app://'))
  );
}

export function isRestrictedAndroidWebView(): boolean {
  if (typeof window === 'undefined') return false;
  if (isIOSDevice()) return false;
  // If the current browser actually supports native PWA install, never treat it as restricted
  if (getDeferredInstallPrompt()) return false;

  const ua = window.navigator.userAgent || '';
  const isKnownInApp =
    /WhatsApp|Instagram|FBAN|FBAV|FB_IAB|Line|MicroMessenger|Telegram|Snapchat|Twitter|TikTok|BytedanceWebview|GSA\/|LinkedInApp/i.test(
      ua
    );
  const isWebView = /; wv\)/i.test(ua);
  return isKnownInApp || isWebView;
}

export async function triggerNativeInstall(): Promise<
  'installed' | 'dismissed' | 'unavailable'
> {
  if (typeof window === 'undefined') return 'unavailable';
  if (isStandaloneMode()) {
    markAppInstalled();
    return 'installed';
  }

  const promptEvent = getDeferredInstallPrompt();
  if (!promptEvent || typeof promptEvent.prompt !== 'function') {
    return 'unavailable';
  }

  try {
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    clearDeferredInstallPrompt();
    window.dispatchEvent(new CustomEvent('stellaway-install-prompt-ready'));
    if (choice?.outcome === 'accepted') {
      markAppInstalled();
      return 'installed';
    }
    return 'dismissed';
  } catch (err: unknown) {
    const errName = (err as { name?: string } | null)?.name || '';
    // Only keep deferredPrompt if prompt() failed due to expired user activation (NotAllowedError)
    if (errName !== 'NotAllowedError') {
      clearDeferredInstallPrompt();
      window.dispatchEvent(new CustomEvent('stellaway-install-prompt-ready'));
    }
    return 'unavailable';
  }
}

export async function openInSystemAndroidBrowser(): Promise<void> {
  if (typeof window === 'undefined') return;
  let targetPath = '/';

  try {
    if (hasRegisteredAccess()) {
      const planId = window.localStorage.getItem('stellaway_active_plan') || 'anual';
      const email = getRememberedUserEmail() || undefined;
      const name = window.localStorage.getItem('stellaway_user_name') || undefined;
      const provider = window.localStorage.getItem('stellaway_payment_provider') || undefined;
      const transactionId = window.localStorage.getItem('stellaway_transaction_id') || undefined;
      const rawExpiry = window.localStorage.getItem('stellaway_trial_expires');
      const trialExpiresAt = rawExpiry ? Number(rawExpiry) : undefined;

      const res = await fetch('/api/session-handoff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId,
          email,
          name,
          provider,
          transactionId,
          trialExpiresAt,
        }),
        signal: AbortSignal.timeout(2000),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.handoffToken) {
        targetPath = `/?handoff=${encodeURIComponent(data.handoffToken)}`;
      }
    }
  } catch {
    // Fallback to direct URL without handoff token
  }

  const host = window.location.host;
  const isHttps = window.location.protocol === 'https:';
  const scheme = isHttps ? 'https' : 'http';
  const fallbackUrl = encodeURIComponent(`${scheme}://${host}${targetPath}`);
  const intentUrl = `intent://${host}${targetPath}#Intent;scheme=${scheme};package=com.android.chrome;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url=${fallbackUrl};end`;
  window.location.href = intentUrl;
}
