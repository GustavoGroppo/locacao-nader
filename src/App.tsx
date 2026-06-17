import { useState, useEffect } from "react";
import logo from "@/assets/logo.webp";
import heroImg from "@/assets/retroescavadeira-aluguel-construcao.webp";
import retroImg from "@/assets/retroescavadeira-para-locar.webp";
import munckImg from "@/assets/caminhao-munck.webp";
import picaoDemImg from "@/assets/retroescavadeira-com-picao.webp";
import basculanteImg from "@/assets/caminhao-basculante-locacao-sorocaba.webp";
import equipImg from "@/assets/equipamentos.webp";
import betoneiraImg from "@/assets/betoneira-aluguel.webp";
import rompedorImg from "@/assets/rompedores-para-alugar.webp";
import serraImg from "@/assets/serra-clipper-aluguel.webp";
import andaimeImg from "@/assets/andaime-para-locacao.webp";
import escoramentoImg from "@/assets/escoramentos-para-locar.webp";
import outrosImg from "@/assets/geral-locacao.webp";

// TODO: substituir pelo telefone real da Nader Engenharia
const PHONE = "5515999999999";
const PHONE_DISPLAY = "(15) 99999-9999";
const WA_MSG = encodeURIComponent(
  "Olá! Acessei o site da Nader Engenharia e gostaria de tirar algumas dúvidas sobre a locação de equipamentos para construção civil.",
);
const WA_URL = `https://wa.me/${PHONE}?text=${WA_MSG}`;
const TEL_URL = `tel:+${PHONE}`;

function waLink(equip?: string) {
  const msg = equip
    ? `Olá! Acessei o site da Nader Engenharia e gostaria de solicitar um orçamento para a locação de: *${equip}*. Vocês teriam disponibilidade para a minha região?`
    : "Olá! Acessei o site da Nader Engenharia e gostaria de tirar algumas dúvidas sobre a locação de equipamentos para construção civil.";
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
}

const cidades = [
  "Sorocaba",
  "Votorantim",
  "Itu",
  "Boituva",
  "Pilar do Sul",
  "Capela do Alto",
  "Araçoiaba da Serra",
  "Porto Feliz",
  "Alumínio",
  "São Roque",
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
    titulo: "Operadores com certificação NR-12",
    desc: "Toda a equipe operacional possui certificações e cursos NR-12 em dia, garantindo total segurança e conformidade legal.",
  },
  {
    titulo: "Equipamentos revisados e segurados",
    desc: "Frota moderna segurada e com plano rigoroso de manutenção preventiva para evitar imprevistos e atrasos na sua obra.",
  },
  {
    titulo: "Atendimento em Sorocaba e região",
    desc: "Suporte logístico rápido e eficiente cobrindo Sorocaba, Votorantim, Itu, Boituva, Porto Feliz e cidades próximas.",
  },
  {
    titulo: "Orçamento sem compromisso em 24h",
    desc: "Solicite cotações completas sem custo por telefone ou WhatsApp e receba os valores em até 24 horas.",
  },
  {
    titulo: "Pontualidade garantida",
    desc: "Comprometimento absoluto com cronogramas: equipamentos entregues e retirados estritamente nos prazos combinados.",
  },
  {
    titulo: "Suporte direto via WhatsApp",
    desc: "Canal operacional direto no WhatsApp para tirar dúvidas, solicitar manutenções de urgência ou novos equipamentos.",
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

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink font-sans antialiased pb-20 sm:pb-0">
      <Header />
      <Hero />
      <TrustBar />
      <Equipamentos />
      <FormOrcamento />
      <ComoFunciona />
      <Diferenciais />
      <Depoimentos />
      <Cidades />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingWhats />
      <MobileBottomBar />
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
            width={60}
            height={40}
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
        <div className="hidden sm:flex items-center gap-5">
          <div className="hidden md:flex items-center gap-2 text-white/90 font-display tracking-wide hover:text-brand transition cursor-default">
            <PhoneIcon className="h-4 w-4 text-brand" />
            <span className="text-sm font-semibold tracking-wider">// TELEFONE</span>
          </div>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand text-black font-display uppercase tracking-wide px-4 py-2 hover:brightness-110 transition text-sm font-bold"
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
          width={1200}
          height={760}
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
          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full sm:w-auto">
            <div className="flex flex-col items-stretch sm:items-start w-full sm:w-auto">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wider text-base sm:text-lg px-6 py-4 hover:brightness-110 transition shadow-[0_0_0_4px_rgba(245,168,0,0.15)] w-full sm:w-auto text-center"
              >
                <WhatsIcon className="h-5 w-5 shrink-0" />
                Solicitar orçamento agora
              </a>
              <p className="mt-2.5 text-xs text-white/60 font-sans tracking-wide text-center sm:text-left sm:pl-1">
                Resposta em até 24 horas • Sem compromisso
              </p>
            </div>
            <a
              href={TEL_URL}
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-display uppercase tracking-wider px-6 py-4 hover:bg-white hover:text-black transition h-[56px] sm:h-[60px] w-full sm:w-auto text-center"
            >
              <PhoneIcon className="h-5 w-5 shrink-0" />
              Ligar Agora
            </a>
          </div>
          <p className="mt-5 text-xs text-white/70">
            Braço operacional da Nader Engenharia · Equipamentos revisados · Operadores certificados
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
            <Badge>Equipamentos revisados</Badge>
            <Badge>Operadores certificados</Badge>
            <Badge>Atendimento 24h</Badge>
          </div>
          
          {/* Métricas de Credibilidade */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-3 gap-2 sm:gap-6">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-display font-black text-brand">10+ Anos</span>
              <span className="text-[10px] sm:text-xs text-white/70 uppercase font-display tracking-wider mt-1">De experiência</span>
            </div>
            <div className="border-l border-white/15 pl-3 sm:pl-6 flex flex-col">
              <span className="text-2xl sm:text-3xl font-display font-black text-brand">Própria</span>
              <span className="text-[10px] sm:text-xs text-white/70 uppercase font-display tracking-wider mt-1">Frota completa</span>
            </div>
            <div className="border-l border-white/15 pl-3 sm:pl-6 flex flex-col">
              <span className="text-2xl sm:text-3xl font-display font-black text-brand">+10</span>
              <span className="text-[10px] sm:text-xs text-white/70 uppercase font-display tracking-wider mt-1">Cidades atendidas</span>
            </div>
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

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="w-full h-full bg-[#121212] flex flex-col items-center justify-center text-center p-6 min-h-[220px] border border-white/5 select-none aspect-[4/3]">
      <span className="text-brand text-xs uppercase tracking-[0.2em] font-display font-medium mb-1.5 opacity-80">Nader Engenharia</span>
      <span className="text-white text-base font-display uppercase tracking-wide font-bold max-w-[200px]">{label}</span>
      <span className="text-white/40 text-[10px] uppercase tracking-widest mt-4 py-1 px-2.5 bg-white/5 rounded-full border border-white/5">Foto em breve</span>
    </div>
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

        <h3 className="font-display text-2xl mt-12 mb-6 border-l-4 border-brand pl-3 text-ink">
          Equipamentos Grandes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {grandes.map((e) => (
            <article
              key={e.nome}
              className="group bg-black text-white border border-black overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#1c1c1c] flex items-center justify-center">
                {e.img ? (
                  <img
                    src={e.img}
                    alt={e.nome}
                    loading="lazy"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <ImagePlaceholder label={e.nome} />
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h4 className="font-display text-xl text-white">{e.nome}</h4>
                <span className="inline-block bg-brand/10 text-brand border border-brand/20 text-[10px] px-2 py-0.5 rounded-full mt-1.5 font-sans font-semibold w-fit uppercase tracking-wider">
                  Consulte o valor
                </span>
                <p className="mt-2.5 text-sm text-white/75 flex-1">{e.desc}</p>
                <a
                  href={waLink(e.nome)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wide text-sm px-4 py-2.5 hover:brightness-110 transition w-full"
                >
                  Solicitar
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <h3 className="font-display text-2xl mt-14 mb-6 border-l-4 border-brand pl-3 text-ink">
          Equipamentos Pequenos
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pequenos.map((e) => {
            const isEscoramento = e.nome === "Escoramentos";
            return (
              <article
                key={e.nome}
                className="group bg-white text-ink border border-neutral-200/80 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`aspect-[4/3] overflow-hidden bg-white flex items-center justify-center border-b border-neutral-100 ${isEscoramento ? "p-0" : "p-4"}`}>
                  {e.img ? (
                    <img
                      src={e.img}
                      alt={e.nome}
                      loading="lazy"
                      width={400}
                      height={300}
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                        isEscoramento ? "object-cover" : "object-contain"
                      }`}
                    />
                  ) : (
                    <ImagePlaceholder label={e.nome} />
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="font-display text-xl text-ink font-bold">{e.nome}</h4>
                  <span className="inline-block bg-brand/10 text-brand border border-brand/20 text-[10px] px-2 py-0.5 rounded-full mt-1.5 font-sans font-semibold w-fit uppercase tracking-wider">
                    Consulte o valor
                  </span>
                  <p className="mt-2.5 text-sm text-ink-soft/85 flex-1">{e.desc}</p>
                  <a
                    href={waLink(e.nome)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wide text-sm px-4 py-2.5 hover:brightness-110 transition w-full"
                  >
                    Solicitar
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ComoFunciona() {
  const passos = [
    {
      num: "01",
      titulo: "Entre em contato",
      desc: "Nos diga qual equipamento precisa e a data da obra.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-10 h-10 text-brand">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      )
    },
    {
      num: "02",
      titulo: "Receba o orçamento",
      desc: "Retornamos em até 24 horas com valores e disponibilidade.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-10 h-10 text-brand">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    },
    {
      num: "03",
      titulo: "Equipamento na obra",
      desc: "Entregamos com operador certificado, no prazo combinado.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-10 h-10 text-brand">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      )
    }
  ];

  return (
    <section id="como-funciona" className="py-20 lg:py-24 bg-[#f9f9f9] border-y border-black/5">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Processo Simples"
          title="Como Funciona"
          desc="Locação sem burocracia do contato inicial até a entrega final na sua obra."
        />
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          {passos.map((p) => (
            <div key={p.num} className="relative flex flex-col items-center md:items-start text-center md:text-left bg-white p-8 rounded-xl border border-black/5 shadow-sm hover:shadow-md transition">
              {/* Número Indicador */}
              <span className="absolute top-4 right-6 font-display text-4xl font-extrabold text-black/5">{p.num}</span>
              
              {/* Ícone */}
              <div className="mb-6 p-4 bg-black rounded-lg inline-block">
                {p.icon}
              </div>
              
              {/* Conteúdo */}
              <h3 className="font-display text-2xl uppercase mb-3 text-ink">{p.titulo}</h3>
              <p className="text-ink-soft/85 text-sm sm:text-base leading-relaxed">{p.desc}</p>
            </div>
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
              <h3 className="font-display text-xl text-white">{d.titulo}</h3>
              <p className="mt-2 text-white/75 text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const depoimentos = [
  {
    nome: "Carlos Silva",
    cidade: "Sorocaba - SP",
    texto: "Alugamos a retroescavadeira para terraplanagem da nossa obra e fomos muito bem atendidos. O operador era experiente e o cronograma foi seguido à risca.",
  },
  {
    nome: "Mariana Costa",
    cidade: "Votorantim - SP",
    texto: "Excelente atendimento! O caminhão munck chegou no horário combinado e a equipe técnica foi muito atenciosa. Recomendo para qualquer obra na região.",
  },
  {
    nome: "Ricardo Santos",
    cidade: "Itu - SP",
    texto: "Locação de betoneiras e andaimes rápida e sem burocracia. Os equipamentos estavam novos e em ótimo estado de conservação. Com certeza faremos novos negócios.",
  },
];

function Depoimentos() {
  return (
    <section id="depoimentos" className="py-20 bg-[#f9f9f9] border-y border-black/5">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          eyebrow="Depoimentos"
          title="O que dizem nossos clientes"
          desc="Veja a opinião de quem já alugou equipamentos conosco para suas obras."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {depoimentos.map((d, i) => {
            const inicial = d.nome.charAt(0);
            return (
              <div
                key={i}
                className="bg-white p-8 rounded-xl border border-black/5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  {/* Estrelas */}
                  <div className="flex gap-1 text-[#f5a800] mb-4">
                    {[...Array(5)].map((_, index) => (
                      <svg
                        key={index}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.338 21.24c-1.001.608-2.237-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ))}
                  </div>
                  {/* Texto */}
                  <p className="text-ink-soft/85 text-sm sm:text-base italic leading-relaxed mb-6">
                    "{d.texto}"
                  </p>
                </div>
                {/* Info Cliente */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-brand text-black font-display font-bold text-lg flex items-center justify-center shrink-0">
                    {inicial}
                  </div>
                  <div>
                    <h4 className="font-display text-base text-ink font-bold leading-none">{d.nome}</h4>
                    <span className="text-xs text-ink-soft/60 mt-1 block">{d.cidade}</span>
                  </div>
                </div>
              </div>
            );
          })}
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
            rel="noopener noreferrer"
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
  const [open, setOpen] = useState<number | null>(null);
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
                  className="w-full flex items-center justify-between gap-4 py-5 text-left text-ink"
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
        <h2 className="font-display text-3xl sm:text-5xl uppercase leading-tight text-white">
          Precisa de equipamento para sua obra?{" "}
          <span className="text-brand">Fale agora.</span>
        </h2>
        <p className="mt-4 text-lg text-white/80">
          Orçamento rápido. Sem complicação. Atendemos Sorocaba e região.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center w-full max-w-md mx-auto sm:max-w-none">
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-brand text-black font-display uppercase tracking-wider text-base sm:text-lg px-7 py-4 hover:brightness-110 transition w-full sm:w-auto text-center"
          >
            <WhatsIcon className="h-5 w-5 shrink-0" />
            Chamar no WhatsApp
          </a>
          <a
            href={TEL_URL}
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-display uppercase tracking-wider px-7 py-4 hover:bg-white hover:text-black transition w-full sm:w-auto h-[56px] sm:h-[60px] text-center"
          >
            <PhoneIcon className="h-5 w-5 shrink-0" />
            Ligar Agora
          </a>
        </div>
      </div>
    </section>
  );
}

function FormOrcamento() {
  const [nome, setNome] = useState("");
  const [whats, setWhats] = useState("");
  const [cidade, setCidade] = useState("");
  const [equipamento, setEquipamento] = useState("Caminhão Munck");
  const [periodo, setPeriodo] = useState("Diária");
  const [mensagem, setMensagem] = useState("");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 0) {
      value = `(${value}`;
    }
    setWhats(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !whats || !cidade) {
      alert("Por favor, preencha todos os campos obrigatórios (*).");
      return;
    }
    
    const obs = mensagem.trim() ? mensagem : "Nenhuma";
    const formattedMsg = `Olá! Gostaria de um orçamento. Nome: ${nome} | Cidade: ${cidade} | Equipamento: ${equipamento} | Período: ${periodo} | Obs: ${obs}`;
    const waUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(formattedMsg)}`;
    
    window.open(waUrl, "_blank");
  };

  return (
    <section id="solicite-seu-orcamento" className="py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-3xl px-4">
        <div className="bg-[#0a0a0a] text-white p-8 sm:p-12 rounded-2xl shadow-xl relative overflow-hidden border border-white/5">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand/10 rounded-full blur-3xl" />
          
          <div className="relative text-center mb-10">
            <span className="text-brand text-xs uppercase tracking-[0.2em] font-display font-semibold">Orçamento Rápido</span>
            <h2 className="text-3xl sm:text-4xl font-display uppercase mt-2">Solicite seu Orçamento</h2>
            <p className="text-white/60 text-sm mt-2 font-sans">Preencha os dados abaixo e envie a solicitação diretamente no nosso WhatsApp.</p>
          </div>

          <form onSubmit={handleSubmit} className="relative space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-wider text-white/70 mb-2 font-semibold">Nome Completo *</label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full bg-[#121212] border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:outline-none focus:border-brand transition font-sans"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-wider text-white/70 mb-2 font-semibold">Telefone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="(15) 99999-9999"
                  value={whats}
                  onChange={handlePhoneChange}
                  className="w-full bg-[#121212] border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:outline-none focus:border-brand transition font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-wider text-white/70 mb-2 font-semibold">Cidade *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Sorocaba - SP"
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                  className="w-full bg-[#121212] border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:outline-none focus:border-brand transition font-sans"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-wider text-white/70 mb-2 font-semibold">Equipamento desejado</label>
                <div className="relative">
                  <select
                    value={equipamento}
                    onChange={(e) => setEquipamento(e.target.value)}
                    className="w-full bg-[#121212] border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:outline-none focus:border-brand transition font-sans appearance-none cursor-pointer"
                  >
                    <option value="Caminhão Munck">Caminhão Munck</option>
                    <option value="Retroescavadeira">Retroescavadeira</option>
                    <option value="Retroescavadeira com Picão">Retroescavadeira com Picão</option>
                    <option value="Caminhão Basculante">Caminhão Basculante</option>
                    <option value="Betoneiras">Betoneiras</option>
                    <option value="Rompedores">Rompedores</option>
                    <option value="Serra Clipper">Serra Clipper</option>
                    <option value="Andaimes">Andaimes</option>
                    <option value="Escoramentos">Escoramentos</option>
                    <option value="Outro">Outro Equipamento</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-white/40">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-wider text-white/70 mb-2 font-semibold">Período estimado</label>
                <div className="relative">
                  <select
                    value={periodo}
                    onChange={(e) => setPeriodo(e.target.value)}
                    className="w-full bg-[#121212] border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:outline-none focus:border-brand transition font-sans appearance-none cursor-pointer"
                  >
                    <option value="Diária">Diária</option>
                    <option value="Semanal">Semanal</option>
                    <option value="Mensal">Mensal</option>
                    <option value="A definir">A definir</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-white/40">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-xs uppercase tracking-wider text-white/70 mb-2 font-semibold">Mensagem / Observação (Opcional)</label>
                <textarea
                  placeholder="Detalhes sobre a obra, local da entrega ou dúvidas"
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  rows={1}
                  className="w-full bg-[#121212] border border-white/10 rounded-lg py-3 px-4 text-white text-sm focus:outline-none focus:border-brand transition font-sans resize-none h-[48px]"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-brand text-black font-display font-bold uppercase tracking-wider text-base py-4 px-6 rounded-lg hover:brightness-110 active:scale-[0.99] transition shadow-[0_4px_14px_rgba(245,168,0,0.2)] cursor-pointer"
              >
                Solicitar orçamento via WhatsApp
              </button>
            </div>
          </form>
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
            <img
              src={logo}
              alt="Nader Engenharia"
              width={60}
              height={40}
              className="h-10 w-auto invert"
            />
            <span className="font-display text-white text-lg">
              NADER <span className="text-brand">ENGENHARIA</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-white/80">
            Locação de equipamentos para construção civil em Sorocaba e região.
          </p>
          <p className="mt-3 text-xs text-white/60">
            CNPJ: 10.633.547/0001-88
          </p>
          
          {/* Selos de Confiança */}
          <div className="mt-6 flex flex-col gap-2 border-t border-white/5 pt-4">
            <span className="inline-flex items-center gap-2 text-xs text-white/70">
              <span className="h-1.5 w-1.5 bg-brand rounded-full shrink-0" />
              Empresa com CNPJ ativo
            </span>
            <span className="inline-flex items-center gap-2 text-xs text-white/70">
              <span className="h-1.5 w-1.5 bg-brand rounded-full shrink-0" />
              Emitimos Nota Fiscal
            </span>
            <span className="inline-flex items-center gap-2 text-xs text-white/70">
              <span className="h-1.5 w-1.5 bg-brand rounded-full shrink-0" />
              Operadores com certificação NR-12
            </span>
          </div>
        </div>
        <div>
          <h3 className="font-display text-white text-base mb-3">Cidades atendidas</h3>
          <p className="text-sm leading-relaxed text-white/80">{cidades.join(" · ")}</p>
        </div>
        <div>
          <h3 className="font-display text-white text-base mb-3">Contato</h3>
          <div className="flex flex-col gap-2.5 text-sm text-white/80">
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand inline-flex items-center gap-2">
              <WhatsIcon className="h-4 w-4" /> WhatsApp // WHATSAPP
            </a>
            <div className="inline-flex items-center gap-2 text-white/80">
              <PhoneIcon className="h-4 w-4 text-brand" /> Telefone // TELEFONE
            </div>
            <div className="inline-flex items-center gap-2 text-white/80">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4 text-brand">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>E-mail // EMAIL</span>
            </div>
            <span className="inline-flex items-center gap-2">
              <PinIcon className="h-4 w-4 text-brand" /> Sorocaba — SP
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/70">
        © 2026 Nader Engenharia — Todos os direitos reservados.
      </div>
    </footer>
  );
}

function FloatingWhats() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // NUMERO_WHATSAPP: Substitua pelo número do WhatsApp no formato DDI + DDD + número (ex: "5515999999999")
  const NUMERO_WHATSAPP = ""; 
  
  const mensagem = "Olá! Acessei o site da Nader Engenharia e gostaria de tirar algumas dúvidas.";
  const waUrl = NUMERO_WHATSAPP 
    ? `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`
    : `https://wa.me/5515999999999?text=${encodeURIComponent(mensagem)}`; // Placeholder temporário

  if (!isVisible) return null;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 hidden sm:flex items-center gap-3 group cursor-pointer select-none transition-all duration-300 active:scale-95"
    >
      {/* Tooltip elegante à esquerda (visível em desktop no hover) */}
      <div className="hidden md:flex items-center bg-white text-neutral-800 font-bold text-sm px-4 py-2.5 rounded-2xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.15)] border border-zinc-100 opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none relative">
        <span>Falar com Atendente</span>
        <div className="absolute top-1/2 right-[-5px] -translate-y-1/2 w-2.5 h-2.5 bg-white border-t border-r border-zinc-100 rotate-45"></div>
      </div>

      {/* Botão FAB Redondo Pulsante */}
      <div className="relative flex items-center justify-center w-16 h-16 rounded-full text-white shadow-[0_12px_30px_-5px_rgba(37,211,102,0.5)] hover:shadow-[0_16px_40px_-2px_rgba(37,211,102,0.7)] transition-all duration-300 group-hover:scale-110 bg-[#25D366] bg-gradient-to-br from-[#2bf074] via-[#25d366] to-[#128c7e]">
        <WhatsIcon className="w-8 h-8 fill-current drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]" />
        
        {/* Indicador Online pulsante */}
        <div className="absolute top-1 right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-white border-4 border-[#25D366] shadow-sm"></span>
        </div>
      </div>

      {/* Legenda mobile */}
      <span className="md:hidden absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-[#25D366] text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-md whitespace-nowrap border border-[#128C7E]/20 scale-105">
        WhatsApp
      </span>
    </a>
  );
}

function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0af2] backdrop-blur-md border-t border-white/10 p-3 flex gap-3 sm:hidden shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
      <a
        href={TEL_URL}
        className="flex-1 flex items-center justify-center gap-2 bg-[#1c1c1c] text-white border border-white/15 font-display uppercase tracking-wider text-xs py-3.5 font-bold rounded-lg active:scale-95 transition-transform"
      >
        <PhoneIcon className="h-4.5 w-4.5 text-brand shrink-0" />
        Ligar Agora
      </a>
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-black font-display uppercase tracking-wider text-xs py-3.5 font-bold rounded-lg active:scale-95 transition-transform"
      >
        <WhatsIcon className="h-4.5 w-4.5 shrink-0" />
        WhatsApp
      </a>
    </div>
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
          className="inline-block font-display text-xs tracking-[0.2em] uppercase text-brand"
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
