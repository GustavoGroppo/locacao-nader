// Controle leve de animações com scroll (fallback CSS + contadores + GSAP/Lenis sob demanda)

const REDUCED_MOTION =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const IS_DESKTOP =
  typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

const IS_FINE_POINTER =
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const SUPPORTS_SCROLL_TIMELINE =
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("animation-timeline", "view()");

/** Header transparente no topo -> sólido ao rolar (+ fallback da barra de progresso) */
function initHeaderAndProgress() {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  const progressBar = document.querySelector<HTMLElement>("[data-scroll-progress]");
  if (!header) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY || window.pageYOffset;
    header.dataset.scrolled = y > 32 ? "true" : "false";

    if (!SUPPORTS_SCROLL_TIMELINE && !REDUCED_MOTION && progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  window.requestAnimationFrame(update);
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}

/** Fallback com IntersectionObserver apenas quando o navegador não suporta animation-timeline */
function initRevealFallback() {
  if (REDUCED_MOTION || SUPPORTS_SCROLL_TIMELINE) return;

  document.documentElement.classList.add("js-reveal-fallback");
  const targets = document.querySelectorAll<HTMLElement>("[data-reveal], [data-process-section]");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
  );

  targets.forEach((el) => observer.observe(el));
}

/** Contadores numéricos animados uma única vez ao entrar na viewport */
function initCounters() {
  if (REDUCED_MOTION) return;

  const counters = document.querySelectorAll<HTMLElement>("[data-counter]");
  if (!counters.length) return;

  const animateCounter = (el: HTMLElement) => {
    const target = Number(el.dataset.counter || "0");
    if (!Number.isFinite(target) || target <= 0) return;

    const suffix = el.dataset.suffix || "";
    const duration = 850;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.max(1, Math.round(eased * target));
      el.textContent = `${current}${suffix}`;
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    window.requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          animateCounter(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.4 },
  );

  counters.forEach((el) => observer.observe(el));
}

/** Alternância da ficha ativa na seção de equipamentos (tabs + scroll pinado com GSAP sob demanda) */
function initEquipmentShowcase() {
  const section = document.querySelector<HTMLElement>("[data-equipments-section]");
  const pinTarget = document.querySelector<HTMLElement>("[data-equipment-pin]");
  const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-equipment-panel]"));
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-equipment-tab]"));
  const railBar = document.querySelector<HTMLElement>("[data-equipment-progress]");

  if (!section || !panels.length) return;

  const initialIdx = Number(section.dataset.initialIndex || "0");
  let activeIndex = Number.isFinite(initialIdx) ? initialIdx : 0;

  const setActivePanel = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(panels.length - 1, nextIndex));
    if (clamped === activeIndex && panels[clamped].dataset.active === "true") return;
    activeIndex = clamped;

    panels.forEach((panel, idx) => {
      const isCurrent = idx === clamped;
      panel.dataset.active = isCurrent ? "true" : "false";
      if (IS_DESKTOP && !REDUCED_MOTION) {
        panel.setAttribute("aria-hidden", isCurrent ? "false" : "true");
      }
    });

    tabs.forEach((tab, idx) => {
      const isCurrent = idx === clamped;
      tab.dataset.active = isCurrent ? "true" : "false";
      tab.setAttribute("aria-selected", isCurrent ? "true" : "false");
    });

    if (railBar) {
      const progress = (clamped + 1) / panels.length;
      railBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
  };

  // Estado inicial explícito conforme a rota ativa
  setActivePanel(activeIndex);

  let triggerInstance: { start: number; end: number } | null = null;

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      setActivePanel(idx);
      if (triggerInstance) {
        const span = triggerInstance.end - triggerInstance.start;
        const targetY = triggerInstance.start + (idx / panels.length) * span + 12;
        window.scrollTo({ top: targetY, behavior: REDUCED_MOTION ? "auto" : "smooth" });
      }
    });
  });

  // GSAP + ScrollTrigger APENAS no desktop, sem reduced-motion e sob demanda via import dinâmico
  if (!IS_DESKTOP || REDUCED_MOTION || !pinTarget) return;

  let loaded = false;
  const loadGsapPin = async () => {
    if (loaded) return;
    loaded = true;

    try {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      const st = ScrollTrigger.create({
        trigger: pinTarget,
        start: "top 84px",
        end: () => `+=${Math.round(window.innerHeight * 1.9)}`,
        pin: true,
        pinSpacing: true,
        scrub: 0.25,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          if (railBar) {
            const minProgress = 1 / panels.length;
            const visual = minProgress + progress * (1 - minProgress);
            railBar.style.transform = `scaleX(${visual.toFixed(4)})`;
          }
          const idx = Math.min(panels.length - 1, Math.floor(progress * panels.length));
          if (idx !== activeIndex) {
            setActivePanel(idx);
            const currentPanel = panels[idx];
            const specs = currentPanel.querySelectorAll("[data-spec-value]");
            if (specs.length) {
              gsap.fromTo(
                specs,
                { opacity: 0, y: 10 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.34,
                  stagger: 0.04,
                  ease: "power2.out",
                  overwrite: true,
                },
              );
            }
          }
        },
      });

      triggerInstance = st;

      // Sincroniza ScrollTrigger caso o Lenis já esteja ativo
      window.addEventListener("nader:lenis-scroll", () => ScrollTrigger.update(), {
        passive: true,
      });
    } catch {
      // Fallback silencioso: botões de índice continuam alternando as fichas sem pin
    }
  };

  const nearObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        nearObserver.disconnect();
        void loadGsapPin();
      }
    },
    { rootMargin: "420px 0px" },
  );

  nearObserver.observe(section);
}

/** Lenis opcional (~3 KB) apenas em desktop não-touch, sem reduced-motion e após primeira rolagem */
function initOptionalLenis() {
  if (!IS_DESKTOP || !IS_FINE_POINTER || REDUCED_MOTION) return;

  let started = false;
  const bootLenis = async () => {
    if (started) return;
    started = true;
    try {
      const { default: Lenis } = await import("lenis");
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1,
      });

      lenis.on("scroll", () => {
        window.dispatchEvent(new Event("nader:lenis-scroll"));
      });

      const raf = (time: number) => {
        lenis.raf(time);
        window.requestAnimationFrame(raf);
      };
      window.requestAnimationFrame(raf);
    } catch {
      // Scroll nativo permanece ativo
    }
  };

  // Carrega apenas na primeira interação de roda do mouse para nunca impactar LCP/TBT inicial
  window.addEventListener("wheel", () => void bootLenis(), { once: true, passive: true });
}

export function initMotion() {
  if (typeof window === "undefined") return;
  initHeaderAndProgress();
  initRevealFallback();

  const bootBelowFold = () => {
    initCounters();
    initEquipmentShowcase();
    initOptionalLenis();
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(bootBelowFold, { timeout: 1200 });
  } else {
    globalThis.setTimeout(bootBelowFold, 120);
  }
}
