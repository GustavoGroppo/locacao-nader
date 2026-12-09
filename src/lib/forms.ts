import { buildWhatsAppUrl, formatPhoneBR } from "@/lib/contact";
import { saveLeadToSupabase } from "@/lib/supabase";
import { trackLeadGenerated, trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";

const RATE_LIMIT_KEY = "nader_last_lead_submit_ts";
const RATE_LIMIT_MS = 30_000;

function getRemainingCooldownSeconds(): number {
  try {
    const raw = sessionStorage.getItem(RATE_LIMIT_KEY);
    if (!raw) return 0;
    const elapsed = Date.now() - Number(raw);
    if (!Number.isFinite(elapsed) || elapsed >= RATE_LIMIT_MS) return 0;
    return Math.ceil((RATE_LIMIT_MS - elapsed) / 1000);
  } catch {
    return 0;
  }
}

function recordSubmitTimestamp() {
  try {
    sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  } catch {
    // ignore restricted storage modes
  }
}

function getActiveHeroVariant(): string {
  return document.getElementById("hero")?.dataset.routeKey || "default";
}

function showFeedback(
  el: HTMLElement | null,
  message: string,
  tone: "error" | "success",
  fallbackUrl?: string,
) {
  if (!el) return;
  el.classList.remove("hidden", "text-machine", "text-red-400", "text-whatsapp");
  el.classList.add(tone === "error" ? "text-red-400" : "text-whatsapp");
  el.textContent = message;

  if (fallbackUrl) {
    const space = document.createTextNode(" ");
    const link = document.createElement("a");
    link.href = fallbackUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "underline font-semibold text-paper hover:text-machine";
    link.textContent = "Abrir WhatsApp agora";
    el.append(space, link);
  }
}

function handleEquipmentPreselect(btn: HTMLElement, event: Event) {
  const targetEquipment = btn.dataset.selectEquipment;
  if (!targetEquipment) return;

  event.preventDefault();

  document.querySelectorAll<HTMLSelectElement>("[data-equipment-select]").forEach((select) => {
    const hasOption = Array.from(select.options).some((opt) => opt.value === targetEquipment);
    if (!hasOption) {
      const opt = document.createElement("option");
      opt.value = targetEquipment;
      opt.textContent = targetEquipment;
      select.appendChild(opt);
    }
    select.value = targetEquipment;
  });

  const heroBox = document.getElementById("orcamento-hero");
  if (heroBox) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heroBox.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });

    const nameInput = heroBox.querySelector<HTMLInputElement>('input[name="nome"]');
    const eqSelect = heroBox.querySelector<HTMLSelectElement>("[data-equipment-select]");
    if (eqSelect) {
      eqSelect.classList.add("border-machine");
      globalThis.setTimeout(() => eqSelect.classList.remove("border-machine"), 1400);
    }
    if (nameInput) {
      globalThis.setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
    }
  }
}

async function handleLeadFormSubmit(form: HTMLFormElement) {
  if (form.dataset.submitting === "true") return;

  const nomeInput = form.querySelector<HTMLInputElement>('input[name="nome"]');
  const whatsInput = form.querySelector<HTMLInputElement>('input[name="whatsapp"]');
  const eqSelect = form.querySelector<HTMLSelectElement>('select[name="equipamento"]');
  const cidadeInput = form.querySelector<HTMLInputElement>('input[name="cidade"]');
  const lgpdInput = form.querySelector<HTMLInputElement>('input[name="lgpd"]');
  const honeypotInput = form.querySelector<HTMLInputElement>('input[name="website"]');
  const submitBtn = form.querySelector<HTMLButtonElement>("[data-submit-btn]");
  const feedbackEl = form.querySelector<HTMLElement>("[data-form-feedback]");

  if (!nomeInput || !whatsInput || !eqSelect || !lgpdInput || !submitBtn) return;

  // 1. Proteção Honeypot
  if (honeypotInput && honeypotInput.value.trim().length > 0) {
    showFeedback(feedbackEl, "Pedido recebido.", "success");
    form.reset();
    return;
  }

  // 2. Validação no cliente
  const nome = nomeInput.value.trim();
  const whatsapp = formatPhoneBR(whatsInput.value);
  whatsInput.value = whatsapp;
  const digits = whatsapp.replace(/\D/g, "");
  const equipamento = eqSelect.value.trim() || "Orçamento Geral";
  const cidade = cidadeInput?.value.trim() || "";

  if (nome.length < 2) {
    showFeedback(feedbackEl, "Informe seu nome (mínimo 2 caracteres).", "error");
    nomeInput.focus();
    return;
  }

  if (digits.length < 10 || digits.length > 11) {
    showFeedback(feedbackEl, "Informe um WhatsApp válido com DDD (ex.: (15) 99999-9999).", "error");
    whatsInput.focus();
    return;
  }

  if (!lgpdInput.checked) {
    showFeedback(
      feedbackEl,
      "Marque a autorização da Política de Privacidade (LGPD) para continuar.",
      "error",
    );
    lgpdInput.focus();
    return;
  }

  // 3. Limite de 1 envio a cada 30 segundos por navegador
  const cooldown = getRemainingCooldownSeconds();
  if (cooldown > 0) {
    showFeedback(
      feedbackEl,
      `Aguarde ${cooldown}s antes de enviar outro pedido, ou clique em WhatsApp direto abaixo.`,
      "error",
    );
    return;
  }

  form.dataset.submitting = "true";
  const btnLabelSpan = submitBtn.querySelector("span");
  const originalText = btnLabelSpan?.textContent || submitBtn.textContent || "Enviar";
  submitBtn.disabled = true;
  submitBtn.classList.add("opacity-75");
  if (btnLabelSpan) btnLabelSpan.textContent = "Enviando pedido...";

  const origem = form.dataset.origem || "hero";
  const varianteHero = getActiveHeroVariant();
  const whatsUrl = buildWhatsAppUrl({
    nome,
    whatsapp,
    equipamento,
    cidade: cidade || undefined,
  });

  try {
    // Grava no Supabase via fetch; se falhar, abre o WhatsApp mesmo assim
    await saveLeadToSupabase({
      nome,
      whatsapp,
      equipamento,
      cidade: cidade || "Não informada",
      tipo_contato: "whatsapp",
      origem,
      lgpd_consentimento: true,
    });
  } catch {
    // Fallback silencioso para nunca perder o lead
  } finally {
    recordSubmitTimestamp();

    trackLeadGenerated({
      equipamento,
      origem,
      cidade: cidade || "Não informada",
      variante_hero: varianteHero,
    });

    showFeedback(
      feedbackEl,
      "Pedido registrado! Abrindo seu WhatsApp com os dados preenchidos.",
      "success",
      whatsUrl,
    );

    const popup = window.open(whatsUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(whatsUrl);
    }

    form.dataset.submitting = "false";
    submitBtn.disabled = false;
    submitBtn.classList.remove("opacity-75");
    if (btnLabelSpan) btnLabelSpan.textContent = originalText;
  }
}

/** Inicialização via event delegation (3 listeners únicos, custo ~0 ms no boot) */
export function initLeadConversion() {
  if (typeof window === "undefined") return;

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.name === "whatsapp") {
      target.value = formatPhoneBR(target.value);
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const selectBtn = target.closest<HTMLElement>("[data-select-equipment]");
    if (selectBtn) {
      handleEquipmentPreselect(selectBtn, event);
      return;
    }

    const whatsEl = target.closest<HTMLElement>("[data-track-whatsapp]");
    if (whatsEl) {
      trackWhatsAppClick(
        whatsEl.dataset.equipamento || "Orçamento Geral",
        whatsEl.dataset.origem || "site",
        getActiveHeroVariant(),
      );
      return;
    }

    const phoneEl = target.closest<HTMLElement>("[data-track-phone]");
    if (phoneEl) {
      trackPhoneClick(phoneEl.dataset.origem || "site", getActiveHeroVariant());
    }
  });

  document.addEventListener("submit", (event) => {
    const form =
      event.target instanceof HTMLFormElement && event.target.matches("[data-lead-form]")
        ? event.target
        : null;
    if (!form) return;
    event.preventDefault();
    void handleLeadFormSubmit(form);
  });
}
