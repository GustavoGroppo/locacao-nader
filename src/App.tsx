import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  ShieldCheck,
  Truck,
  Wrench,
  Loader2,
} from "lucide-react";
import logo from "@/assets/logo.webp";
import {
  ALL_EQUIPAMENTOS,
  buildWhatsAppUrl,
  CIDADES_ATENDIDAS,
  COMPANY,
  EQUIPAMENTOS_COMPACTOS,
  EQUIPAMENTOS_PESADOS,
  formatPhoneBR,
  HERO_SLIDES,
} from "@/data/company";
import { LeadCaptureModal, type LeadModalRequest } from "@/components/LeadCaptureModal";
import { LegalModal, type LegalDocType } from "@/components/LegalModals";
import { CookieBanner } from "@/components/CookieBanner";
import { saveLeadToSupabase } from "@/lib/supabase";

const PILARES = [
  {
    icon: ShieldCheck,
    titulo: "Operadores Certificados NR-12",
    desc: "Equipe treinada e habilitada para operação segura de munck e retroescavadeira.",
  },
  {
    icon: Wrench,
    titulo: "Manutenção e Garantia Operacional",
    desc: "Frota revisada preventivamente, com reposição ágil em caso de falha técnica.",
  },
  {
    icon: Truck,
    titulo: "Entrega Pontual na Região",
    desc: "Base estratégica em Alumínio/SP atendendo Sorocaba e cidades vizinhas.",
  },
  {
    icon: FileCheck2,
    titulo: "Empresa Ativa desde 2009 + NF",
    desc: "Contrato transparente, emissão de Nota Fiscal e cancelamento justo.",
  },
];

const FAQS_ESSENCIAIS = [
  {
    q: "Como funcionam os prazos e modalidades de locação?",
    a: "Trabalhamos com locação diária, semanal e mensal, conforme a necessidade da sua obra. Os valores são informados de forma transparente antes da contratação, considerando equipamento, prazo, frete e operador.",
  },
  {
    q: "Qual a garantia se o equipamento apresentar problema?",
    a: "Todos os equipamentos passam por manutenção preventiva. Em caso de falha técnica não causada por mau uso, garantimos suporte prioritário ou substituição ágil sem cobrança pelas horas/dias parados.",
  },
  {
    q: "Como funciona o cancelamento ou reembolso?",
    a: "Cancelamentos solicitados antes da saída do equipamento da base são gratuitos, com reembolso integral de eventual sinal. Após a mobilização, cobram-se apenas custos efetivos de deslocamento e diárias utilizadas.",
  },
  {
    q: "Vocês atendem pequenas obras e emitem Nota Fiscal?",
    a: "Sim. Atendemos desde pequenas reformas residenciais até obras industriais e comerciais, com emissão de Nota Fiscal pela Nader Engenharia e Construção Ltda (CNPJ 10.633.547/0001-88).",
  },
];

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
        />

        <FrotaSection
          onSelectEquipment={(nome) => openLeadModal({ equipamento: nome, origem: `card_${nome}` })}
        />

        <DiferenciaisCoberturaSection />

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
            Frota e Equipamentos
          </a>
          <a href="#diferenciais" className="hover:text-brand transition">
            Diferenciais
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
}: {
  onRequestQuote: () => void;
  onRequestCall: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#0a0a0a] text-white border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Texto e CTAs */}
        <div className="lg:col-span-7">
          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.22em] text-brand font-semibold">
            Alumínio, Sorocaba e Região
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] uppercase">
            Locação de Equipamentos para <span className="text-brand">Construção Civil</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
            Caminhão Munck, Retroescavadeira, Caminhão Basculante e equipamentos para obra com frota
            própria, revisão preventiva e operadores certificados NR-12.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wider text-sm sm:text-base px-6 py-4 rounded-lg hover:brightness-110 transition font-bold cursor-pointer"
            >
              <MessageSquare className="h-5 w-5 shrink-0" />
              Solicitar Orçamento
            </button>
            <button
              type="button"
              onClick={onRequestCall}
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 text-white font-display uppercase tracking-wider text-sm sm:text-base px-6 py-4 rounded-lg hover:bg-white hover:text-black transition cursor-pointer"
            >
              <Phone className="h-5 w-5 shrink-0" />
              Ligar Agora
            </button>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-white/65 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Desde 2009</span>
            <span aria-hidden>·</span>
            <span>Frota própria segurada</span>
            <span aria-hidden>·</span>
            <span>Emissão de Nota Fiscal</span>
          </p>
        </div>

        {/* Vitrine da Frota Real (4 segundos) - evita esticar fotos originais em tela cheia */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[430px] rounded-2xl overflow-hidden bg-[#141414] border border-white/15 shadow-2xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.label}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === slideIdx ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  {slide.portrait && (
                    <img
                      src={slide.src}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover blur-xl opacity-35 scale-110"
                    />
                  )}
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    width={380}
                    height={285}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    className={`relative h-full w-full ${
                      slide.portrait ? "object-contain" : "object-cover object-center"
                    }`}
                  />
                </div>
              ))}
              <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-sm text-white/95 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/15">
                Foto Real da Frota
              </span>
            </div>

            <div className="px-4 py-3 flex items-center justify-between gap-3 bg-[#121212] border-t border-white/10">
              <span className="text-xs font-display uppercase tracking-wider text-white/90">
                {HERO_SLIDES[slideIdx].label}
              </span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Fotos da frota">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.label}
                    type="button"
                    aria-label={`Ver ${slide.label}`}
                    aria-selected={idx === slideIdx}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIdx ? "w-5 bg-brand" : "w-1.5 bg-white/35 hover:bg-white/65"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FrotaSection({ onSelectEquipment }: { onSelectEquipment: (nome: string) => void }) {
  return (
    <section id="frota" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="font-display text-xs tracking-[0.2em] uppercase text-brand font-semibold">
            Frota &amp; Equipamentos
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl uppercase text-ink">
            Máquinas Pesadas e Compactas
          </h2>
          <p className="mt-2.5 text-neutral-600 text-sm sm:text-base">
            Fotos reais da nossa linha pesada em operação. Escolha o equipamento e solicite seu
            orçamento em segundos.
          </p>
        </div>

        {/* Linha Pesada */}
        <h3 className="font-display text-xl sm:text-2xl mt-10 mb-5 border-l-4 border-brand pl-3 text-ink">
          Linha Pesada — Frota Própria
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EQUIPAMENTOS_PESADOS.map((item) => (
            <article
              key={item.nome}
              className="group bg-[#0e0e0e] text-white rounded-xl overflow-hidden border border-black/10 shadow-sm flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#1a1a1a] relative">
                {item.portrait && (
                  <img
                    src={item.img}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover blur-xl opacity-35 scale-110"
                  />
                )}
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  width={380}
                  height={285}
                  className={`relative w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                    item.portrait ? "object-contain" : "object-cover object-center"
                  }`}
                />
                {item.realFleetPhoto && (
                  <span className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-sm text-white/95 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/15">
                    Foto Real da Frota
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h4 className="font-display text-xl text-white">{item.nome}</h4>
                <p className="mt-2 text-sm text-white/75 flex-1 leading-relaxed">{item.desc}</p>
                <p className="mt-3 text-[11px] text-brand/90 font-medium">{item.condicao}</p>
                <button
                  type="button"
                  onClick={() => onSelectEquipment(item.nome)}
                  className="mt-4 inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wide text-sm px-4 py-2.5 rounded-lg hover:brightness-110 transition w-full font-bold cursor-pointer"
                >
                  Cotar {item.nome.split(" ")[0]}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Linha Compacta */}
        <h3 className="font-display text-xl sm:text-2xl mt-12 mb-5 border-l-4 border-brand pl-3 text-ink">
          Equipamentos para Canteiro
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EQUIPAMENTOS_COMPACTOS.map((item) => {
            const isCover = item.nome === "Andaimes" || item.nome === "Escoramentos";
            return (
              <article
                key={item.nome}
                className="group bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div
                  className={`aspect-[16/10] overflow-hidden bg-white border-b border-neutral-100 flex items-center justify-center ${
                    isCover ? "p-0" : "p-4"
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    width={640}
                    height={400}
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                      isCover ? "object-cover" : "object-contain"
                    }`}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg text-ink font-bold">{item.nome}</h4>
                    <span className="text-[11px] font-medium text-neutral-500">Sob consulta</span>
                  </div>
                  <p className="mt-1.5 text-sm text-neutral-600 flex-1">{item.desc}</p>
                  <p className="mt-2.5 text-[11px] text-neutral-500">{item.condicao}</p>
                  <button
                    type="button"
                    onClick={() => onSelectEquipment(item.nome)}
                    className="mt-4 inline-flex items-center justify-center gap-2 bg-neutral-900 text-white font-display uppercase tracking-wide text-xs px-4 py-2.5 rounded-lg hover:bg-brand hover:text-black transition w-full font-bold cursor-pointer"
                  >
                    Solicitar Orçamento
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparência na Oferta */}
        <div className="mt-10 rounded-xl bg-neutral-50 border border-neutral-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 text-xs sm:text-sm text-neutral-700">
          <CheckCircle2 className="h-5 w-5 text-brand shrink-0" />
          <p>
            <strong>Transparência na Oferta:</strong> os valores variam conforme o equipamento,
            modalidade (diária, semanal ou mensal), distância da obra e necessidade de operador
            certificado. Todas as condições e fretes são detalhados na proposta antes do fechamento,
            sem taxas ocultas.
          </p>
        </div>
      </div>
    </section>
  );
}

function DiferenciaisCoberturaSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="diferenciais"
      className="py-16 sm:py-20 bg-neutral-50 border-y border-neutral-200/80"
    >
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Coluna Esquerda: Diferenciais + Cobertura */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="font-display text-xs tracking-[0.2em] uppercase text-brand font-semibold">
              Segurança &amp; Agilidade
            </span>
            <h2 className="mt-2 font-display text-3xl uppercase text-ink">
              Por que escolher a Nader
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILARES.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.titulo}
                  className="bg-white border border-neutral-200/90 rounded-xl p-4"
                >
                  <div className="h-9 w-9 rounded-lg bg-black text-brand flex items-center justify-center mb-3">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-display text-base uppercase text-ink">{p.titulo}</h3>
                  <p className="mt-1 text-xs text-neutral-600 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <p className="text-xs font-display uppercase tracking-wider text-neutral-500 mb-2.5 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand" />
              Cidades Atendidas em Sorocaba e Região
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CIDADES_ATENDIDAS.map((cidade) => (
                <span
                  key={cidade}
                  className="text-xs bg-white border border-neutral-200 text-neutral-700 px-2.5 py-1 rounded-md"
                >
                  {cidade}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Coluna Direita: Dúvidas Essenciais & Garantias */}
        <div className="lg:col-span-6">
          <span className="font-display text-xs tracking-[0.2em] uppercase text-brand font-semibold">
            Condições &amp; Garantias
          </span>
          <h2 className="mt-2 font-display text-3xl uppercase text-ink">Perguntas Frequentes</h2>

          <div className="mt-6 bg-white border border-neutral-200 rounded-xl divide-y divide-neutral-200">
            {FAQS_ESSENCIAIS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base uppercase tracking-wide text-ink">
                      {item.q}
                    </span>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform ${
                        isOpen ? "rotate-45 text-brand" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function OrcamentoInlineSection({ onOpenLegal }: { onOpenLegal: (doc: LegalDocType) => void }) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [equipamento, setEquipamento] = useState("Caminhão Munck");
  const [cidade, setCidade] = useState("");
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
      cidade: cidade.trim() || "Não informada",
      tipo_contato: "whatsapp",
      origem: "formulario_pagina",
      lgpd_consentimento: true,
    });

    const waUrl = buildWhatsAppUrl({
      nome: cleanName,
      whatsapp,
      equipamento,
      cidade: cidade.trim() || undefined,
    });

    setSubmitting(false);
    setSuccessUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="orcamento" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4">
        <div className="bg-[#0e0e0e] text-white rounded-2xl p-6 sm:p-10 shadow-xl border border-black/10">
          <div className="text-center max-w-lg mx-auto">
            <span className="text-brand text-xs uppercase tracking-[0.2em] font-display font-semibold">
              Cotação Direta
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl uppercase">
              Solicite seu Orçamento
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Preencha seu nome e WhatsApp abaixo para iniciar o atendimento imediato com nossa
              equipe técnica.
            </p>
          </div>

          {successUrl ? (
            <div className="mt-8 bg-white/5 border border-white/10 rounded-xl p-6 text-center space-y-4">
              <CheckCircle2 className="h-10 w-10 text-[#25D366] mx-auto" />
              <p className="text-sm text-white/85">
                Cadastro recebido, <strong>{nome}</strong>! Clique abaixo caso a janela do WhatsApp
                não tenha aberto automaticamente.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={successUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-black font-display uppercase tracking-wider text-sm px-6 py-3 rounded-lg font-bold hover:brightness-110 transition"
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
                  className="inline-flex items-center gap-2 bg-white/10 text-white font-display uppercase tracking-wider text-xs px-4 py-3 rounded-lg hover:bg-white/20 transition cursor-pointer"
                >
                  Novo Orçamento
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              {errorMsg && (
                <div className="bg-red-500/15 border border-red-500/40 text-red-200 text-xs px-4 py-2.5 rounded-lg">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="form-nome"
                    className="block text-xs uppercase tracking-wider text-white/75 mb-1.5 font-semibold"
                  >
                    Nome Completo *
                  </label>
                  <input
                    id="form-nome"
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Seu nome completo"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full bg-[#181818] border border-white/15 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-brand transition"
                  />
                </div>
                <div>
                  <label
                    htmlFor="form-whatsapp"
                    className="block text-xs uppercase tracking-wider text-white/75 mb-1.5 font-semibold"
                  >
                    WhatsApp com DDD *
                  </label>
                  <input
                    id="form-whatsapp"
                    type="tel"
                    required
                    placeholder="(15) 99999-9999"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(formatPhoneBR(e.target.value))}
                    className="w-full bg-[#181818] border border-white/15 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-brand transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="form-equip"
                    className="block text-xs uppercase tracking-wider text-white/75 mb-1.5 font-semibold"
                  >
                    Equipamento
                  </label>
                  <select
                    id="form-equip"
                    value={equipamento}
                    onChange={(e) => setEquipamento(e.target.value)}
                    className="w-full bg-[#181818] border border-white/15 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-brand transition"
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
                    htmlFor="form-cidade"
                    className="block text-xs uppercase tracking-wider text-white/75 mb-1.5 font-semibold"
                  >
                    Cidade da Obra
                  </label>
                  <input
                    id="form-cidade"
                    type="text"
                    maxLength={80}
                    placeholder="Ex: Sorocaba - SP"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    className="w-full bg-[#181818] border border-white/15 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-brand transition"
                  />
                </div>
              </div>

              {/* Checkbox obrigatório desmarcado por padrão */}
              <label className="flex items-start gap-2.5 text-xs text-white/75 cursor-pointer select-none pt-1">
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
                  , os{" "}
                  <button
                    type="button"
                    onClick={() => onOpenLegal("termos")}
                    className="text-brand underline hover:brightness-110 cursor-pointer"
                  >
                    Termos de Uso
                  </button>{" "}
                  e a{" "}
                  <button
                    type="button"
                    onClick={() => onOpenLegal("reembolso")}
                    className="text-brand underline hover:brightness-110 cursor-pointer"
                  >
                    Política de Garantia e Cancelamento
                  </button>
                  , autorizando o contato comercial via WhatsApp (LGPD). *
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand text-black font-display font-bold uppercase tracking-wider text-sm sm:text-base py-4 px-6 rounded-lg hover:brightness-110 disabled:opacity-60 transition cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Salvando e redirecionando...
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
