export type SupportedLanguage = 'es' | 'en' | 'fr' | 'pt' | 'it' | 'de';

const SUPPORTED_LANGS: SupportedLanguage[] = ['es', 'en', 'fr', 'pt', 'it', 'de'];

export function normalizeLanguage(lang?: unknown): SupportedLanguage {
  if (typeof lang !== 'string') return 'es';
  const short = lang.trim().toLowerCase().slice(0, 2) as SupportedLanguage;
  return SUPPORTED_LANGS.includes(short) ? short : 'es';
}

export function getStripeLocale(lang: SupportedLanguage): string {
  return normalizeLanguage(lang);
}

export function withStripeLocale(url: string, lang: SupportedLanguage): string {
  const locale = getStripeLocale(lang);
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('locale', locale);
    return parsed.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}locale=${encodeURIComponent(locale)}`;
  }
}

export function getLocaleTag(lang: SupportedLanguage): string {
  switch (normalizeLanguage(lang)) {
    case 'en':
      return 'en-US';
    case 'fr':
      return 'fr-FR';
    case 'pt':
      return 'pt-PT';
    case 'it':
      return 'it-IT';
    case 'de':
      return 'de-DE';
    case 'es':
    default:
      return 'es-ES';
  }
}

export function getLocalizedPlanName(planId: string, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  const key = (planId || '').toLowerCase();

  const plans: Record<string, Record<SupportedLanguage, string>> = {
    trial_48h: {
      es: 'Prueba Gratuita 48 Horas',
      en: '48-Hour Free Trial',
      fr: 'Essai Gratuit 48 Heures',
      pt: 'Teste Gratuito 48 Horas',
      it: 'Prova Gratuita 48 Ore',
      de: '48-Stunden-Gratis-Test',
    },
    mensual: {
      es: 'Plan Mensual Starlight Pro (3,99 €/mes)',
      en: 'Starlight Pro Monthly Plan (€3.99/mo)',
      fr: 'Forfait Mensuel Starlight Pro (3,99 €/mois)',
      pt: 'Plano Mensal Starlight Pro (3,99 €/mês)',
      it: 'Piano Mensile Starlight Pro (3,99 €/mese)',
      de: 'Monatsplan Starlight Pro (3,99 €/Monat)',
    },
    anual: {
      es: 'Pase Anual Starlight Pass (19,99 €/año)',
      en: 'Starlight Pass Annual Plan (€19.99/yr)',
      fr: 'Pass Annuel Starlight Pass (19,99 €/an)',
      pt: 'Passe Anual Starlight Pass (19,99 €/ano)',
      it: 'Pass Annuale Starlight Pass (19,99 €/anno)',
      de: 'Jahrespass Starlight Pass (19,99 €/Jahr)',
    },
    promocion: {
      es: 'Pase Promocional Especial StellaWay',
      en: 'StellaWay Special Promotional Pass',
      fr: 'Pass Promotionnel Spécial StellaWay',
      pt: 'Passe Promocional Especial StellaWay',
      it: 'Pass Promozionale Speciale StellaWay',
      de: 'StellaWay Spezial-Aktionspass',
    },
  };

  if (key === 'free2days' || key === 'trial_48h') {
    return plans.trial_48h[l];
  }
  if (key === 'mensual' || key === 'monthly') {
    return plans.mensual[l];
  }
  if (key === 'anual' || key === 'annual') {
    return plans.anual[l];
  }
  if (key === 'promocion' || key === 'promo') {
    return plans.promocion[l];
  }
  return planId || plans.anual[l];
}

export function translateElement(element: string, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  const map: Record<string, Record<SupportedLanguage, string>> = {
    Fuego: { es: 'Fuego', en: 'Fire', fr: 'Feu', pt: 'Fogo', it: 'Fuoco', de: 'Feuer' },
    Tierra: { es: 'Tierra', en: 'Earth', fr: 'Terre', pt: 'Terra', it: 'Terra', de: 'Erde' },
    Aire: { es: 'Aire', en: 'Air', fr: 'Air', pt: 'Ar', it: 'Aria', de: 'Luft' },
    Agua: { es: 'Agua', en: 'Water', fr: 'Eau', pt: 'Água', it: 'Acqua', de: 'Wasser' },
  };
  return map[element]?.[l] || element;
}

export function translateEventCategory(categoryLabel: string, lang: SupportedLanguage): string {
  const l = normalizeLanguage(lang);
  if (l === 'es') return categoryLabel;
  const lower = (categoryLabel || '').toLowerCase();
  if (lower.includes('eclipse')) {
    return { es: 'Eclipse Solar / Lunar', en: 'Solar / Lunar Eclipse', fr: 'Éclipse Solaire / Lunaire', pt: 'Eclipse Solar / Lunar', it: 'Eclissi Solare / Lunare', de: 'Sonnen- / Mondfinsternis' }[l];
  }
  if (lower.includes('lluvia') || lower.includes('meteoro')) {
    return { es: 'Lluvia de Estrellas', en: 'Meteor Shower', fr: 'Pluie de Météores', pt: 'Chuva de Meteoros', it: 'Pioggia di Meteore', de: 'Meteorschauer' }[l];
  }
  if (lower.includes('alineac') || lower.includes('conjunc')) {
    return { es: 'Alineación / Conjunción', en: 'Alignment / Conjunction', fr: 'Alignement / Conjonction', pt: 'Alinhamento / Conjunção', it: 'Allineamento / Congiunzione', de: 'Planetenkonjunktion' }[l];
  }
  if (lower.includes('planeta') || lower.includes('oposic')) {
    return { es: 'Observación Planetaria', en: 'Planetary Viewing', fr: 'Observation Planétaire', pt: 'Observação Planetária', it: 'Osservazione Planetaria', de: 'Planetenbeobachtung' }[l];
  }
  if (lower.includes('lunar') || lower.includes('luna') || lower.includes('solsticio')) {
    return { es: 'Fase Lunar / Efeméride', en: 'Lunar Phase / Ephemeris', fr: 'Phase Lunaire / Éphéméride', pt: 'Fase Lunar / Efeméride', it: 'Fase Lunare / Effemeride', de: 'Mondphase / Ephemeride' }[l];
  }
  return categoryLabel;
}
