import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Lock, Mail, MessageSquare, Phone } from "lucide-react";
import logo from "@/assets/logo.webp";
import {
  ALL_EQUIPAMENTOS,
  buildWhatsAppUrl,
  COMPANY,
  EQUIPAMENTOS_COMPACTOS,
  EQUIPAMENTOS_PESADOS,
  formatPhoneBR,
  HERO_MONTAGE_SETS,
} from "@/data/company";
import { LeadCaptureModal, type LeadModalRequest } from "@/components/LeadCaptureModal";
import { LegalModal, type LegalDocType } from "@/components/LegalModals";
import { CookieBanner } from "@/components/CookieBanner";
import { saveLeadToSupabase } from "@/lib/supabase";

export default function App() {
  const [modalReq, setModalReq] = useState<LeadModalRequest>({
    open: false,
    equipamento: "Caminhão Munck",
    intent: "whatsapp",
    origem: "hero",
  });
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [forceCookieBanner, setForceCookieBanner] = useState(false);

  const openLeadModal = (opts: {
    equipamento?: string;
    intent?: "whatsapp" | "telefone";
    origem: string;
  }) => {
    setModalReq({
      open: true,
      equipamento: opts.equipamento || "Caminhão Munck",
      intent: opts.intent || "whatsapp",
      origem: opts.origem,
    });
  };

  return (
    <div className="min-h-screen bg-white text-ink font-sans antialiased pb-20 sm:pb-0">
      <Header onRequestQuote={() => openLeadModal({ origem: "header_orcamento" })} />

      <main>
        <Hero
          onRequestQuote={() => openLeadModal({ origem: "hero_whatsapp" })}
          onRequestCall={() => openLeadModal({ intent: "telefone", origem: "hero_telefone" })}
          onSelectEquipment={(nome) =>
            openLeadModal({ equipamento: nome, origem: `hero_montagem_${nome}` })
          }
        />

        <FrotaSection
          onSelectEquipment={(nome) => openLeadModal({ equipamento: nome, origem: `card_${nome}` })}
        />

        <OrcamentoInlineSection onOpenLegal={setLegalDoc} />
      </main>

      <Footer
        onRequestQuote={(intent) => openLeadModal({ intent, origem: `footer_${intent}` })}
        onOpenLegal={setLegalDoc}
        onOpenCookies={() => setForceCookieBanner(true)}
      />

      <FloatingWhatsButton onClick={() => openLeadModal({ origem: "botao_flutuante_whatsapp" })} />

      <MobileBottomBar
        onCall={() => openLeadModal({ intent: "telefone", origem: "mobile_bar_telefone" })}
        onWhats={() => openLeadModal({ origem: "mobile_bar_whatsapp" })}
      />

      <LeadCaptureModal
        request={modalReq}
        onClose={() => setModalReq((prev) => ({ ...prev, open: false }))}
        onOpenLegal={setLegalDoc}
      />

      <LegalModal doc={legalDoc} onSelectDoc={setLegalDoc} onClose={() => setLegalDoc(null)} />

      <CookieBanner
        forceOpen={forceCookieBanner}
        onCloseForce={() => setForceCookieBanner(false)}
        onOpenLegal={setLegalDoc}
      />
    </div>
  );
}

function Header({ onRequestQuote }: { onRequestQuote: () => void }) {
  return (
    <header className="sticky top-0 z-40 bg-black/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 shrink-0">
          <img
            src={logo}
            alt="Logo Nader Engenharia"
            width={52}
            height={36}
            className="h-9 w-auto invert"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-white text-lg sm:text-xl tracking-wide">
              NADER <span className="text-brand">ENGENHARIA</span>
            </span>
            <span className="font-sans text-[10px] tracking-[0.18em] text-white/65 uppercase mt-0.5">
              Locação de Equipamentos
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-white/80 font-medium">
          <a href="#frota" className="hover:text-brand transition">
            Equipamentos
          </a>
          <a href="#orcamento" className="hover:text-brand transition">
            Orçamento
          </a>
        </nav>

        <button
          type="button"
          onClick={onRequestQuote}
          className="bg-brand text-black font-display uppercase tracking-wider px-4 sm:px-5 py-2.5 rounded-lg hover:brightness-110 transition text-xs sm:text-sm font-bold cursor-pointer"
        >
          Solicitar Orçamento
        </button>
      </div>
    </header>
  );
}

function Hero({
  onRequestQuote,
  onRequestCall,
  onSelectEquipment,
}: {
  onRequestQuote: () => void;
  onRequestCall: () => void;
  onSelectEquipment: (nome: string) => void;
}) {
  const [setIdx, setSetIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSetIdx((prev) => (prev + 1) % HERO_MONTAGE_SETS.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-[#0a0a0a] text-white overflow-hidden border-b border-white/10">
      {/* Metade Direita em fundo integrado com montagem 2x2 e degradê contínuo para a esquerda */}
      <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%] order-2">
        <div className="grid grid-cols-2 gap-0 h-full w-full">
          {[0, 1, 2, 3].map((slotIdx) => {
            const activeTile = HERO_MONTAGE_SETS[setIdx][slotIdx];
            return (
              <button
                key={slotIdx}
                type="button"
                onClick={() => onSelectEquipment(activeTile.equipamento)}
                aria-label={`Solicitar orçamento para ${activeTile.equipamento}`}
                className="group relative aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden bg-[#0a0a0a] text-left cursor-pointer focus:outline-none"
              >
                {HERO_MONTAGE_SETS.map((montageSet, sIdx) => {
                  const tile = montageSet[slotIdx];
                  return (
                    <img
                      key={`${sIdx}-${tile.label}`}
                      src={tile.src}
                      alt={tile.alt}
                      width={380}
                      height={285}
                      fetchPriority={sIdx === 0 && slotIdx < 2 ? "high" : "auto"}
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 group-hover:scale-105 ${
                        sIdx === setIdx ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                    />
                  );
                })}
                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
                <span className="relative z-10 flex h-full items-end p-2.5 sm:p-3">
                  <span className="font-display text-[11px] sm:text-xs uppercase tracking-wider text-white/95 drop-shadow">
                    {activeTile.label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Degradê suave entre o texto (#0a0a0a) e a montagem de imagens, sem linha de separação */}
        <div className="hidden lg:block absolute inset-y-0 left-0 w-48 xl:w-64 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent pointer-events-none z-10" />
        <div className="lg:hidden absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/65 to-transparent pointer-events-none z-10" />
      </div>

      {/* Conteúdo sobreposto à esquerda com transição suave */}
      <div className="relative z-20 mx-auto max-w-6xl px-4 py-12 sm:py-16 lg:py-24 pointer-events-none">
        <div className="max-w-lg lg:max-w-[46%] pointer-events-auto">
          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.22em] text-brand font-semibold">
            Alumínio, Sorocaba e Região
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[50px] leading-[1.06] uppercase">
            Locação de Equipamentos para <span className="text-brand">Construção Civil</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
            Caminhão Munck, Retroescavadeira e Caminhão Basculante com frota própria, operadores
            certificados NR-12 e Nota Fiscal.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wider text-sm px-6 py-3.5 rounded-lg hover:brightness-110 transition font-bold cursor-pointer"
            >
              <MessageSquare className="h-4.5 w-4.5 shrink-0" />
              Solicitar Orçamento
            </button>
            <button
              type="button"
              onClick={onRequestCall}
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-black/50 backdrop-blur-sm text-white font-display uppercase tracking-wider text-sm px-6 py-3.5 rounded-lg hover:bg-white hover:text-black transition cursor-pointer"
            >
              <Phone className="h-4.5 w-4.5 shrink-0" />
              Ligar Agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FrotaSection({ onSelectEquipment }: { onSelectEquipment: (nome: string) => void }) {
  return (
    <section id="frota" className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <span className="font-display text-xs tracking-[0.2em] uppercase text-brand font-semibold">
              Frota Própria
            </span>
            <h2 className="mt-1 font-display text-3xl uppercase text-ink">
              Equipamentos para Locação
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-500">
            Atendimento em Sorocaba, Alumínio, Votorantim, São Roque, Itu e região.
          </p>
        </div>

        {/* Linha Pesada */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
          {EQUIPAMENTOS_PESADOS.map((item) => (
            <article
              key={item.nome}
              className="group bg-[#0e0e0e] text-white rounded-xl overflow-hidden border border-black/10 shadow-sm flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#141414] relative">
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  width={380}
                  height={285}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                {item.realFleetPhoto && (
                  <span className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-sm text-white/95 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-white/15">
                    Frota Real
                  </span>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-display text-lg text-white">{item.nome}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/75 flex-1 leading-relaxed">
                  {item.desc}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectEquipment(item.nome)}
                  className="mt-4 inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wide text-xs sm:text-sm px-4 py-2.5 rounded-lg hover:brightness-110 transition w-full font-bold cursor-pointer"
                >
                  Cotar {item.nome.split(" ")[0]}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Linha Compacta enxuta em 1 linha */}
        <h3 className="font-display text-base sm:text-lg mt-10 mb-3.5 text-ink uppercase tracking-wide">
          Também Locamos para Canteiro
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {EQUIPAMENTOS_COMPACTOS.map((item) => {
            const isCover = item.nome === "Andaimes" || item.nome === "Escoramentos";
            return (
              <button
                key={item.nome}
                type="button"
                onClick={() => onSelectEquipment(item.nome)}
                className="group bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col hover:border-brand hover:shadow-sm transition text-left cursor-pointer"
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden bg-white border-b border-neutral-100 flex items-center justify-center ${
                    isCover ? "p-0" : "p-2.5"
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    width={300}
                    height={225}
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                      isCover ? "object-cover" : "object-contain"
                    }`}
                  />
                </div>
                <div className="p-2.5 w-full flex items-center justify-between gap-1">
                  <span className="font-display text-xs text-ink font-bold truncate">
                    {item.nome}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-brand shrink-0" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Transparência na Oferta + Condições */}
        <p className="mt-6 text-xs text-neutral-600 flex items-center gap-2 bg-neutral-50 border border-neutral-200/80 rounded-lg px-4 py-3">
          <CheckCircle2 className="h-4 w-4 text-brand shrink-0" />
          <span>
            <strong>Transparência na Oferta:</strong> locação diária, semanal ou mensal sob
            consulta, com valores, frete e operador informados previamente sem taxas ocultas.
          </span>
        </p>
      </div>
    </section>
  );
}

function OrcamentoInlineSection({ onOpenLegal }: { onOpenLegal: (doc: LegalDocType) => void }) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [equipamento, setEquipamento] = useState("Caminhão Munck");
  const [consentimento, setConsentimento] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successUrl, setSuccessUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanName = nome.trim();
    const digits = whatsapp.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setErrorMsg("Informe seu nome completo.");
      return;
    }
    if (digits.length < 10 || digits.length > 11) {
      setErrorMsg("Informe um número de WhatsApp válido com DDD.");
      return;
    }
    if (!consentimento) {
      setErrorMsg("Marque a caixa de consentimento (LGPD) antes de enviar.");
      return;
    }

    setSubmitting(true);

    await saveLeadToSupabase({
      nome: cleanName,
      whatsapp,
      equipamento,
      cidade: "Não informada",
      tipo_contato: "whatsapp",
      origem: "formulario_pagina",
      lgpd_consentimento: true,
    });

    const waUrl = buildWhatsAppUrl({
      nome: cleanName,
      whatsapp,
      equipamento,
    });

    setSubmitting(false);
    setSuccessUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="orcamento" className="py-10 sm:py-14 bg-neutral-50 border-t border-neutral-200/80">
      <div className="mx-auto max-w-2xl px-4">
        <div className="bg-[#0e0e0e] text-white rounded-2xl p-6 sm:p-8 shadow-lg border border-black/10">
          <div className="text-center">
            <h2 className="font-display text-2xl sm:text-3xl uppercase">
              Solicite seu <span className="text-brand">Orçamento</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-white/70">
              Informe seu nome e WhatsApp para atendimento imediato.
            </p>
          </div>

          {successUrl ? (
            <div className="mt-6 bg-white/5 border border-white/10 rounded-xl p-5 text-center space-y-3">
              <CheckCircle2 className="h-9 w-9 text-[#25D366] mx-auto" />
              <p className="text-sm text-white/85">
                Cadastro recebido, <strong>{nome}</strong>! Clique abaixo para falar no WhatsApp.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={successUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-black font-display uppercase tracking-wider text-xs sm:text-sm px-5 py-2.5 rounded-lg font-bold hover:brightness-110 transition"
                >
                  <MessageSquare className="h-4 w-4" />
                  Abrir WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessUrl(null);
                    setConsentimento(false);
                  }}
                  className="inline-flex items-center gap-2 bg-white/10 text-white font-display uppercase tracking-wider text-xs px-4 py-2.5 rounded-lg hover:bg-white/20 transition cursor-pointer"
                >
                  Novo Orçamento
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
              {errorMsg && (
                <div className="bg-red-500/15 border border-red-500/40 text-red-200 text-xs px-4 py-2 rounded-lg">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  id="form-nome"
                  type="text"
                  required
                  maxLength={120}
                  aria-label="Nome completo"
                  placeholder="Seu nome *"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full bg-[#181818] border border-white/15 rounded-lg py-2.5 px-3.5 text-white text-sm focus:outline-none focus:border-brand transition"
                />
                <input
                  id="form-whatsapp"
                  type="tel"
                  required
                  aria-label="WhatsApp com DDD"
                  placeholder="WhatsApp (DDD) *"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(formatPhoneBR(e.target.value))}
                  className="w-full bg-[#181818] border border-white/15 rounded-lg py-2.5 px-3.5 text-white text-sm focus:outline-none focus:border-brand transition"
                />
                <select
                  id="form-equip"
                  aria-label="Equipamento"
                  value={equipamento}
                  onChange={(e) => setEquipamento(e.target.value)}
                  className="w-full bg-[#181818] border border-white/15 rounded-lg py-2.5 px-3.5 text-white text-sm focus:outline-none focus:border-brand transition"
                >
                  {ALL_EQUIPAMENTOS.map((item) => (
                    <option key={item.nome} value={item.nome}>
                      {item.nome}
                    </option>
                  ))}
                  <option value="Orçamento Geral">Orçamento Geral</option>
                </select>
              </div>

              {/* Checkbox obrigatório desmarcado por padrão */}
              <label className="flex items-start gap-2 text-[11px] text-white/75 cursor-pointer select-none pt-0.5">
                <input
                  type="checkbox"
                  checked={consentimento}
                  onChange={(e) => setConsentimento(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#181818] accent-[#f5a800] shrink-0 cursor-pointer"
                />
                <span className="leading-relaxed">
                  Li e aceito a{" "}
                  <button
                    type="button"
                    onClick={() => onOpenLegal("privacidade")}
                    className="text-brand underline hover:brightness-110 cursor-pointer"
                  >
                    Política de Privacidade
                  </button>
                  ,{" "}
                  <button
                    type="button"
                    onClick={() => onOpenLegal("termos")}
                    className="text-brand underline hover:brightness-110 cursor-pointer"
                  >
                    Termos de Uso
                  </button>{" "}
                  e{" "}
                  <button
                    type="button"
                    onClick={() => onOpenLegal("reembolso")}
                    className="text-brand underline hover:brightness-110 cursor-pointer"
                  >
                    Garantia e Cancelamento
                  </button>
                  , autorizando contato comercial (LGPD). *
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand text-black font-display font-bold uppercase tracking-wider text-sm py-3.5 px-6 rounded-lg hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Salvando...
                  </>
                ) : (
                  <>
                    <MessageSquare className="h-4 w-4" />
                    Solicitar Orçamento no WhatsApp
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer({
  onRequestQuote,
  onOpenLegal,
  onOpenCookies,
}: {
  onRequestQuote: (intent: "whatsapp" | "telefone") => void;
  onOpenLegal: (doc: LegalDocType) => void;
  onOpenCookies: () => void;
}) {
  return (
    <footer className="bg-[#0a0a0a] text-white/80 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-3">
        {/* Coluna 1: Dados Oficiais da Empresa */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Nader Engenharia"
              width={52}
              height={36}
              className="h-9 w-auto invert"
            />
            <span className="font-display text-white text-lg">
              NADER <span className="text-brand">ENGENHARIA</span>
            </span>
          </div>
          <div className="mt-4 space-y-1.5 text-xs text-white/70 leading-relaxed">
            <p className="text-white/90 font-semibold">{COMPANY.razaoSocial}</p>
            <p>
              CNPJ: {COMPANY.cnpj} · Ativa desde {COMPANY.fundacao}
            </p>
            <p>{COMPANY.endereco}</p>
            <p>{COMPANY.horario}</p>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
            <Lock className="h-3.5 w-3.5" />
            Site Protegido SSL (HTTPS) · LGPD
          </div>
        </div>

        {/* Coluna 2: Contatos Diretos */}
        <div>
          <h3 className="font-display text-white text-base mb-3">Atendimento Direto</h3>
          <div className="flex flex-col items-start gap-2.5 text-xs sm:text-sm text-white/80">
            <button
              type="button"
              onClick={() => onRequestQuote("whatsapp")}
              className="inline-flex items-center gap-2 hover:text-brand transition cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-brand shrink-0" />
              WhatsApp: {COMPANY.whatsappDisplay}
            </button>
            <button
              type="button"
              onClick={() => onRequestQuote("telefone")}
              className="inline-flex items-center gap-2 hover:text-brand transition cursor-pointer"
            >
              <Phone className="h-4 w-4 text-brand shrink-0" />
              Telefone: {COMPANY.phoneDisplay}
            </button>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-2 hover:text-brand transition break-all"
            >
              <Mail className="h-4 w-4 text-brand shrink-0" />
              {COMPANY.email}
            </a>
          </div>
        </div>

        {/* Coluna 3: Políticas e Segurança */}
        <div>
          <h3 className="font-display text-white text-base mb-3">Políticas e Transparência</h3>
          <ul className="flex flex-col items-start gap-2 text-xs sm:text-sm text-white/75">
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal("privacidade")}
                className="hover:text-brand transition underline-offset-4 hover:underline cursor-pointer"
              >
                Política de Privacidade (LGPD)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal("termos")}
                className="hover:text-brand transition underline-offset-4 hover:underline cursor-pointer"
              >
                Termos de Uso e Locação
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal("reembolso")}
                className="hover:text-brand transition underline-offset-4 hover:underline cursor-pointer"
              >
                Garantia, Cancelamento e Reembolso
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal("direitos")}
                className="hover:text-brand transition underline-offset-4 hover:underline cursor-pointer"
              >
                Direitos de Imagem, Fontes e Marcas
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenCookies}
                className="hover:text-brand transition underline-offset-4 hover:underline cursor-pointer"
              >
                Preferências de Cookies
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-white/55">
        © {new Date().getFullYear()} {COMPANY.razaoSocial} — CNPJ {COMPANY.cnpj}. Todos os direitos
        reservados.
      </div>
    </footer>
  );
}

function FloatingWhatsButton({ onClick }: { onClick: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Solicitar orçamento pelo WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-3 group cursor-pointer"
    >
      <span className="bg-white text-neutral-900 font-semibold text-xs px-3.5 py-2 rounded-xl shadow-lg border border-neutral-200 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">
        Orçamento no WhatsApp
      </span>
      <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition">
        <MessageSquare className="h-6 w-6" />
      </span>
    </button>
  );
}

function MobileBottomBar({ onCall, onWhats }: { onCall: () => void; onWhats: () => void }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-t border-white/10 p-3 flex gap-3 sm:hidden">
      <button
        type="button"
        onClick={onCall}
        className="flex-1 flex items-center justify-center gap-2 bg-[#1c1c1c] text-white border border-white/15 font-display uppercase tracking-wider text-xs py-3 font-bold rounded-lg cursor-pointer"
      >
        <Phone className="h-4 w-4 text-brand shrink-0" />
        Ligar Agora
      </button>
      <button
        type="button"
        onClick={onWhats}
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-black font-display uppercase tracking-wider text-xs py-3 font-bold rounded-lg cursor-pointer"
      >
        <MessageSquare className="h-4 w-4 shrink-0" />
        WhatsApp
      </button>
    </div>
  );
}
