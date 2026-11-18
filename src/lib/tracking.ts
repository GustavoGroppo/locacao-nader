declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export function trackWhatsAppClick(equipamento: string, origem?: string) {
  trackEvent("clique_whatsapp", { equipamento, origem: origem || "site" });
  if (origem === "hero") {
    trackEvent("clique_cta_hero", { tipo: "whatsapp" });
  } else if (origem === "cta_final") {
    trackEvent("clique_cta_final", { tipo: "whatsapp" });
  }
}

export function trackPhoneClick(origem: string) {
  trackEvent("clique_ligar", { origem });
  if (origem === "hero") {
    trackEvent("clique_cta_hero", { tipo: "telefone" });
  } else if (origem === "cta_final") {
    trackEvent("clique_cta_final", { tipo: "telefone" });
  }
}
