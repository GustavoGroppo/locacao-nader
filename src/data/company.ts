import type { ImageMetadata } from "astro";

import munckImg from "@/assets/caminhao-munck-locacao-sorocaba-frota-real.webp";
import retroImg from "@/assets/retroescavadeira-locacao-sorocaba-frota-real.webp";
import picaoImg from "@/assets/picao.webp";
import basculanteImg from "@/assets/caminhao-basculante-locacao-sorocaba-frota-real.webp";

import betoneiraImg from "@/assets/betoneira-aluguel.webp";
import rompedorImg from "@/assets/rompedores-para-alugar.webp";
import serraImg from "@/assets/serra-clipper-aluguel.webp";
import andaimeImg from "@/assets/andaime.webp";
import escoramentoImg from "@/assets/escoramentos-para-locar.webp";
import outrosImg from "@/assets/geral-locacao.webp";

export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL || "https://www.naderengenharia.com.br")
  .trim()
  .replace(/\/+$/, "");

export const COMPANY = {
  razaoSocial: "Nader Engenharia e Construção Ltda",
  nomeFantasia: "Nader Engenharia",
  cnpj: "10.633.547/0001-88",
  fundacao: "05/02/2009",
  anoFundacao: 2009,
  endereco: "Rua Goiás, 67 — Vila Pedágio — Alumínio/SP — CEP 18125-000",
  logradouro: "Rua Goiás, 67 - Vila Pedágio",
  cidadeSede: "Alumínio",
  estado: "SP",
  cep: "18125-000",
  whatsapp: "5515997559787",
  whatsappDisplay: "(15) 99755-9787",
  phone: "5515997559787",
  phoneDisplay: "(15) 99755-9787",
  telHref: "tel:+5515997559787",
  horario: "Seg a Sex 7h às 18h | Sáb 7h às 12h",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Rua+Goi%C3%A1s,+67,+Vila+Ped%C3%A1gio,+Alum%C3%ADnio,+SP,+18125-000&t=&z=15&ie=UTF8&iwloc=&output=embed",
};

export const CIDADES_ATENDIDAS = [
  "Alumínio",
  "Sorocaba",
  "Votorantim",
  "São Roque",
  "Itu",
  "Mairinque",
  "Boituva",
  "Porto Feliz",
  "Araçoiaba da Serra",
  "Salto de Pirapora",
] as const;

export {
  buildDirectWhatsAppUrl,
  buildEquipmentWhatsAppUrl,
  buildWhatsAppUrl,
  formatPhoneBR,
} from "@/lib/contact";

export interface EquipmentSpec {
  label: string;
  value: string;
}

export interface MainEquipmentItem {
  id: "munck" | "retroescavadeira" | "basculante";
  slug: string;
  codigo: string;
  nome: string;
  whatsLabel: string;
  desc: string;
  specs: EquipmentSpec[];
  idealPara: string[];
  img: ImageMetadata;
  alt: string;
}

export interface CompactEquipmentItem {
  nome: string;
  desc: string;
  img: ImageMetadata;
  alt: string;
}

export const EQUIPAMENTOS_PESADOS: MainEquipmentItem[] = [
  {
    id: "munck",
    slug: "/munck",
    codigo: "EQ-01",
    nome: "Caminhão Munck 8T",
    whatsLabel: "Caminhão Munck 8T",
    desc: "Lança de 17m e cesto aéreo para içamento, transporte e trabalho em altura.",
    specs: [
      { label: "Capacidade", value: "8 toneladas" },
      { label: "Alcance da lança", value: "17 metros" },
      { label: "Acessório", value: "Cesto aéreo" },
      { label: "Operação", value: "Operador NR-12" },
    ],
    idealPara: ["Içamento de cargas", "Estruturas metálicas", "Trabalho em altura"],
    img: munckImg,
    alt: "Caminhão Munck 8T vermelho da Nader Engenharia com lança de 17m e cesto aéreo",
  },
  {
    id: "retroescavadeira",
    slug: "/retroescavadeira",
    codigo: "EQ-02",
    nome: "Retroescavadeira com concha / picão",
    whatsLabel: "Retroescavadeira",
    desc: "Versátil para escavação, terraplenagem, valas e demolição em obra.",
    specs: [
      { label: "Implementos", value: "Concha e picão" },
      { label: "Aplicação", value: "Escavação e demolição" },
      { label: "Manutenção", value: "Frota própria revisada" },
      { label: "Operação", value: "Operador NR-12" },
    ],
    idealPara: ["Terraplenagem", "Abertura de valas", "Picão demolidor"],
    img: retroImg,
    alt: "Retroescavadeira amarela CAT com concha e picão da frota Nader Engenharia",
  },
  {
    id: "basculante",
    slug: "/basculante",
    codigo: "EQ-03",
    nome: "Caminhão Basculante 12m³",
    whatsLabel: "Caminhão Basculante 12m³",
    desc: "Transporte ágil de terra, pedra, areia e retirada de entulho de obra.",
    specs: [
      { label: "Volume de caçamba", value: "12 m³" },
      { label: "Carga", value: "Terra, pedra e areia" },
      { label: "Retirada", value: "Entulho de obra" },
      { label: "Operação", value: "Com motorista" },
    ],
    idealPara: ["Retirada de entulho", "Transporte de terra", "Areia e brita"],
    img: basculanteImg,
    alt: "Caminhão Basculante 12m³ da frota Nader Engenharia",
  },
];

export const EQUIPAMENTOS_COMPACTOS: CompactEquipmentItem[] = [
  {
    nome: "Betoneiras",
    desc: "Concreto e argamassa no canteiro",
    img: betoneiraImg,
    alt: "Betoneira para locação em obras",
  },
  {
    nome: "Rompedores",
    desc: "Modelos elétricos de 11 kg a 30 kg",
    img: rompedorImg,
    alt: "Rompedores elétricos para demolição",
  },
  {
    nome: "Serra Clipper",
    desc: "Corte preciso de piso e asfalto",
    img: serraImg,
    alt: "Serra Clipper cortadora de piso",
  },
  {
    nome: "Andaimes",
    desc: "Torres modulares com guarda-corpo",
    img: andaimeImg,
    alt: "Andaime tubular metálico para locação",
  },
  {
    nome: "Escoramentos",
    desc: "Escoras reguláveis para lajes",
    img: escoramentoImg,
    alt: "Escoramento metálico regulável para laje",
  },
  {
    nome: "Outros equipamentos",
    desc: "Compactadores, vibradores e geradores",
    img: outrosImg,
    alt: "Compactador de solo, vibrador de concreto e gerador para locação",
  },
];

export const ALL_EQUIPAMENTOS = [...EQUIPAMENTOS_PESADOS, ...EQUIPAMENTOS_COMPACTOS];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "O caminhão munck e a retroescavadeira vão com operador?",
    a: "Sim. Os equipamentos pesados são locados com operador habilitado e certificado NR-12 para garantir segurança e produtividade na sua obra.",
  },
  {
    q: "Vocês emitem Nota Fiscal?",
    a: "Sim. Emitimos Nota Fiscal em todas as locações pela Nader Engenharia e Construção Ltda (CNPJ 10.633.547/0001-88), ativa desde 2009.",
  },
  {
    q: "Quais cidades vocês atendem?",
    a: "Nossa base fica em Alumínio/SP e atendemos Sorocaba, Votorantim, São Roque, Itu, Mairinque, Boituva, Porto Feliz, Araçoiaba da Serra, Salto de Pirapora e região.",
  },
  {
    q: "Como funciona a contratação e o cálculo do orçamento?",
    a: "Trabalhamos com locação por diária, semana ou mês, conforme o equipamento, a necessidade da obra e a cidade de atendimento. Envie os dados pelo formulário ou WhatsApp para receber a proposta.",
  },
  {
    q: "Qual o prazo de mobilização após aprovar o orçamento?",
    a: "A mobilização é agendada conforme a disponibilidade imediata da frota própria e a localização da obra. Consulte a agenda pelo WhatsApp (15) 99755-9787.",
  },
  {
    q: "Vocês atendem empresas, construtoras e pessoa física?",
    a: "Sim. Atendemos construtoras, indústrias, condomínios e obras residenciais, com documentação regularizada e contrato transparente.",
  },
];

export type HeroVariantKey = "default" | "munck" | "retroescavadeira" | "picao" | "basculante";

export interface HeroVariant {
  key: HeroVariantKey;
  pageTitle: string;
  h1Main: string;
  h1Highlight: string;
  subtitle: string;
  ctaLabel: string;
  whatsLabel: string;
  whatsMessage: string;
  img: ImageMetadata;
  alt: string;
}

export const HERO_VARIANTS: Record<HeroVariantKey, HeroVariant> = {
  default: {
    key: "default",
    pageTitle: "Locação de Munck, Retroescavadeira e Basculante | Nader",
    h1Main: "Locação de caminhão munck, retroescavadeira e basculante em Alumínio e Sorocaba",
    h1Highlight: "com operador NR-12",
    subtitle:
      "Frota própria desde 2009, operadores certificados NR-12 e emissão de Nota Fiscal. Solicite seu orçamento direto com nossa equipe.",
    ctaLabel: "Pedir orçamento no WhatsApp",
    whatsLabel: "Orçamento Geral",
    whatsMessage:
      "Olá! Vi o site da Nader Engenharia e gostaria de pedir um orçamento de locação de equipamentos.",
    img: munckImg,
    alt: "Caminhão Munck 8T vermelho da frota própria Nader Engenharia com lança de 17m",
  },
  munck: {
    key: "munck",
    pageTitle: "Locação de Caminhão Munck 8T em Sorocaba | Nader Engenharia",
    h1Main: "Locação de caminhão munck 8T (lança 17m e cesto aéreo)",
    h1Highlight: "com operador NR-12",
    subtitle:
      "Içamento de cargas, estruturas metálicas e trabalho em altura com frota própria e Nota Fiscal em Alumínio, Sorocaba e região.",
    ctaLabel: "Orçamento de Munck no WhatsApp",
    whatsLabel: "Caminhão Munck 8T",
    whatsMessage:
      "Olá! Vi o site e quero um orçamento de locação do Caminhão Munck 8T. Minha obra fica em [cidade].",
    img: munckImg,
    alt: "Caminhão Munck 8T vermelho da frota própria Nader Engenharia com lança de 17m e cesto aéreo",
  },
  retroescavadeira: {
    key: "retroescavadeira",
    pageTitle: "Aluguel de Retroescavadeira em Sorocaba | Nader Engenharia",
    h1Main: "Aluguel de retroescavadeira para escavação e terraplenagem",
    h1Highlight: "com operador NR-12",
    subtitle:
      "Máquina revisada com concha e picão para abertura de valas, carregamento e obra civil em Alumínio, Sorocaba e região.",
    ctaLabel: "Orçamento de Retroescavadeira",
    whatsLabel: "Retroescavadeira",
    whatsMessage:
      "Olá! Vi o site e quero um orçamento de locação de Retroescavadeira. Minha obra fica em [cidade].",
    img: retroImg,
    alt: "Retroescavadeira amarela CAT com concha e picão da frota Nader Engenharia",
  },
  picao: {
    key: "picao",
    pageTitle: "Retroescavadeira com Picão Hidráulico | Nader Engenharia",
    h1Main: "Retroescavadeira com picão demolidor hidráulico",
    h1Highlight: "com operador NR-12",
    subtitle:
      "Alta força de impacto para rompimento de concreto, pisos industriais, rochas e fundações com Nota Fiscal em Alumínio e Sorocaba.",
    ctaLabel: "Orçamento com Picão no WhatsApp",
    whatsLabel: "Retroescavadeira com picão hidráulico",
    whatsMessage:
      "Olá! Vi o site e quero um orçamento da Retroescavadeira com picão hidráulico. Minha obra fica em [cidade].",
    img: picaoImg,
    alt: "Retroescavadeira equipada com picão demolidor hidráulico da frota Nader Engenharia",
  },
  basculante: {
    key: "basculante",
    pageTitle: "Locação de Caminhão Basculante 12m³ | Nader Engenharia",
    h1Main: "Locação de caminhão basculante 12m³ para obra e entulho",
    h1Highlight: "com motorista",
    subtitle:
      "Transporte ágil de terra, pedra, areia e retirada de entulho com frota própria e Nota Fiscal em Alumínio, Sorocaba e região.",
    ctaLabel: "Orçamento de Basculante no WhatsApp",
    whatsLabel: "Caminhão Basculante 12m³",
    whatsMessage:
      "Olá! Vi o site e quero um orçamento de locação do Caminhão Basculante 12m³. Minha obra fica em [cidade].",
    img: basculanteImg,
    alt: "Caminhão Basculante 12m³ da frota Nader Engenharia",
  },
};

export function resolveHeroVariantKey(pathname: string, search: string): HeroVariantKey {
  const path = pathname.toLowerCase();
  const params = new URLSearchParams(search);
  const rawToken = (
    params.get("equipamento") ||
    params.get("eq") ||
    params.get("utm_term") ||
    path
  ).toLowerCase();

  if (rawToken.includes("munck") || rawToken.includes("cesto")) return "munck";
  if (rawToken.includes("picao") || rawToken.includes("picão") || rawToken.includes("rompedor")) {
    return "picao";
  }
  if (rawToken.includes("retro")) return "retroescavadeira";
  if (
    rawToken.includes("basculante") ||
    rawToken.includes("cacamba") ||
    rawToken.includes("caçamba") ||
    rawToken.includes("entulho")
  ) {
    return "basculante";
  }

  return "default";
}

export function resolveHeroVariant(): HeroVariant {
  if (typeof window === "undefined") return HERO_VARIANTS.default;
  return HERO_VARIANTS[resolveHeroVariantKey(window.location.pathname, window.location.search)];
}
