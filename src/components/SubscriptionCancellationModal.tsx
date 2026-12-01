import React, { useState, useEffect } from 'react';
import { X, AlertTriangle, CheckCircle2, ShieldCheck, ExternalLink, RefreshCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { clearPersistedAppAccess } from '../lib/previewAccess';
import { withStripeLocale } from '../lib/i18nHelpers';

interface SubscriptionCancellationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCancellationSuccess?: () => void;
}

interface CancelReceipt {
  reference: string;
  timestamp: string;
  planLabel: string;
  stripeNote: string;
  message: string;
}

export const SubscriptionCancellationModal: React.FC<SubscriptionCancellationModalProps> = ({
  isOpen,
  onClose,
  onCancellationSuccess,
}) => {
  const { t, language } = useLanguage();
  const { user, saveUserProfileData } = useAuth();

  const [contact, setContact] = useState<string>('');
  const [reason, setReason] = useState<string>('trial');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<CancelReceipt | null>(null);

  const safeGet = (key: string): string | null => {
    try {
      return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
    } catch {
      return null;
    }
  };

  const detectedPlanId = safeGet('stellaway_active_plan') || '';
  const registeredEmail =
    safeGet('stellaway_user_email') ||
    safeGet('stellaway_trial_email') ||
    user?.email ||
    '';

  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      setReceipt(null);
      if (!contact && registeredEmail) {
        setContact(registeredEmail);
      }
    }
  }, [isOpen, registeredEmail]);

  if (!isOpen) return null;

  const getDetectedPlanDisplay = (): string => {
    switch (detectedPlanId) {
      case 'free2days':
      case 'trial_48h':
        return t('cancelPlan48h');
      case 'mensual':
        return t('cancelPlanMensual');
      case 'anual':
        return t('cancelPlanAnual');
      default:
        return safeGet('stellaway_subscription_active') === 'true'
          ? t('cancelPlanActive')
          : t('cancelFallbackPlan');
    }
  };

  const stripePortalUrl = withStripeLocale('https://billing.stripe.com/', language);

  const handleConfirmCancellation = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const planLabel = getDetectedPlanDisplay();
    const subscriptionId = safeGet('stellaway_transaction_id') || '';

    try {
      const res = await fetch('/api/cancel-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact: contact.trim() || registeredEmail,
          reason,
          plan: detectedPlanId || planLabel,
          subscriptionId,
          language,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || 'Error');
      }

      clearPersistedAppAccess();
      try {
        localStorage.setItem('stellaway_subscription_status', 'cancelled');
      } catch {
        // Ignore storage errors
      }
      window.dispatchEvent(new CustomEvent('stellaway-subscription-cancelled'));

      if (user) {
        try {
          await saveUserProfileData({
            subscriptionPlan: 'cancelled',
            accessActive: false,
            updatedAt: new Date().toISOString(),
          });
        } catch {
          // Non-fatal Firestore sync error
        }
      }

      setReceipt({
        reference:
          data?.reference ||
          `BAJA-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: data?.timestamp || new Date().toISOString(),
        planLabel,
        stripeNote: data?.stripeNote || t('cancelStripeDefaultNote'),
        message: data?.message || t('cancelSuccessDesc'),
      });

      onCancellationSuccess?.();
    } catch (err: any) {
      setErrorMsg(err?.message || t('cancelSupportHint'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={t('cancelTitle')}
    >
      <div className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl border border-amber-400/35 bg-[#120D22]/95 text-[#e1e3e4] shadow-[0_25px_70px_rgba(0,0,0,0.75)] p-6 md:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label={t('cancelCloseAria')}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {receipt ? (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                  {t('cancelStatusValue')}
                </span>
                <h3 className="text-xl font-bold text-white font-luxury">{t('cancelSuccessTitle')}</h3>
              </div>
            </div>

            <p className="text-sm text-gray-200 leading-relaxed">{receipt.message}</p>

            <div className="rounded-2xl bg-black/40 border border-white/15 p-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('cancelStatusLabel')}:</span>
                <span className="font-bold text-emerald-300">{t('cancelNoFutureCharges')}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('cancelRefLabel')}:</span>
                <span className="font-mono font-bold text-[#FEE685]">{receipt.reference}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('cancelDateLabel')}:</span>
                <span className="font-mono text-xs text-gray-200">
                  {new Date(receipt.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('cancelPlanLabel')}:</span>
                <span className="font-semibold text-white text-right">{receipt.planLabel}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-gray-400">{t('cancelStripeSyncLabel')}:</span>
                <span className="font-semibold text-sky-300">{t('cancelStripeDeactivated')}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-sky-950/40 border border-sky-400/30 p-4 text-xs text-sky-100 space-y-1">
              <p className="font-bold text-sky-200">{t('cancelStripeConfirmTitle')}</p>
              <p>{receipt.stripeNote}</p>
              <p className="text-sky-200/80 pt-1">{t('cancelLegalReceiptNote')}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={stripePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#FEE685]" />
                {t('cancelStripePortalBtn')}
              </a>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 rounded-xl bg-[#FEE685] hover:bg-amber-300 text-[#120D1C] font-bold text-sm transition-colors"
              >
                {t('cancelUnderstoodCloseBtn')}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirmCancellation} className="space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-[11px] font-bold uppercase tracking-widest text-[#FEE685] mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t('cancelBadge')}
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-white font-luxury pr-8">
                {t('cancelTitle')}
              </h2>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5">
              <p className="text-sm font-bold text-[#FEE685]">{t('cancelRightTitle')}</p>
              <p className="text-xs text-gray-300 leading-relaxed">{t('cancelRightDesc')}</p>
            </div>

            <div className="rounded-2xl bg-sky-950/35 border border-sky-400/25 p-4 space-y-1.5">
              <p className="text-xs font-bold text-sky-200">{t('cancelHowStripeTitle')}</p>
              <p className="text-xs text-sky-100/80 leading-relaxed">{t('cancelHowStripeDesc')}</p>
            </div>

            <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">{t('cancelServiceLabel')}:</span>
                <span className="font-bold text-white">{getDetectedPlanDisplay()}</span>
              </div>
              {registeredEmail && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">{t('cancelPhoneRegLabel')}</span>
                  <span className="font-mono text-[#FEE685]">{registeredEmail}</span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-200">
                {t('cancelContactLabel')}
              </label>
              <input
                type="email"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t('cancelContactPlaceholder')}
                className="w-full px-4 py-2.5 rounded-xl bg-black/45 border border-white/20 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FEE685]"
              />
              <p className="text-[11px] text-gray-400">{t('cancelContactHint')}</p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-200">
                {t('cancelReasonLabel')}
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0e0a1a] border border-white/20 text-sm text-white focus:outline-none focus:border-[#FEE685]"
              >
                <option value="trial">{t('cancelReasonTrial')}</option>
                <option value="not_needed">{t('cancelReasonNotNeeded')}</option>
                <option value="price">{t('cancelReasonPrice')}</option>
                <option value="tech">{t('cancelReasonTech')}</option>
                <option value="other">{t('cancelReasonOther')}</option>
              </select>
            </div>

            {errorMsg && (
              <div className="flex items-center gap-2 rounded-xl bg-red-950/60 border border-red-400/40 px-4 py-2.5 text-xs text-red-200">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="text-[11px] text-gray-400 flex flex-wrap items-center gap-1">
              <span>{t('cancelStripePortalHint1')}</span>
              <a
                href={stripePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 hover:text-sky-200 underline inline-flex items-center gap-1"
              >
                {t('cancelStripePortalHintLink')}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold text-white transition-colors"
              >
                {t('cancelKeepBtn')}
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-600/90 hover:bg-red-500 disabled:opacity-60 text-white text-sm font-bold transition-colors"
              >
                {submitting && <RefreshCw className="w-4 h-4 animate-spin" />}
                {submitting ? t('cancelSubmittingBtn') : t('cancelConfirmBtn')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
