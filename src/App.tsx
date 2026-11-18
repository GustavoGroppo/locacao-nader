import { lazy, Suspense, useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Lock,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";
import logo from "@/assets/logo.webp";
import {
  COMPANY,
  EQUIPAMENTOS_COMPACTOS,
  EQUIPAMENTOS_PESADOS,
  FAQ_ITEMS,
  resolveHeroVariant,
  type HeroVariant,
} from "@/data/company";
import type { LegalDocType } from "@/components/LegalModals";
import { CookieBanner } from "@/components/CookieBanner";
import type { LeadModalRequest } from "@/components/LeadCaptureModal";
import { captureAdParams, trackPhoneClick } from "@/lib/tracking";

const LeadCaptureModal = lazy(() =>
  import("@/components/LeadCaptureModal").then((m) => ({ default: m.LeadCaptureModal })),
);
const LegalModal = lazy(() =>
  import("@/components/LegalModals").then((m) => ({ default: m.LegalModal })),
);

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.41 1.3-1.96 1.38-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.04.9 2.19.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z" />
    </svg>
  );
}

const DIFERENCIAIS = [
  {
    icon: Truck,
    titulo: "Frota própria e revisada",
    desc: "Manutenção preventiva rigorosa para evitar paradas na sua obra.",
  },
  {
    icon: ShieldCheck,
    titulo: "Operadores habilitados (NR-12)",
    desc: "Profissionais experientes e certificados para operação segura.",
  },
  {
    icon: MapPin,
    titulo: "Atendimento em Sorocaba e Região",
    desc: "Logística ágil com frota própria para atender sua obra com pontualidade.",
  },
  {
    icon: Zap,
    titulo: "Orçamento rápido",
    desc: "Retorno direto no WhatsApp sem burocracia para agilizar sua obra.",
  },
  {
    icon: FileCheck2,
    titulo: "Nota Fiscal",
    desc: "Documentação completa para construtoras, indústrias, condomínios e obras.",
  },
  {
    icon: Award,
    titulo: "Mais de 17 anos de experiência",
    desc: "Empresa ativa desde 05/02/2009 com solidez e compromisso no prazo.",
  },
];

const PASSOS = [
  {
    num: "01",
    titulo: "Chame no WhatsApp",
    desc: "Informe o equipamento desejado, a cidade da obra e o período de locação.",
  },
  {
    num: "02",
    titulo: "Receba o orçamento rápido",
    desc: "Nossa equipe envia as condições claras diretamente no seu WhatsApp.",
  },
  {
    num: "03",
    titulo: "Equipamento na obra",
    desc: "Levamos a máquina com operador habilitado NR-12 até o seu canteiro.",
  },
];

type OpenWhatsAppFn = (equipamento: string, origem: string) => void;

export default function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [forceCookieBanner, setForceCookieBanner] = useState(false);
  const [heroVariant] = useState<HeroVariant>(() => resolveHeroVariant());
  const [leadModal, setLeadModal] = useState<LeadModalRequest>({
    open: false,
    equipamento: "Caminhão Munck 8T",
    intent: "whatsapp",
    origem: "hero",
  });

  useEffect(() => {
    captureAdParams();
    document.title = heroVariant.pageTitle;
  }, [heroVariant.pageTitle]);

  const openWhatsAppModal: OpenWhatsAppFn = (equipamento, origem) => {
    setLeadModal({
      open: true,
      equipamento,
      intent: "whatsapp",
      origem,
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans antialiased pb-20 md:pb-0">
      <Header onOpenWhatsApp={() => openWhatsAppModal(heroVariant.whatsLabel, "header")} />

      <main>
        <Hero
          variant={heroVariant}
          onOpenWhatsApp={() => openWhatsAppModal(heroVariant.whatsLabel, "hero")}
        />

        <TrustBar />

        <MainEquipmentSection onOpenWhatsApp={openWhatsAppModal} />

        <CompactEquipmentSection onOpenWhatsApp={openWhatsAppModal} />

        <WhyNaderSection />

        <HowItWorksSection
          onOpenWhatsApp={() => openWhatsAppModal("Orçamento Geral", "como_funciona")}
        />

        <FaqSection />

        <FinalCtaSection
          onOpenWhatsApp={() => openWhatsAppModal(heroVariant.whatsLabel, "cta_final")}
        />
      </main>

      <Footer
        onOpenLegal={setLegalDoc}
        onOpenCookies={() => setForceCookieBanner(true)}
        onOpenWhatsApp={() => openWhatsAppModal("Orçamento Geral", "footer")}
      />

      <FloatingWhatsDesktop
        onOpenWhatsApp={() => openWhatsAppModal(heroVariant.whatsLabel, "floating_desktop")}
      />

      <MobileStickyBar
        onOpenWhatsApp={() => openWhatsAppModal(heroVariant.whatsLabel, "mobile_sticky_bar")}
      />

      {leadModal.open && (
        <Suspense fallback={null}>
          <LeadCaptureModal
            request={leadModal}
            onClose={() => setLeadModal((prev) => ({ ...prev, open: false }))}
          />
        </Suspense>
      )}

      {legalDoc && (
        <Suspense fallback={null}>
          <LegalModal doc={legalDoc} onSelectDoc={setLegalDoc} onClose={() => setLegalDoc(null)} />
        </Suspense>
      )}

      <CookieBanner
        forceOpen={forceCookieBanner}
        onCloseForce={() => setForceCookieBanner(false)}
        onOpenLegal={setLegalDoc}
      />
    </div>
  );
}

/* 5.1 Header fixo (sticky), minimalista */
function Header({ onOpenWhatsApp }: { onOpenWhatsApp: () => void }) {
  return (
    <header className="sticky top-0 z-40 h-[60px] bg-[#0F0F10]/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto max-w-6xl h-full px-4 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-2.5 shrink-0"
          aria-label="Início Nader Engenharia"
        >
          <img
            src={logo}
            alt="Logo Nader Engenharia"
            width={44}
            height={30}
            className="h-7 w-auto invert"
          />
          <span className="font-display text-white text-base sm:text-lg tracking-wide leading-none">
            NADER <span className="text-[#F5A800]">ENGENHARIA</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-white/80 font-medium">
          <a href="#equipamentos" className="hover:text-[#F5A800] transition-colors">
            Equipamentos
          </a>
          <a href="#como-funciona" className="hover:text-[#F5A800] transition-colors">
            Como funciona
          </a>
          <a href="#duvidas" className="hover:text-[#F5A800] transition-colors">
            Dúvidas
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenWhatsApp}
          className="inline-flex items-center justify-center min-h-[40px] md:min-h-[42px] bg-[#F5A800] text-[#0F0F10] font-display uppercase tracking-wider px-4 rounded-xl hover:brightness-110 transition text-xs sm:text-sm font-bold shrink-0 cursor-pointer"
        >
          Orçamento grátis
        </button>
      </div>
    </header>
  );
}

/* 5.2 Hero (acima da dobra) */
function Hero({ variant, onOpenWhatsApp }: { variant: HeroVariant; onOpenWhatsApp: () => void }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0A0A0C] via-[#111115] to-[#0F0F10] text-white border-b border-white/10">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,168,0,0.16),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-9 sm:py-14 lg:py-18 text-center">
        <span className="inline-flex items-center gap-2 bg-white/8 border border-white/15 text-white font-display text-xs sm:text-sm uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full">
          <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" aria-hidden="true" />
          <MapPin className="h-3.5 w-3.5 text-[#F5A800] shrink-0" />
          Sorocaba e Região
        </span>

        <h1 className="mt-4 font-display text-[28px] sm:text-5xl lg:text-[54px] leading-[1.06] uppercase text-white tracking-tight">
          {variant.h1Main} <span className="text-[#F5A800]">{variant.h1Highlight}</span>
        </h1>

        <p className="mt-3.5 text-sm sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
          {variant.subtitle}
        </p>

        <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row justify-center gap-3 sm:gap-3.5 max-w-xl mx-auto">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[54px] bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm sm:text-base px-7 py-3.5 rounded-xl hover:brightness-105 transition font-bold shadow-[0_8px_30px_rgba(37,211,102,0.28)] cursor-pointer"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            {variant.ctaLabel}
          </button>

          <a
            href={COMPANY.telHref}
            onClick={() => trackPhoneClick("hero", variant.key)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[54px] border border-white/25 bg-white/8 text-white font-display uppercase tracking-wider text-sm sm:text-base px-7 py-3.5 rounded-xl hover:bg-white hover:text-[#0F0F10] transition font-bold"
          >
            <Phone className="h-5 w-5 text-[#F5A800] shrink-0" />
            Ligar: {COMPANY.phoneDisplay}
          </a>
        </div>

        <p className="mt-2.5 text-xs text-white/60">Resposta rápida • Sem compromisso</p>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm text-white/85 font-medium">
          <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
            <Award className="h-3.5 w-3.5 text-[#F5A800] shrink-0" />
            +17 anos de mercado
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
            <Truck className="h-3.5 w-3.5 text-[#F5A800] shrink-0" />
            Frota própria
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F5A800] shrink-0" />
            Operadores NR-12
          </span>
        </div>
      </div>
    </section>
  );
}

/* 5.3 Faixa de confiança */
function TrustBar() {
  const items = [
    { icon: Truck, label: "Frota própria" },
    { icon: ShieldCheck, label: "Operador habilitado NR-12" },
    { icon: FileCheck2, label: "Nota Fiscal" },
    { icon: WhatsAppIcon, label: "Resposta rápida no WhatsApp" },
  ];

  return (
    <section className="bg-[#F4F4F5] border-b border-zinc-200 py-5">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-zinc-200/80 shadow-xs"
            >
              <div className="h-9 w-9 rounded-lg bg-[#0F0F10] text-[#F5A800] flex items-center justify-center shrink-0">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <span className="text-sm font-semibold text-[#0F0F10] leading-tight">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* 5.4 Equipamentos principais */
function MainEquipmentSection({ onOpenWhatsApp }: { onOpenWhatsApp: OpenWhatsAppFn }) {
  return (
    <section id="equipamentos" className="py-14 sm:py-18 bg-white reveal-section">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F5A800] font-semibold">
            Linha Pesada — Frota Própria
          </span>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl uppercase text-[#0F0F10]">
            O equipamento certo para a sua obra
          </h2>
          <p className="mt-2 text-base text-zinc-600">
            Atendimento para construtoras, empreiteiros, indústrias, condomínios e obras em geral.
          </p>
        </div>

        {/* Mobile: carrossel horizontal com snap; Desktop: grid 2x2 */}
        <div className="mt-8 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible">
          {EQUIPAMENTOS_PESADOS.map((item) => (
            <article
              key={item.nome}
              className="snap-start shrink-0 w-[85%] sm:w-[70%] md:w-auto bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F0F10]">
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={400}
                  className="h-full w-full object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display text-xl sm:text-2xl text-[#0F0F10]">{item.nome}</h3>
                <p className="mt-1.5 text-base text-zinc-600 leading-snug">{item.desc}</p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {item.idealPara.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-zinc-100 text-zinc-700 px-2.5 py-1 rounded-lg border border-zinc-200/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-1 mt-auto">
                  <button
                    type="button"
                    onClick={() => onOpenWhatsApp(item.nome, "card_principal")}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm font-bold px-5 py-3 rounded-xl hover:brightness-105 transition cursor-pointer"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                    Orçamento deste equipamento
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5.5 Equipamentos de canteiro */
function CompactEquipmentSection({ onOpenWhatsApp }: { onOpenWhatsApp: OpenWhatsAppFn }) {
  return (
    <section className="py-14 sm:py-16 bg-[#F4F4F5] border-y border-zinc-200 reveal-section">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F5A800] font-semibold">
            Linha Complementar
          </span>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl uppercase text-[#0F0F10]">
            Equipamentos de canteiro
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
          {EQUIPAMENTOS_COMPACTOS.map((item) => {
            const isCover = item.nome === "Andaimes" || item.nome === "Escoramentos";
            return (
              <button
                key={item.nome}
                type="button"
                onClick={() => onOpenWhatsApp(item.nome, "card_canteiro")}
                className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col text-left hover:border-[#F5A800] hover:shadow-md transition cursor-pointer"
              >
                <div className="aspect-[16/10] w-full bg-[#FAFAFA] border-b border-zinc-100 p-2.5 flex items-center justify-center">
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    width={360}
                    height={225}
                    className={`h-full w-full rounded-lg group-hover:scale-105 transition-transform duration-500 ${
                      isCover ? "object-cover" : "object-contain"
                    }`}
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <h3 className="font-display text-base sm:text-lg text-[#0F0F10]">
                      {item.nome}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-600 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                  <span className="mt-3.5 inline-flex items-center justify-center gap-1.5 min-h-[40px] w-full bg-[#25D366]/12 border border-[#25D366]/35 group-hover:bg-[#25D366] text-[#0F0F10] font-display text-xs uppercase tracking-wider font-bold px-3 py-2 rounded-lg transition-colors">
                    <WhatsAppIcon className="h-4 w-4 text-[#16A34A] group-hover:text-[#0F0F10] shrink-0 transition-colors" />
                    Orçar no WhatsApp
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Banner horizontal "Não achou? Fale com a gente" */}
        <div className="mt-5 bg-[#0F0F10] text-white rounded-xl p-5 sm:p-6 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-[#F5A800] text-[#0F0F10] flex items-center justify-center shrink-0">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl text-white">
                Não achou o equipamento que precisa?
              </h3>
              <p className="mt-0.5 text-sm text-white/75">
                Consulte nossa equipe no WhatsApp para outros equipamentos de obra e prazos
                especiais.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenWhatsApp("Orçamento Geral", "card_nao_achou")}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-xs sm:text-sm font-bold px-5 py-3 rounded-xl hover:brightness-105 transition shrink-0 cursor-pointer"
          >
            <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
            Chamar no WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}

/* 5.6 Por que escolher a Nader */
function WhyNaderSection() {
  return (
    <section className="py-14 sm:py-18 bg-[#0F0F10] text-white reveal-section">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F5A800] font-semibold">
            Segurança &amp; Confiança
          </span>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl uppercase text-white">
            Por que escolher a Nader Engenharia
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {DIFERENCIAIS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.titulo}
                className="bg-[#1A1A1D] border border-white/10 rounded-xl p-5 hover:border-[#F5A800]/50 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-[#F5A800] text-[#0F0F10] flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg text-white">{item.titulo}</h3>
                <p className="mt-1.5 text-sm sm:text-base text-white/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 5.7 Como funciona (3 passos) */
function HowItWorksSection({ onOpenWhatsApp }: { onOpenWhatsApp: () => void }) {
  return (
    <section id="como-funciona" className="py-14 sm:py-18 bg-white reveal-section">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F5A800] font-semibold">
            Sem burocracia
          </span>
          <h2 className="mt-1.5 font-display text-3xl sm:text-4xl uppercase text-[#0F0F10]">
            Como funciona a locação em 3 passos
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-5">
          {PASSOS.map((step) => (
            <div
              key={step.num}
              className="bg-[#F4F4F5] border border-zinc-200 rounded-xl p-6 flex flex-col"
            >
              <span className="font-display text-3xl font-bold text-[#F5A800]">{step.num}</span>
              <h3 className="mt-2 font-display text-xl text-[#0F0F10]">{step.titulo}</h3>
              <p className="mt-2 text-base text-zinc-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm sm:text-base px-7 py-3.5 rounded-xl hover:brightness-105 transition font-bold shadow-sm cursor-pointer"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Pedir orçamento no WhatsApp
          </button>
          <p className="mt-2 text-xs text-zinc-500">Resposta rápida • Sem compromisso</p>
        </div>
      </div>
    </section>
  );
}

/* 5.10 FAQ Accordion */
function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="duvidas"
      className="py-14 sm:py-16 bg-[#F4F4F5] border-t border-zinc-200 reveal-section"
    >
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F5A800] font-semibold">
            Tire suas dúvidas
          </span>
          <h2 className="mt-1.5 font-display text-3xl uppercase text-[#0F0F10]">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="mt-8 bg-white border border-zinc-200 rounded-xl divide-y divide-zinc-200 overflow-hidden">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[56px] flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-zinc-50 transition-colors"
                >
                  <span className="font-display text-base sm:text-lg text-[#0F0F10] uppercase">
                    {item.q}
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform ${
                      isOpen ? "rotate-45 text-[#F5A800]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-base text-zinc-600 leading-relaxed">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 5.11 CTA final */
function FinalCtaSection({ onOpenWhatsApp }: { onOpenWhatsApp: () => void }) {
  return (
    <section className="py-14 sm:py-18 bg-[#0F0F10] text-white border-t border-white/10">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase text-white">
          Precisa de um equipamento para sua obra?
        </h2>
        <p className="mt-3 text-base sm:text-lg text-white/80 max-w-xl mx-auto">
          Fale direto com nossa equipe pelo WhatsApp ou telefone e receba seu orçamento rápido.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3.5">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm sm:text-base px-7 py-3.5 rounded-xl hover:brightness-105 transition font-bold cursor-pointer"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            Pedir orçamento no WhatsApp
          </button>

          <a
            href={COMPANY.telHref}
            onClick={() => trackPhoneClick("cta_final")}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] border border-white/30 bg-white/5 text-white font-display uppercase tracking-wider text-sm sm:text-base px-7 py-3.5 rounded-xl hover:bg-white hover:text-[#0F0F10] transition font-bold"
          >
            <Phone className="h-5 w-5 shrink-0" />
            Ligar agora: {COMPANY.phoneDisplay}
          </a>
        </div>

        <p className="mt-3 text-xs text-white/65">Resposta rápida • Sem compromisso</p>

        <p className="mt-6 inline-flex items-center justify-center gap-2 text-sm text-white/75">
          <Clock className="h-4 w-4 text-[#F5A800] shrink-0" />
          <span>Horário de atendimento: {COMPANY.horario}</span>
        </p>
      </div>
    </section>
  );
}

/* 5.12 Rodapé enxuto */
function Footer({
  onOpenLegal,
  onOpenCookies,
  onOpenWhatsApp,
}: {
  onOpenLegal: (doc: LegalDocType) => void;
  onOpenCookies: () => void;
  onOpenWhatsApp: () => void;
}) {
  return (
    <footer className="bg-[#09090A] text-white/80 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src={logo}
              alt="Logo Nader Engenharia"
              width={44}
              height={30}
              className="h-8 w-auto invert"
            />
            <span className="font-display text-white text-lg">
              NADER <span className="text-[#F5A800]">ENGENHARIA</span>
            </span>
          </div>
          <div className="mt-3.5 space-y-1 text-sm text-white/70">
            <p className="text-white/95 font-semibold">{COMPANY.razaoSocial}</p>
            <p>CNPJ: {COMPANY.cnpj}</p>
            <p>{COMPANY.endereco}</p>
            <p>{COMPANY.horario}</p>
          </div>
        </div>

        <div>
          <h3 className="font-display text-white text-base mb-3">Atendimento</h3>
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-[#25D366] transition cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366] shrink-0" />
            WhatsApp: {COMPANY.whatsappDisplay}
          </button>
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            Site protegido (HTTPS) • LGPD
          </div>
        </div>

        <div>
          <h3 className="font-display text-white text-base mb-3">Informações Legais</h3>
          <ul className="flex flex-col items-start gap-2.5 text-sm text-white/75">
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal("privacidade")}
                className="hover:text-[#F5A800] transition underline-offset-4 hover:underline cursor-pointer"
              >
                Política de Privacidade (LGPD)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal("termos")}
                className="hover:text-[#F5A800] transition underline-offset-4 hover:underline cursor-pointer"
              >
                Termos de Uso e Locação
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenCookies}
                className="hover:text-[#F5A800] transition underline-offset-4 hover:underline cursor-pointer"
              >
                Preferências de Cookies
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-white/55">
        © {new Date().getFullYear()} {COMPANY.razaoSocial} — CNPJ {COMPANY.cnpj}.
      </div>
    </footer>
  );
}

/* Botão flutuante apenas no desktop */
function FloatingWhatsDesktop({ onOpenWhatsApp }: { onOpenWhatsApp: () => void }) {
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
      onClick={onOpenWhatsApp}
      aria-label="Pedir orçamento no WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-3 group cursor-pointer"
    >
      <span className="bg-white text-[#0F0F10] font-semibold text-xs px-3.5 py-2 rounded-xl shadow-lg border border-zinc-200 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">
        Orçamento no WhatsApp
      </span>
      <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-[#0F0F10] shadow-lg hover:scale-105 transition">
        <WhatsAppIcon className="h-6 w-6" />
      </span>
    </button>
  );
}

/* Barra fixa inferior no mobile (aparece após rolar) */
function MobileStickyBar({ onOpenWhatsApp }: { onOpenWhatsApp: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F0F10]/95 backdrop-blur-md border-t border-white/15 p-2.5 flex gap-2.5 md:hidden">
      <a
        href={COMPANY.telHref}
        onClick={() => trackPhoneClick("mobile_sticky_bar")}
        className="flex-1 min-h-[48px] flex items-center justify-center gap-2 bg-[#1A1A1D] text-white border border-white/20 font-display uppercase tracking-wider text-sm font-bold rounded-xl"
      >
        <Phone className="h-4 w-4 text-[#F5A800] shrink-0" />
        Ligar
      </a>
      <button
        type="button"
        onClick={onOpenWhatsApp}
        className="flex-1 min-h-[48px] flex items-center justify-center gap-2 bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm font-bold rounded-xl cursor-pointer"
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        WhatsApp
      </button>
    </div>
  );
}
