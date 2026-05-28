import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/logo.png";
import heroImg from "@/assets/retroescavadeira.jpg";
import retroImg from "@/assets/retroescavadeira.jpg";
import picaoImg from "@/assets/picao.png";
import picaoDemImg from "@/assets/picao-demolidor.jpg";
import munckImg from "@/assets/munck.jpg";
import basculanteImg from "@/assets/basculante.png";
import equipImg from "@/assets/equipamentos.jpg";
import betoneiraImg from "@/assets/betoneira.jpg";
import rompedorImg from "@/assets/rompedor.jpg";
import serraImg from "@/assets/serra-clipper.jpg";
import andaimeImg from "@/assets/andaime.jpg";
import escoramentoImg from "@/assets/escoramento.jpg";
import outrosImg from "@/assets/outros-equipamentos.jpg";

// TODO: substituir pelo telefone real da Nader Engenharia
const PHONE = "5515999999999";
const PHONE_DISPLAY = "(15) 99999-9999";
const WA_MSG = encodeURIComponent(
  "Olá, gostaria de um orçamento para locação de equipamentos.",
);
const WA_URL = `https://wa.me/${PHONE}?text=${WA_MSG}`;
const TEL_URL = `tel:+${PHONE}`;

function waLink(equip?: string) {
  const msg = equip
    ? `Olá, gostaria de um orçamento para locação de: ${equip}.`
    : "Olá, gostaria de um orçamento para locação de equipamentos.";
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Locação de Equipamentos em Sorocaba | Nader Engenharia",
      },
      {
        name: "description",
        content:
          "Locação de retroescavadeira, caminhão munck, basculante e equipamentos para construção civil em Sorocaba e região. Operadores certificados. Orçamento em 24h.",
      },
      { property: "og:title", content: "Locação de Equipamentos em Sorocaba | Nader Engenharia" },
      {
        property: "og:description",
        content:
          "Equipamentos revisados, operadores certificados, atendimento ágil em Sorocaba e região.",
      },
      { property: "og:url", content: "https://nader-engenharia.lovable.app" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://nader-engenharia.lovable.app" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Nader Engenharia",
          description:
            "Locação de equipamentos para construção civil em Sorocaba e região.",
          url: "https://nader-engenharia.lovable.app",
          areaServed: [
            "Sorocaba",
            "Votorantim",
            "Alumínio",
            "Mairinque",
            "São Roque",
            "Araçariguama",
            "Salto de Pirapora",
            "Araçoiaba da Serra",
            "Piedade",
          ],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Sorocaba",
            addressRegion: "SP",
            addressCountry: "BR",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Landing,
});


const cidades = [
  "Sorocaba",
  "Votorantim",
  "Alumínio",
  "Mairinque",
  "São Roque",
  "Araçariguama",
  "Salto de Pirapora",
  "Araçoiaba da Serra",
  "Piedade",
  "Entre outros",
];

const grandes = [
  {
    nome: "Caminhão Munck",
    desc: "Capacidade até 7,0T · lança de 17,0m",
    img: munckImg,
  },
  {
    nome: "Retroescavadeira",
    desc: "Escavação e movimentação de terra",
    img: retroImg,
  },
  {
    nome: "Retroescavadeira com Picão",
    desc: "Demolição de concreto · 3.500 kg",
    img: picaoDemImg,
  },
  {
    nome: "Caminhão Basculante",
    desc: "Transporte de materiais e entulho",
    img: basculanteImg,
  },
];

const pequenos = [
  { nome: "Betoneiras", desc: "Para preparo de concreto em obra", img: betoneiraImg },
  { nome: "Rompedores", desc: "11 kg, 16 kg e 30 kg", img: rompedorImg },
  { nome: "Serra Clipper", desc: "Corte de pisos e materiais", img: serraImg },
  { nome: "Andaimes", desc: "Estrutura modular sob medida", img: andaimeImg },
  { nome: "Escoramentos", desc: "Lajes e estruturas", img: escoramentoImg },
  { nome: "Outros equipamentos", desc: "Consulte disponibilidade", img: outrosImg },
];

const diferenciais = [
  {
    titulo: "Equipamentos sempre revisados",
    desc: "Plano de manutenção preventiva em todos os equipamentos da frota.",
  },
  {
    titulo: "Operadores certificados",
    desc: "Equipe treinada com certificados e cursos em dia.",
  },
  {
    titulo: "Atendimento ágil",
    desc: "Entregamos rapidez para obras com urgência.",
  },
  {
    titulo: "Flexibilidade de prazo",
    desc: "Locação diária, semanal ou mensal conforme sua obra.",
  },
  {
    titulo: "Cobertura regional",
    desc: "Sorocaba, Votorantim, São Roque, Mairinque, Piedade e mais.",
  },
  {
    titulo: "Orçamento em 24h",
    desc: "Solicite pelo WhatsApp ou telefone a qualquer hora.",
  },
];

const faqs = [
  {
    q: "Vocês alugam equipamentos para pequenas obras?",
    a: "Sim. Atendemos desde pequenas reformas até obras de grande porte, com locação diária, semanal ou mensal.",
  },
  {
    q: "É possível solicitar orçamento online?",
    a: "Sim. Você pode solicitar orçamento pelo WhatsApp ou telefone a qualquer hora. O atendimento operacional ocorre no local da obra.",
  },
  {
    q: "Os equipamentos têm manutenção preventiva?",
    a: "Todos os nossos equipamentos seguem um plano de manutenção preventiva para garantir desempenho e segurança em obra.",
  },
  {
    q: "Vocês trabalham com locação diária?",
    a: "Sim, oferecemos locação diária, semanal e mensal — com a flexibilidade que sua obra precisa.",
  },
  {
    q: "Vocês atendem fora de Sorocaba?",
    a: "Sim. Atendemos Sorocaba, Votorantim, Alumínio, Mairinque, São Roque, Araçariguama, Salto de Pirapora, Araçoiaba da Serra e Piedade.",
  },
  {
    q: "Qual o prazo de entrega dos equipamentos?",
    a: "Trabalhamos com atendimento ágil. O prazo depende da disponibilidade e da localização da obra — confirmamos no momento do orçamento.",
  },
  {
    q: "Os operadores são certificados?",
    a: "Sim. Toda a equipe operacional possui certificados e cursos em dia, conforme as normas do setor.",
  },
  {
    q: "E se o equipamento apresentar problema durante a locação?",
    a: "Nossa equipe oferece suporte técnico durante todo o período de locação. Em caso de falha, providenciamos reposição ou manutenção com agilidade para não parar sua obra.",
  },
  {
    q: "É necessário operador para usar os equipamentos grandes?",
    a: "Para equipamentos como retroescavadeira e caminhão munck, disponibilizamos operadores certificados e treinados. Consulte disponibilidade no momento do orçamento.",
  },
  {
    q: "Vocês emitem nota fiscal?",
    a: "Sim. Somos empresa regularmente constituída, CNPJ 10.633.547/0001-88, e emitimos nota fiscal para todos os serviços.",
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Header />
      <Hero />
      <ProvaSocial />
      <TrustBar />
      <Equipamentos />
      <Diferenciais />
      <Cidades />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingWhats />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-black border-b border-black/40">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Nader Engenharia"
            className="h-10 w-auto invert"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-white text-lg sm:text-xl tracking-wide">
              NADER <span className="text-brand">ENGENHARIA</span>
            </span>
            <span className="font-display text-[8px] sm:text-[9px] tracking-[0.25em] text-white/80 uppercase mt-0.5">
              Locação de Equipamentos
            </span>
          </span>
        </a>
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={TEL_URL}
            className="text-white font-display tracking-wide hover:text-brand transition"
          >
            {PHONE_DISPLAY}
          </a>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener"
            className="bg-brand text-black font-display uppercase tracking-wide px-4 py-2 hover:brightness-110 transition"
          >
            Orçamento
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative bg-black text-white">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Retroescavadeira amarela operando em obra de construção civil em Sorocaba"
          className="h-full w-full object-cover opacity-80"
        />
        {/* Vertical wash to seat the hero into the page */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/90" />
        {/* Left-side darken behind the text for contrast & legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28 lg:py-36">
        <div className="max-w-3xl">
          <span className="inline-block bg-brand text-black px-3 py-1 font-display text-sm tracking-wide mb-5">
            SOROCABA E REGIÃO
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] uppercase">
            Locação de Equipamentos para{" "}
            <span className="text-brand">Construção Civil</span> em Sorocaba
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-2xl">
            Retroescavadeira, Caminhão Munck, Basculante e muito mais.
            Operadores certificados. Atendimento ágil. Orçamento em 24h.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wider text-lg px-7 py-4 hover:brightness-110 transition shadow-[0_0_0_4px_rgba(245,168,0,0.15)]"
            >
              <WhatsIcon className="h-5 w-5" />
              Solicitar Orçamento Agora
            </a>
            <a
              href={TEL_URL}
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-display uppercase tracking-wider px-6 py-4 hover:bg-white hover:text-black transition"
            >
              <PhoneIcon className="h-5 w-5" />
              Ligar Agora
            </a>
          </div>
          <p className="mt-4 text-xs text-white/70">
            Braço operacional da Nader Engenharia · Equipamentos revisados · Operadores certificados
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
            <Badge>Equipamentos revisados</Badge>
            <Badge>Operadores certificados</Badge>
            <Badge>Atendimento 24h</Badge>
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="h-2 w-2 bg-brand" />
      <span className="font-medium">{children}</span>
    </span>
  );
}

function TrustBar() {
  const items = [
    "Equipamentos com manutenção preventiva",
    "Operadores com certificados e cursos em dia",
    "Locação diária, semanal e mensal",
    "Atendimento em Sorocaba e região",
  ];
  return (
    <section className="bg-[#1c1c1c] text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((t) => (
          <div key={t} className="flex items-start gap-3">
            <CheckIcon className="h-5 w-5 text-brand shrink-0 mt-0.5" />
            <span className="text-sm sm:text-base">{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Equipamentos() {
  return (
    <section id="equipamentos" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Frota completa"
          title="O que você pode alugar"
          desc="Equipamentos pesados e ferramentas para obras de todos os portes."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {["Diária", "Semanal", "Mensal"].map((p) => (
            <span
              key={p}
              className="inline-flex items-center gap-2 bg-brand text-black font-display uppercase tracking-wider text-sm px-4 py-2"
            >
              <CheckIcon className="h-4 w-4" />
              Locação {p}
            </span>
          ))}
        </div>

        <h3 className="font-display text-2xl mt-12 mb-6 border-l-4 border-brand pl-3">
          Equipamentos Grandes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {grandes.map((e) => (
            <article
              key={e.nome}
              className="group bg-black text-white border border-black overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#1c1c1c]">
                <img
                  src={e.img}
                  alt={e.nome}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h4 className="font-display text-xl">{e.nome}</h4>
                <p className="mt-1 text-sm text-white/75 flex-1">{e.desc}</p>
                <a
                  href={waLink(e.nome)}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wide text-sm px-4 py-2.5 hover:brightness-110 transition"
                >
                  Solicitar
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <h3 className="font-display text-2xl mt-14 mb-6 border-l-4 border-brand pl-3">
          Equipamentos Pequenos
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pequenos.map((e) => (
            <article
              key={e.nome}
              className="group border border-black/10 bg-white overflow-hidden flex flex-col hover:border-brand transition"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#f2f2f2]">
                <img
                  src={e.img}
                  alt={e.nome}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h4 className="font-display text-lg">{e.nome}</h4>
                <p className="text-sm text-ink-soft/85 flex-1">{e.desc}</p>
                <a
                  href={waLink(e.nome)}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center justify-center gap-2 bg-black text-white hover:bg-brand hover:text-black font-display uppercase text-xs tracking-wide px-3 py-2.5 transition"
                >
                  Solicitar
                  <ArrowIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Diferenciais() {
  return (
    <section className="py-20 bg-[#0a0a0a] text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${equipImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Por que escolher"
          title="Por que a Nader Engenharia?"
          desc="Solidez, experiência e agilidade que sua obra precisa."
          dark
        />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {diferenciais.map((d, i) => (
            <div
              key={d.titulo}
              className="border border-white/15 bg-black/60 backdrop-blur-sm p-6 hover:border-brand transition"
            >
              <div className="h-10 w-10 bg-brand text-black font-display flex items-center justify-center text-lg mb-4">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-xl">{d.titulo}</h3>
              <p className="mt-2 text-white/75 text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cidades() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Cobertura"
          title="Atendemos toda a região de Sorocaba"
          desc="Entrega e suporte em todas as cidades abaixo."
        />
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {cidades.map((c) => (
            <div
              key={c}
              className="group flex items-center gap-3 border-2 border-black/10 bg-white px-4 py-4 hover:border-brand hover:bg-black hover:text-white transition"
            >
              <span className="shrink-0 h-9 w-9 bg-brand text-black flex items-center justify-center group-hover:bg-white transition">
                <PinIcon className="h-5 w-5" />
              </span>
              <span className="font-display uppercase tracking-wide text-sm">{c}</span>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-ink-soft/85">
          Não encontrou sua cidade?{" "}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener"
            className="font-display uppercase tracking-wide border-b-2 border-brand text-ink hover:text-brand transition"
          >
            Entre em contato — atendemos toda a região.
          </a>
        </p>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 bg-[#f5f5f5]">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHead
          eyebrow="Dúvidas"
          title="Perguntas Frequentes"
        />
        <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-lg uppercase tracking-wide">
                    {f.q}
                  </span>
                  <span
                    className={`h-8 w-8 shrink-0 flex items-center justify-center bg-brand text-black font-bold transition ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-5 text-ink-soft/80 leading-relaxed">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-black text-white py-20 relative">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="font-display text-3xl sm:text-5xl uppercase leading-tight">
          Precisa de equipamento para sua obra?{" "}
          <span className="text-brand">Fale agora.</span>
        </h2>
        <p className="mt-4 text-lg text-white/80">
          Orçamento rápido. Sem complicação. Atendemos Sorocaba e região.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wider text-lg px-7 py-4 hover:brightness-110 transition"
          >
            <WhatsIcon className="h-5 w-5" />
            Chamar no WhatsApp
          </a>
          <a
            href={TEL_URL}
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-display uppercase tracking-wider px-7 py-4 hover:bg-white hover:text-black transition"
          >
            <PhoneIcon className="h-5 w-5" />
            Ligar Agora
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white/80 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="Nader Engenharia" className="h-10 w-auto invert" />
            <span className="font-display text-white text-lg">
              NADER <span className="text-brand">ENGENHARIA</span>
            </span>
          </div>
          <p className="mt-4 text-sm">
            Locação de equipamentos para construção civil em Sorocaba e região.
          </p>
          <p className="mt-3 text-xs text-white/80">
            CNPJ: 10.633.547/0001-88
          </p>
        </div>
        <div>
          <h3 className="font-display text-white text-base mb-3">Cidades atendidas</h3>
          <p className="text-sm leading-relaxed">{cidades.join(" · ")}</p>
        </div>
        <div>
          <h3 className="font-display text-white text-base mb-3">Contato</h3>
          <div className="flex flex-col gap-2 text-sm">
            <a href={WA_URL} target="_blank" rel="noopener" className="hover:text-brand inline-flex items-center gap-2">
              <WhatsIcon className="h-4 w-4" /> WhatsApp {PHONE_DISPLAY}
            </a>
            <a href={TEL_URL} className="hover:text-brand inline-flex items-center gap-2">
              <PhoneIcon className="h-4 w-4" /> Telefone {PHONE_DISPLAY}
            </a>
            <span className="inline-flex items-center gap-2">
              <PinIcon className="h-4 w-4 text-brand" /> Sorocaba — SP
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Nader Engenharia — Todos os direitos reservados.
      </div>
    </footer>
  );
}

function FloatingWhats() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      className="fixed bottom-5 right-5 z-50 bg-[#25D366] text-white min-h-[56px] min-w-[56px] h-14 w-14 sm:h-16 sm:w-16 rounded-full shadow-[0_10px_30px_-5px_rgba(0,0,0,0.5)] ring-2 ring-white/30 flex items-center justify-center hover:scale-110 active:scale-95 transition"
    >
      <WhatsIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}

function ProvaSocial() {
  const items = [
    "Braço operacional da Nader Engenharia",
    "Operadores Certificados",
    "Equipamentos com Laudo de Manutenção",
  ];
  return (
    <section className="bg-brand text-black">
      <div className="mx-auto max-w-7xl px-4 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {items.map((t) => (
          <div key={t} className="flex items-center justify-center sm:justify-start gap-3 text-center sm:text-left">
            <span className="shrink-0 h-8 w-8 bg-black text-brand flex items-center justify-center">
              <CheckIcon className="h-4 w-4" />
            </span>
            <span className="font-display uppercase tracking-wide text-sm sm:text-base leading-tight">
              {t}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  desc,
  dark,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <span
          className={`inline-block font-display text-xs tracking-[0.2em] uppercase ${
            dark ? "text-brand" : "text-brand"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-2 font-display text-3xl sm:text-4xl uppercase ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {desc && (
        <p className={`mt-3 ${dark ? "text-white/75" : "text-ink-soft/85"}`}>
          {desc}
        </p>
      )}
    </div>
  );
}

/* ---------- icons ---------- */
function WhatsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.554-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  );
}
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={className} aria-hidden>
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}
function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}
function PinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}
