declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __naderGtmLoaded?: boolean;
  }
}

export type ConsentChoice = "all" | "essential";

const AD_STORAGE_KEY = "nader_ad_params";
const CONSENT_COOKIE_NAME = "nader_cookie_consent";
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 dias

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

const GTM_ID = import.meta.env.PUBLIC_GTM_ID?.trim();
const GA4_ID = import.meta.env.PUBLIC_GA4_ID?.trim();
const GOOGLE_ADS_ID = import.meta.env.PUBLIC_GOOGLE_ADS_ID?.trim();
const WHATSAPP_CONV_LABEL = import.meta.env.PUBLIC_ADS_LABEL_WHATSAPP?.trim();
const PHONE_CONV_LABEL = import.meta.env.PUBLIC_ADS_LABEL_PHONE?.trim();
const FORM_CONV_LABEL = import.meta.env.PUBLIC_ADS_LABEL_FORM?.trim();

function ensureGtag() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

/** Captura parâmetros de mídia paga (gclid/gbraid/wbraid/UTMs) em sessionStorage */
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
      const merged = { ...getStoredAdParams(), ...captured };
      sessionStorage.setItem(AD_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // ignore storage errors in restricted browsing modes
    }
  }
}

export function getStoredAdParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(AD_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

/** Lê a preferência de consentimento no cookie essencial (sem usar localStorage) */
export function getSavedConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE_NAME}=([^;]+)`));
  const value = match ? decodeURIComponent(match[1]) : null;
  if (value === "all" || value === "essential") return value;
  return null;
}

/** Persiste preferência de consentimento e atualiza Google Consent Mode v2 */
export function applyConsentChoice(choice: ConsentChoice) {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE_NAME}=${choice}; Path=/; Max-Age=${CONSENT_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;

  ensureGtag();
  const state = choice === "all" ? "granted" : "denied";

  window.gtag?.("consent", "update", {
    ad_storage: state,
    analytics_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  });

  window.dataLayer?.push({
    event: "consent_update",
    consent_choice: choice,
    ad_storage: state,
    analytics_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  });

  if (choice === "all") {
    loadTrackingScriptsNow();
  }
}

/** Carrega GTM (ou fallback gtag.js) uma única vez — sempre após 1ª interação ou idle */
export function loadTrackingScriptsNow() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__naderGtmLoaded) return;

  ensureGtag();

  if (GTM_ID) {
    window.__naderGtmLoaded = true;
    window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
    document.head.appendChild(script);
    return;
  }

  // Fallback direto com gtag.js caso PUBLIC_GTM_ID não esteja preenchido mas GA4/Ads estejam
  const primaryId = GA4_ID || GOOGLE_ADS_ID;
  if (!primaryId) return;

  window.__naderGtmLoaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`;
  document.head.appendChild(script);

  window.gtag?.("js", new Date());
  if (GA4_ID) window.gtag?.("config", GA4_ID);
  if (GOOGLE_ADS_ID) window.gtag?.("config", GOOGLE_ADS_ID);
}

/** Agenda carregamento adiado do GTM/gtag até primeira interação ou tempo ocioso */
export function scheduleDeferredTagManager() {
  if (typeof window === "undefined") return;
  if (!GTM_ID && !GA4_ID && !GOOGLE_ADS_ID) return;

  const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "scroll", "touchstart"];

  let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

  const triggerLoad = () => {
    events.forEach((ev) => window.removeEventListener(ev, triggerLoad));
    if (fallbackTimer !== undefined) globalThis.clearTimeout(fallbackTimer);
    loadTrackingScriptsNow();
  };

  events.forEach((ev) => window.addEventListener(ev, triggerLoad, { once: true, passive: true }));

  const scheduleIdle = () => {
    fallbackTimer = globalThis.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(triggerLoad, { timeout: 2000 });
      } else {
        triggerLoad();
      }
    }, 3500);
  };

  if (document.readyState === "complete") {
    scheduleIdle();
  } else {
    window.addEventListener("load", scheduleIdle, { once: true });
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  ensureGtag();

  const payload = {
    ...getStoredAdParams(),
    ...params,
  };

  window.dataLayer?.push({ event: eventName, ...payload });

  // Se o GTM não estiver ativo, envia direto ao gtag para compatibilidade GA4
  if (!GTM_ID && typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
}

function fireGoogleAdsConversion(label?: string) {
  if (typeof window === "undefined" || !GOOGLE_ADS_ID || !label) return;
  ensureGtag();
  if (!GTM_ID && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${label}`,
    });
  }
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

export function trackLeadGenerated(params: {
  equipamento: string;
  origem: string;
  cidade?: string;
  variante_hero?: string;
}) {
  const stored = getStoredAdParams();
  trackEvent("generate_lead", {
    equipamento: params.equipamento,
    origem: params.origem,
    cidade: params.cidade || "Não informada",
    variante_hero: params.variante_hero || "default",
    gclid: stored.gclid || "",
  });
  if (params.origem === "hero") {
    trackEvent("clique_cta_hero", { tipo: "formulario" });
  } else if (params.origem === "cta_final") {
    trackEvent("clique_cta_final", { tipo: "formulario" });
  }
  fireGoogleAdsConversion(FORM_CONV_LABEL);
}

/** Dispara scroll_depth (25 / 50 / 75 / 90%) uma única vez por marco */
export function initScrollDepthTracking() {
  if (typeof window === "undefined") return;

  const milestones = [25, 50, 75, 90] as const;
  const fired = new Set<number>();
  let ticking = false;

  const checkDepth = () => {
    ticking = false;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return;

    const percent = Math.round(((window.scrollY || window.pageYOffset) / maxScroll) * 100);
    for (const m of milestones) {
      if (percent >= m && !fired.has(m)) {
        fired.add(m);
        trackEvent("scroll_depth", {
          percent_scrolled: m,
          page_path: window.location.pathname,
        });
      }
    }

    if (fired.size === milestones.length) {
      window.removeEventListener("scroll", onScroll);
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(checkDepth);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
}

/** Dispara view_item_list uma única vez ao visualizar a seção de equipamentos */
export function initEquipmentListTracking() {
  if (typeof window === "undefined") return;
  const section = document.querySelector<HTMLElement>("[data-equipments-section]");
  if (!section) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        trackEvent("view_item_list", {
          item_list_id: "equipamentos_principais",
          item_list_name: "Equipamentos Principais Nader Engenharia",
          items: [
            { item_id: "EQ-01", item_name: "Caminhão Munck 8T", index: 0 },
            { item_id: "EQ-02", item_name: "Retroescavadeira com concha / picão", index: 1 },
            { item_id: "EQ-03", item_name: "Caminhão Basculante 12m³", index: 2 },
          ],
        });
      }
    },
    { threshold: 0.25 },
  );

  observer.observe(section);
}

/** Inicializa toda a camada de rastreamento sem bloquear LCP */
export function initTracking() {
  if (typeof window === "undefined") return;
  captureAdParams();
  scheduleDeferredTagManager();

  const bootEngagement = () => {
    initScrollDepthTracking();
    initEquipmentListTracking();
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(bootEngagement, { timeout: 1500 });
  } else {
    globalThis.setTimeout(bootEngagement, 200);
  }
}
