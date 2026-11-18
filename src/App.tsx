import { useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Lock,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";
import logo from "@/assets/logo.webp";
import munckHeroImg from "@/assets/caminhao-munck-locacao-sorocaba-frota-real.webp";
import {
  buildDirectWhatsAppUrl,
  buildEquipmentWhatsAppUrl,
  CIDADES_ATENDIDAS,
  COMPANY,
  DEPOIMENTOS_PLACEHOLDERS,
  EQUIPAMENTOS_COMPACTOS,
  EQUIPAMENTOS_PESADOS,
  FAQ_ITEMS,
} from "@/data/company";
import { LegalModal, type LegalDocType } from "@/components/LegalModals";
import { CookieBanner } from "@/components/CookieBanner";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";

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
    titulo: "Atendimento em toda a região",
    desc: "Base em Alumínio atendendo Sorocaba, Votorantim, São Roque, Itu e entorno.",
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

export default function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [forceCookieBanner, setForceCookieBanner] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#0F0F10] font-sans antialiased pb-20 md:pb-0">
      <Header />

      <main>
        <Hero />

        <TrustBar />

        <MainEquipmentSection />

        <CompactEquipmentSection />

        <WhyNaderSection />

        <HowItWorksSection />

        <SocialProofSection />

        <RegionsSection />

        <FaqSection />

        <FinalCtaSection />
      </main>

      <Footer onOpenLegal={setLegalDoc} onOpenCookies={() => setForceCookieBanner(true)} />

      <FloatingWhatsDesktop />

      <MobileStickyBar />

      <LegalModal doc={legalDoc} onSelectDoc={setLegalDoc} onClose={() => setLegalDoc(null)} />

      <CookieBanner
        forceOpen={forceCookieBanner}
        onCloseForce={() => setForceCookieBanner(false)}
        onOpenLegal={setLegalDoc}
      />
    </div>
  );
}

/* 5.1 Header fixo (sticky), minimalista */
function Header() {
  const headerWaUrl = buildDirectWhatsAppUrl(
    "Olá! Vi o site da Nader Engenharia e gostaria de pedir um orçamento grátis.",
  );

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

        <a
          href={headerWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("Orçamento Geral", "header")}
          className="inline-flex items-center justify-center min-h-[40px] md:min-h-[42px] bg-[#F5A800] text-[#0F0F10] font-display uppercase tracking-wider px-4 rounded-xl hover:brightness-110 transition text-xs sm:text-sm font-bold shrink-0"
        >
          Orçamento grátis
        </a>
      </div>
    </header>
  );
}

/* 5.2 Hero (acima da dobra) */
function Hero() {
  const heroWaUrl = buildDirectWhatsAppUrl(
    "Olá! Vi o site da Nader Engenharia e gostaria de pedir um orçamento de locação de equipamentos.",
  );

  return (
    <section className="relative bg-[#0F0F10] text-white overflow-hidden">
      {/* Imagem de fundo do caminhão munck com overlay escuro para legibilidade */}
      <img
        src={munckHeroImg}
        alt="Caminhão Munck 8T vermelho da frota própria Nader Engenharia com lança de 17m"
        width={950}
        height={655}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0F0F10] via-[#0F0F10]/85 to-[#0F0F10]/55"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:py-16 lg:py-20">
        <div className="max-w-2xl">
          <span className="inline-block bg-white/10 border border-white/15 text-[#F5A800] font-display text-xs sm:text-sm uppercase tracking-[0.18em] px-3 py-1 rounded-lg">
            Alumínio, Sorocaba e região
          </span>

          <h1 className="mt-4 font-display text-[30px] sm:text-5xl lg:text-[52px] leading-[1.08] uppercase text-white">
            Locação de caminhão munck, retroescavadeira e caminhão basculante{" "}
            <span className="text-[#F5A800]">com operador</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
            Frota própria, operadores com NR-12, nota fiscal e atendimento rápido. Peça seu
            orçamento em minutos.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("Orçamento Geral", "hero")}
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm sm:text-base px-6 py-3.5 rounded-xl hover:brightness-105 transition font-bold shadow-lg"
            >
              <MessageSquare className="h-5 w-5 shrink-0" />
              Pedir orçamento no WhatsApp
            </a>

            <a
              href={COMPANY.telHref}
              onClick={() => trackPhoneClick("hero")}
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] border border-white/35 bg-white/5 text-white font-display uppercase tracking-wider text-sm sm:text-base px-6 py-3.5 rounded-xl hover:bg-white hover:text-[#0F0F10] transition font-bold"
            >
              <Phone className="h-5 w-5 shrink-0" />
              Ligar agora
            </a>
          </div>

          <p className="mt-2.5 text-xs text-white/65">Resposta rápida • Sem compromisso</p>

          <p className="mt-6 pt-5 border-t border-white/15 text-sm text-white/85 font-medium">
            +17 anos de mercado • Frota própria • Operadores NR-12
          </p>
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
    { icon: MessageSquare, label: "Resposta rápida no WhatsApp" },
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
function MainEquipmentSection() {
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
                  <a
                    href={buildEquipmentWhatsAppUrl(item.whatsLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(item.nome, "card_principal")}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm font-bold px-5 py-3 rounded-xl hover:brightness-105 transition"
                  >
                    <MessageSquare className="h-4.5 w-4.5 shrink-0" />
                    Orçamento deste equipamento
                  </a>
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
function CompactEquipmentSection() {
  const notFoundUrl = buildDirectWhatsAppUrl(
    "Olá! Vi o site da Nader Engenharia e preciso de um equipamento específico para minha obra. Podem me ajudar?",
  );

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

        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {EQUIPAMENTOS_COMPACTOS.map((item) => {
            const isCover = item.nome === "Andaimes" || item.nome === "Escoramentos";
            return (
              <a
                key={item.nome}
                href={buildEquipmentWhatsAppUrl(item.nome)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(item.nome, "card_canteiro")}
                className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col hover:border-[#F5A800] hover:shadow-md transition"
              >
                <div
                  className={`aspect-[16/10] w-full overflow-hidden bg-white border-b border-zinc-100 flex items-center justify-center ${
                    isCover ? "p-0" : "p-3"
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    width={360}
                    height={225}
                    className={`h-full w-full group-hover:scale-105 transition-transform duration-500 ${
                      isCover ? "object-cover" : "object-contain"
                    }`}
                  />
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-base text-[#0F0F10]">{item.nome}</h3>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-600 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F0F10] group-hover:text-[#F5A800] transition-colors">
                    <MessageSquare className="h-3.5 w-3.5 text-[#25D366]" />
                    Orçar no WhatsApp
                  </span>
                </div>
              </a>
            );
          })}

          {/* Card final "Não achou? Fale com a gente" */}
          <a
            href={notFoundUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("Outro Equipamento / Consulta", "card_nao_achou")}
            className="col-span-2 sm:col-span-1 lg:col-span-2 bg-[#0F0F10] text-white rounded-xl p-5 flex flex-col justify-between border border-white/10 hover:border-[#F5A800] transition"
          >
            <div>
              <div className="h-10 w-10 rounded-xl bg-[#F5A800] text-[#0F0F10] flex items-center justify-center">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl text-white">Não achou? Fale com a gente</h3>
              <p className="mt-1.5 text-sm text-white/75">
                Consulte nossa equipe para outros equipamentos de obra e prazos especiais.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-xs sm:text-sm font-bold px-4 py-3 rounded-xl">
              <MessageSquare className="h-4 w-4 shrink-0" />
              Chamar no WhatsApp
            </span>
          </a>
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
function HowItWorksSection() {
  const howWaUrl = buildDirectWhatsAppUrl(
    "Olá! Quero fazer um orçamento de locação. Equipamento: [informar] | Cidade: [informar].",
  );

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
          <a
            href={howWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("Orçamento 3 Passos", "como_funciona")}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm sm:text-base px-7 py-3.5 rounded-xl hover:brightness-105 transition font-bold shadow-sm"
          >
            <MessageSquare className="h-5 w-5 shrink-0" />
            Pedir orçamento no WhatsApp
          </a>
          <p className="mt-2 text-xs text-zinc-500">Resposta rápida • Sem compromisso</p>
        </div>
      </div>
    </section>
  );
}

/* 5.8 Prova social (placeholders marcados) */
function SocialProofSection() {
  return (
    <section className="py-14 sm:py-16 bg-[#F4F4F5] border-y border-zinc-200 reveal-section">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F5A800] font-semibold">
              Avaliações de Clientes
            </span>
            <h2 className="mt-1.5 font-display text-3xl uppercase text-[#0F0F10]">
              Quem já locou com a Nader
            </h2>
          </div>

          {/* Bloco pronto para nota e link do Google */}
          <div className="bg-white border border-zinc-200 rounded-xl px-4 py-3 flex items-center gap-3">
            <div className="flex items-center gap-1 text-[#F5A800]">
              <Star className="h-4.5 w-4.5 fill-current" />
              <Star className="h-4.5 w-4.5 fill-current" />
              <Star className="h-4.5 w-4.5 fill-current" />
              <Star className="h-4.5 w-4.5 fill-current" />
              <Star className="h-4.5 w-4.5 fill-current" />
            </div>
            <div className="text-xs sm:text-sm text-zinc-700">
              <strong className="text-[#0F0F10]">[SUBSTITUIR: Nota Google]</strong> •{" "}
              <span className="underline">[SUBSTITUIR: Link Google Avaliações]</span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {DEPOIMENTOS_PLACEHOLDERS.map((dep, idx) => (
            <blockquote
              key={idx}
              className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between shadow-xs"
            >
              <p className="text-base text-zinc-700 leading-relaxed">{dep.texto}</p>
              <footer className="mt-4 pt-3 border-t border-zinc-100">
                <p className="font-bold text-sm text-[#0F0F10]">{dep.nome}</p>
                <p className="text-xs text-zinc-500">{dep.empresaOuCidade}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5.9 Regiões atendidas + mapa lazy-load */
function RegionsSection() {
  return (
    <section className="py-14 sm:py-16 bg-white reveal-section">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6">
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#F5A800] font-semibold">
            Área de Atendimento
          </span>
          <h2 className="mt-1.5 font-display text-3xl uppercase text-[#0F0F10]">
            Base em Alumínio atendendo toda a região
          </h2>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">
            Logística ágil a partir da nossa sede em Alumínio/SP para levar os equipamentos até a
            sua obra com pontualidade.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {CIDADES_ATENDIDAS.map((cidade) => (
              <span
                key={cidade}
                className="inline-flex items-center gap-1.5 text-sm font-medium bg-[#F4F4F5] border border-zinc-200 text-[#0F0F10] px-3 py-1.5 rounded-xl"
              >
                <MapPin className="h-3.5 w-3.5 text-[#F5A800] shrink-0" />
                {cidade}
              </span>
            ))}
          </div>

          <p className="mt-5 text-sm text-zinc-500">{COMPANY.endereco}</p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 shadow-xs">
            <iframe
              title="Localização da sede Nader Engenharia em Alumínio/SP"
              src={COMPANY.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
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
function FinalCtaSection() {
  const finalWaUrl = buildDirectWhatsAppUrl(
    "Olá! Preciso de um equipamento para minha obra e gostaria de solicitar um orçamento.",
  );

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
          <a
            href={finalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("Orçamento Geral", "cta_final")}
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm sm:text-base px-7 py-3.5 rounded-xl hover:brightness-105 transition font-bold"
          >
            <MessageSquare className="h-5 w-5 shrink-0" />
            Pedir orçamento no WhatsApp
          </a>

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
}: {
  onOpenLegal: (doc: LegalDocType) => void;
  onOpenCookies: () => void;
}) {
  const footerWaUrl = buildDirectWhatsAppUrl(
    "Olá! Vi o site da Nader Engenharia e gostaria de falar com o atendimento.",
  );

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
          <a
            href={footerWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("Contato Rodapé", "footer")}
            className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-[#25D366] transition"
          >
            <MessageSquare className="h-4 w-4 text-[#25D366] shrink-0" />
            WhatsApp: {COMPANY.whatsappDisplay}
          </a>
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
function FloatingWhatsDesktop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={buildDirectWhatsAppUrl(
        "Olá! Vi o site da Nader Engenharia e gostaria de solicitar um orçamento.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick("Orçamento Flutuante", "floating_desktop")}
      aria-label="Pedir orçamento no WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-3 group"
    >
      <span className="bg-white text-[#0F0F10] font-semibold text-xs px-3.5 py-2 rounded-xl shadow-lg border border-zinc-200 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">
        Orçamento no WhatsApp
      </span>
      <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-[#0F0F10] shadow-lg hover:scale-105 transition">
        <MessageSquare className="h-6 w-6" />
      </span>
    </a>
  );
}

/* Barra fixa inferior no mobile (aparece após rolar) */
function MobileStickyBar() {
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
      <a
        href={buildDirectWhatsAppUrl(
          "Olá! Vi o site da Nader Engenharia e gostaria de pedir um orçamento.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("Orçamento Mobile Bar", "mobile_sticky_bar")}
        className="flex-1 min-h-[48px] flex items-center justify-center gap-2 bg-[#25D366] text-[#0F0F10] font-display uppercase tracking-wider text-sm font-bold rounded-xl"
      >
        <MessageSquare className="h-4 w-4 shrink-0" />
        WhatsApp
      </a>
    </div>
  );
}
