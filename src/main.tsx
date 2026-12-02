import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { clearAppInstalled, markAppInstalled } from './lib/previewAccess';
import './index.css';

declare global {
  interface Window {
    __stellawayDeferredPrompt?: Event | null;
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    window.__stellawayDeferredPrompt = e;
    clearAppInstalled();
    window.dispatchEvent(new CustomEvent('stellaway-install-prompt-ready'));
  });

  window.addEventListener('appinstalled', () => {
    window.__stellawayDeferredPrompt = null;
    markAppInstalled();
    window.dispatchEvent(new CustomEvent('stellaway-install-prompt-ready'));
  });

  if ('serviceWorker' in navigator) {
    let hadController = Boolean(navigator.serviceWorker.controller);
    let isRefreshing = false;

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // Never force-reload on first-time SW claim (it wipes beforeinstallprompt and interrupts return flows)
      if (!hadController) {
        hadController = true;
        return;
      }
      if (isRefreshing) return;

      const search = window.location.search || '';
      if (/[?&](pago|session_id|paypal|handoff)=/i.test(search)) {
        return;
      }

      try {
        if (sessionStorage.getItem('stellaway_sw_reloaded') === '1') return;
        sessionStorage.setItem('stellaway_sw_reloaded', '1');
      } catch {
        // Ignore sessionStorage errors
      }
      isRefreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker
      .register('/sw.js', { updateViaCache: 'none' })
      .then((registration) => {
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              newWorker.postMessage({ type: 'SKIP_WAITING' });
            }
          });
        });
      })
      .catch(() => {
        // Ignore service worker registration errors in unsupported contexts
      });

    if (import.meta.env.PROD) {
      window.addEventListener('load', () => {
        const currentBuildId = typeof __APP_BUILD_ID__ !== 'undefined' ? __APP_BUILD_ID__ : '';
        if (currentBuildId) {
          fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
              if (data?.buildId && data.buildId !== currentBuildId) {
                navigator.serviceWorker.getRegistrations().then((regs) => {
                  regs.forEach((r) => r.update());
                });
              }
            })
            .catch(() => {
              // Ignore offline version check errors
            });
        }
      });
    }
  }
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  declare props: { children: React.ReactNode };
  declare state: { hasError: boolean; message: string };

  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Error inesperado' };
  }

  componentDidCatch(error: Error) {
    console.error('StellaWay render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#130B22] text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md rounded-2xl border border-amber-300/30 bg-[#1E1233] p-6 shadow-2xl space-y-4">
            <h1 className="text-xl font-bold text-[#FEE685]">StellaWay</h1>
            <p className="text-sm text-slate-300">
              Se ha producido un problema al cargar la vista. Pulsa para recargar la aplicación.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-amber-300 hover:bg-amber-200 text-slate-950 text-sm font-bold cursor-pointer"
            >
              Recargar StellaWay
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <AuthProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </AuthProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);
