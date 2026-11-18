declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

const AD_STORAGE_KEY = "nader_ad_params";
const TRACKED_PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

// Configure via variáveis de ambiente na Vercel (ou deixe em branco até criar as conversões no Google Ads)
const GOOGLE_ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID as string | undefined;
const WHATSAPP_CONV_LABEL = import.meta.env.VITE_GOOGLE_ADS_WHATSAPP_LABEL as string | undefined;
const PHONE_CONV_LABEL = import.meta.env.VITE_GOOGLE_ADS_PHONE_LABEL as string | undefined;

export function captureAdParams() {
  if (typeof window === "undefined") return;
  const search = new URLSearchParams(window.location.search);
  const captured: Record<string, string> = {};

  for (const key of TRACKED_PARAMS) {
    const val = search.get(key);
    if (val) captured[key] = val;
  }

  if (Object.keys(captured).length > 0) {
    try {
      sessionStorage.setItem(AD_STORAGE_KEY, JSON.stringify(captured));
    } catch {
      // ignore storage errors in restricted browsing modes
    }
  }
}

function getStoredAdParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(AD_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  const payload = {
    ...getStoredAdParams(),
    ...params,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...payload });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
}

function fireGoogleAdsConversion(label?: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (!GOOGLE_ADS_ID || !label) return;
  window.gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${label}`,
  });
}

export function trackWhatsAppClick(equipamento: string, origem?: string, varianteHero?: string) {
  trackEvent("clique_whatsapp", {
    equipamento,
    origem: origem || "site",
    ...(varianteHero ? { variante_hero: varianteHero } : {}),
  });
  if (origem === "hero") {
    trackEvent("clique_cta_hero", { tipo: "whatsapp" });
  } else if (origem === "cta_final") {
    trackEvent("clique_cta_final", { tipo: "whatsapp" });
  }
  fireGoogleAdsConversion(WHATSAPP_CONV_LABEL);
}

export function trackPhoneClick(origem: string, varianteHero?: string) {
  trackEvent("clique_ligar", {
    origem,
    ...(varianteHero ? { variante_hero: varianteHero } : {}),
  });
  if (origem === "hero") {
    trackEvent("clique_cta_hero", { tipo: "telefone" });
  } else if (origem === "cta_final") {
    trackEvent("clique_cta_final", { tipo: "telefone" });
  }
  fireGoogleAdsConversion(PHONE_CONV_LABEL);
}
