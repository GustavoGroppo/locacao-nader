import { useEffect, useState } from "react";
import { ShieldCheck, X, CheckCircle2, Phone, Loader2 } from "lucide-react";
import { ALL_EQUIPAMENTOS, buildWhatsAppUrl, COMPANY, formatPhoneBR } from "@/data/company";
import { saveLeadToSupabase } from "@/lib/supabase";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";
import type { LegalDocType } from "./LegalModals";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.96 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.04.9 2.19.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z" />
    </svg>
  );
}

export interface LeadModalRequest {
  open: boolean;
  equipamento: string;
  intent: "whatsapp" | "telefone";
  origem: string;
}

interface LeadCaptureModalProps {
  request: LeadModalRequest;
  onClose: () => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export function LeadCaptureModal({ request, onClose, onOpenLegal }: LeadCaptureModalProps) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [equipamento, setEquipamento] = useState(request.equipamento || "Caminhão Munck 8T");
  const [cidade, setCidade] = useState("");
  const [consentimento, setConsentimento] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [completedUrl, setCompletedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (request.open) {
      setEquipamento(request.equipamento || "Caminhão Munck 8T");
      setConsentimento(false);
      setErrorMsg(null);
      setCompletedUrl(null);
    }
  }, [request.open, request.equipamento, request.origem]);

  if (!request.open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = nome.trim();
    const digits = whatsapp.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setErrorMsg("Informe seu nome completo para continuar.");
      return;
    }
    if (digits.length < 10 || digits.length > 11) {
      setErrorMsg("Informe um número de WhatsApp válido com DDD (ex: 15 99999-9999).");
      return;
    }
    if (!consentimento) {
      setErrorMsg(
        "Você precisa aceitar a Política de Privacidade e os Termos de Uso antes de prosseguir.",
      );
      return;
    }

    setSubmitting(true);

    await saveLeadToSupabase({
      nome: cleanName,
      whatsapp,
      equipamento,
      cidade: cidade.trim() || "Não informada",
      tipo_contato: request.intent,
      origem: request.origem,
      lgpd_consentimento: true,
    });

    if (request.intent === "whatsapp") {
      trackWhatsAppClick(equipamento, request.origem);
    } else {
      trackPhoneClick(request.origem);
    }

    const targetUrl =
      request.intent === "telefone"
        ? `tel:+${COMPANY.phone}`
        : buildWhatsAppUrl({
            nome: cleanName,
            whatsapp,
            equipamento,
            cidade: cidade.trim() || undefined,
          });

    setSubmitting(false);
    setCompletedUrl(targetUrl);

    if (request.intent === "whatsapp") {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = targetUrl;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
    >
      <div className="relative w-full max-w-md bg-[#0F0F10] text-white border border-white/15 rounded-2xl shadow-2xl overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de cadastro"
          className="absolute top-4 right-4 text-white/60 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {completedUrl ? (
          <div className="p-7 text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-[#25D366]/15 text-[#25D366] flex items-center justify-center mb-4">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 id="lead-modal-title" className="font-display text-2xl uppercase">
              Solicitação Registrada
            </h3>
            <p className="mt-2 text-sm text-white/75">
              Obrigado, <strong>{nome}</strong>. Seu pedido para <strong>{equipamento}</strong> foi
              salvo com segurança.
            </p>

            {request.intent === "telefone" ? (
              <div className="mt-6 space-y-3">
                <a
                  href={`tel:+${COMPANY.phone}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F5A800] text-black font-display uppercase tracking-wider text-sm py-3.5 px-5 rounded-lg hover:brightness-110 transition"
                >
                  <Phone className="h-4 w-4" />
                  Ligar Fixo: {COMPANY.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl({ nome, whatsapp, equipamento, cidade })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-black font-display uppercase tracking-wider text-sm py-3.5 px-5 rounded-lg hover:brightness-110 transition"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chamar no WhatsApp: {COMPANY.whatsappDisplay}
                </a>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                <a
                  href={completedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] text-black font-display uppercase tracking-wider text-sm py-3.5 px-5 rounded-lg hover:brightness-110 transition"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Abrir Conversa no WhatsApp
                </a>
                <p className="text-xs text-white/50">
                  Caso o WhatsApp não tenha aberto automaticamente, clique no botão acima.
                </p>
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F5A800] font-display font-semibold">
                <ShieldCheck className="h-3.5 w-3.5" />
                Atendimento Direto · Sem Compromisso
              </span>
              <h3 id="lead-modal-title" className="mt-1.5 font-display text-2xl uppercase">
                {request.intent === "telefone"
                  ? "Identifique-se para Ligar"
                  : "Solicitar Orçamento"}
              </h3>
              <p className="mt-1 text-xs text-white/65">
                Informe seu nome e WhatsApp para liberarmos o atendimento imediato da nossa equipe.
              </p>
            </div>

            {errorMsg && (
              <div className="bg-red-500/15 border border-red-500/40 text-red-200 text-xs px-3.5 py-2.5 rounded-lg">
                {errorMsg}
              </div>
            )}

            <div>
              <label
                htmlFor="modal-nome"
                className="block text-[11px] uppercase tracking-wider text-white/75 mb-1.5 font-semibold"
              >
                Nome Completo *
              </label>
              <input
                id="modal-nome"
                type="text"
                required
                maxLength={120}
                autoComplete="name"
                placeholder="Ex: João Silva"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full bg-[#181818] border border-white/15 rounded-lg py-3 px-3.5 text-white text-sm focus:outline-none focus:border-[#F5A800] transition"
              />
            </div>

            <div>
              <label
                htmlFor="modal-whatsapp"
                className="block text-[11px] uppercase tracking-wider text-white/75 mb-1.5 font-semibold"
              >
                WhatsApp com DDD *
              </label>
              <input
                id="modal-whatsapp"
                type="tel"
                required
                autoComplete="tel"
                placeholder="(15) 99999-9999"
                value={whatsapp}
                onChange={(e) => setWhatsapp(formatPhoneBR(e.target.value))}
                className="w-full bg-[#181818] border border-white/15 rounded-lg py-3 px-3.5 text-white text-sm focus:outline-none focus:border-[#F5A800] transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="modal-equipamento"
                  className="block text-[11px] uppercase tracking-wider text-white/75 mb-1.5 font-semibold"
                >
                  Equipamento
                </label>
                <select
                  id="modal-equipamento"
                  value={equipamento}
                  onChange={(e) => setEquipamento(e.target.value)}
                  className="w-full bg-[#181818] border border-white/15 rounded-lg py-3 px-3 text-white text-sm focus:outline-none focus:border-[#F5A800] transition"
                >
                  {ALL_EQUIPAMENTOS.map((item) => (
                    <option key={item.nome} value={item.nome}>
                      {item.nome}
                    </option>
                  ))}
                  <option value="Orçamento Geral">Orçamento Geral</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="modal-cidade"
                  className="block text-[11px] uppercase tracking-wider text-white/75 mb-1.5 font-semibold"
                >
                  Cidade da Obra
                </label>
                <input
                  id="modal-cidade"
                  type="text"
                  maxLength={80}
                  placeholder="Ex: Sorocaba"
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                  className="w-full bg-[#181818] border border-white/15 rounded-lg py-3 px-3.5 text-white text-sm focus:outline-none focus:border-[#F5A800] transition"
                />
              </div>
            </div>

            {/* Checkbox obrigatório desmarcado por padrão (LGPD) */}
            <label className="flex items-start gap-2.5 text-xs text-white/75 cursor-pointer select-none pt-1">
              <input
                type="checkbox"
                checked={consentimento}
                onChange={(e) => setConsentimento(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#181818] accent-[#f5a800] shrink-0 cursor-pointer"
              />
              <span className="leading-relaxed">
                Li e concordo com a{" "}
                <button
                  type="button"
                  onClick={() => onOpenLegal("privacidade")}
                  className="text-[#F5A800] underline hover:brightness-110 cursor-pointer"
                >
                  Política de Privacidade
                </button>{" "}
                e os{" "}
                <button
                  type="button"
                  onClick={() => onOpenLegal("termos")}
                  className="text-[#F5A800] underline hover:brightness-110 cursor-pointer"
                >
                  Termos de Uso
                </button>
                , autorizando o contato da Nader Engenharia via WhatsApp/telefone (LGPD). *
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className={`w-full inline-flex items-center justify-center gap-2 text-[#0F0F10] font-display font-bold uppercase tracking-wider text-sm sm:text-base py-3.5 px-5 rounded-xl hover:brightness-105 disabled:opacity-60 transition cursor-pointer min-h-[52px] ${
                request.intent === "telefone" ? "bg-[#F5A800]" : "bg-[#25D366]"
              }`}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Registrando...
                </>
              ) : request.intent === "telefone" ? (
                <>
                  <Phone className="h-4 w-4" />
                  Continuar para Ligação
                </>
              ) : (
                <>
                  <WhatsAppIcon className="h-4 w-4" />
                  Continuar para WhatsApp
                </>
              )}
            </button>

            <p className="text-[11px] text-center text-white/45">
              Orçamento transparente e sem taxas ocultas · Resposta em até 24h úteis
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
