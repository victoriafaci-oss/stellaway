import React, { useState } from 'react';
import { ActiveTab } from '../types';
import {
  isAiStudioEnvironment,
  isV2OpenMode,
  setStudioVersionMode,
} from '../lib/previewAccess';

interface StudioVersionBarProps {
  activeTab: ActiveTab;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenPostRegisterModal: () => void;
}

const INNER_SECTIONS: { id: ActiveTab; label: string; icon: string }[] = [
  { id: 'spots', label: 'Starlight', icon: 'near_me' },
  { id: 'darksky', label: 'DarkSky', icon: 'public' },
  { id: 'auroras', label: 'Auroras', icon: 'auto_awesome' },
  { id: 'events', label: 'Eventos', icon: 'flare' },
  { id: 'eclipse2027', label: 'Eclipse 2027', icon: 'wb_twilight' },
  { id: 'weather', label: 'Clima', icon: 'cloud_sync' },
  { id: 'shop', label: 'Tienda', icon: 'storefront' },
  { id: 'profile', label: 'Perfil', icon: 'account_circle' },
];

export const StudioVersionBar: React.FC<StudioVersionBarProps> = ({
  activeTab,
  onNavigateTab,
  onOpenPostRegisterModal,
}) => {
  const isAiStudio = isAiStudioEnvironment();
  const v2Active = isV2OpenMode();
  const [collapsed, setCollapsed] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  if (!isAiStudio) return null;

  const handleCopyV2Url = async () => {
    const v2Url = `${window.location.origin}/?v=2`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(v2Url);
      }
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    }
  };

  if (collapsed) {
    return (
      <div className="fixed bottom-3 right-3 z-[90]">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className={`px-3 py-2 rounded-xl border text-xs font-extrabold shadow-2xl backdrop-blur-xl flex items-center gap-2 cursor-pointer transition-all ${
            v2Active
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200 hover:bg-emerald-900'
              : 'bg-[#0B0F1A]/90 border-amber-300/50 text-amber-200 hover:bg-[#141B2D]'
          }`}
          title="Abrir panel V1 / V2 AI Studio"
        >
          <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
          <span>{v2Active ? 'V2 Abierta' : 'V1 Pública'}</span>
          <span className="material-symbols-outlined text-sm">expand_less</span>
        </button>
      </div>
    );
  }

  // In V1 mode inside AI Studio: show a compact, non-intrusive switch to open V2
  if (!v2Active) {
    return (
      <div className="fixed bottom-3 right-3 z-[90] max-w-[calc(100vw-1.5rem)]">
        <div className="rounded-xl bg-[#0B0F1A]/95 border border-amber-300/45 shadow-2xl backdrop-blur-xl px-3 py-2 flex items-center gap-2.5 text-xs">
          <div className="flex items-center gap-1.5 text-amber-200 font-bold whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-amber-300" />
            <span>V1 Oficial (Con pasarela)</span>
          </div>
          <button
            type="button"
            onClick={() => setStudioVersionMode('v2')}
            className="px-2.5 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-[11px] flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
          >
            <span>Abrir V2 en Abierto</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            title="Minimizar"
          >
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
        </div>
      </div>
    );
  }

  // In V2 open mode: full 3-stage + section quick navigator
  return (
    <div className="fixed bottom-3 right-3 z-[90] w-[min(94vw,430px)]">
      <div className="rounded-2xl bg-[#090D18]/95 border border-emerald-400/55 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl p-3 space-y-2.5 text-slate-100">
        {/* Top Row: Version indicator + Copy URL + Switch to V1 + Collapse */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
            <span className="text-[11px] font-extrabold text-emerald-300 truncate">
              V2 Abierta · Sin Pasarela
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyV2Url}
              className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
              title="Copiar enlace directo /v2"
            >
              <span className="material-symbols-outlined text-xs">
                {copiedUrl ? 'check' : 'link'}
              </span>
              <span>{copiedUrl ? 'Copiado' : '/v2'}</span>
            </button>

            <button
              type="button"
              onClick={() => setStudioVersionMode('v1')}
              className="px-2 py-1 rounded-lg bg-amber-300/15 hover:bg-amber-300/25 border border-amber-300/40 text-amber-200 text-[10px] font-bold cursor-pointer transition-colors"
              title="Volver a la V1 oficial con pasarela de pagos"
            >
              Ir a V1 Pública
            </button>

            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              title="Minimizar barra V2"
            >
              <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
          </div>
        </div>

        {/* 3 Core Stages: Landing | Pág. Intermedia | Interior App */}
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => {
              onNavigateTab('landing');
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }}
            className={`py-2 px-2 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-all border ${
              activeTab === 'landing'
                ? 'bg-amber-300 text-slate-950 border-amber-200'
                : 'bg-white/10 hover:bg-white/15 text-white border-white/15'
            }`}
          >
            <span className="material-symbols-outlined text-sm">web</span>
            <span>Landing</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigateTab('welcome');
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }}
            className={`py-2 px-2 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-all border ${
              activeTab === 'welcome'
                ? 'bg-sky-400 text-slate-950 border-sky-300'
                : 'bg-white/10 hover:bg-white/15 text-white border-white/15'
            }`}
          >
            <span className="material-symbols-outlined text-sm">verified_user</span>
            <span>Intermedia</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigateTab('dashboard');
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }}
            className={`py-2 px-2 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-all border ${
              activeTab !== 'landing' && activeTab !== 'welcome'
                ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                : 'bg-white/10 hover:bg-white/15 text-white border-white/15'
            }`}
          >
            <span className="material-symbols-outlined text-sm">dashboard</span>
            <span>Interior App</span>
          </button>
        </div>

        {/* Direct Section Jumps */}
        <div className="flex flex-wrap gap-1 pt-0.5">
          {INNER_SECTIONS.map((sec) => {
            const isActive = activeTab === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  onNavigateTab(sec.id);
                  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                }}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors border ${
                  isActive
                    ? 'bg-emerald-400/25 border-emerald-300 text-emerald-200'
                    : 'bg-white/5 hover:bg-white/15 border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                <span className="material-symbols-outlined text-[12px]">{sec.icon}</span>
                <span>{sec.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenPostRegisterModal}
            className="px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors border bg-amber-400/15 hover:bg-amber-400/25 border-amber-300/40 text-amber-200"
            title="Ver modal de bienvenida / instalación tras registrarse"
          >
            <span className="material-symbols-outlined text-[12px]">install_mobile</span>
            <span>Modal Post-Registro</span>
          </button>
        </div>
      </div>
    </div>
  );
};
