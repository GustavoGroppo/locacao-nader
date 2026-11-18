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

export const COMPANY = {
  razaoSocial: "Nader Engenharia e Construção Ltda",
  nomeFantasia: "Nader Engenharia",
  cnpj: "10.633.547/0001-88",
  fundacao: "05/02/2009",
  endereco: "Rua Goiás, nº 67 — Vila Pedágio — Alumínio/SP — CEP 18.125-000",
  whatsapp: "5515997559787",
  whatsappDisplay: "(15) 99755-9787",
  phone: "5515997559787",
  phoneDisplay: "(15) 99755-9787",
  telHref: "tel:+5515997559787",
  horario: "Segunda a Sexta 7h às 18h | Sábado 7h às 12h",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Rua+Goi%C3%A1s,+67,+Vila+Ped%C3%A1gio,+Alum%C3%ADnio,+SP,+18125-000&t=&z=15&ie=UTF8&iwloc=&output=embed",
};

export function buildDirectWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function buildEquipmentWhatsAppUrl(equipamentoLabel: string): string {
  return buildDirectWhatsAppUrl(
    `Olá! Vi o site e quero um orçamento de locação do ${equipamentoLabel}. Minha obra fica em [cidade].`,
  );
}

export function buildWhatsAppUrl(params: {
  nome?: string;
  whatsapp?: string;
  equipamento?: string;
  periodo?: string;
  cidade?: string;
  observacoes?: string;
}) {
  const lines = ["Olá! Acessei o site da Nader Engenharia e gostaria de solicitar um orçamento."];
  if (params.nome) lines.push(`*Nome:* ${params.nome}`);
  if (params.whatsapp) lines.push(`*WhatsApp:* ${params.whatsapp}`);
  if (params.equipamento) lines.push(`*Equipamento:* ${params.equipamento}`);
  if (params.periodo) lines.push(`*Modalidade:* ${params.periodo}`);
  if (params.cidade) lines.push(`*Cidade da obra:* ${params.cidade}`);
  if (params.observacoes) lines.push(`*Observações:* ${params.observacoes}`);

  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length > 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  if (digits.length > 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  if (digits.length > 2) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }
  if (digits.length > 0) {
    return `(${digits}`;
  }
  return "";
}

export interface MainEquipmentItem {
  nome: string;
  whatsLabel: string;
  desc: string;
  idealPara: string[];
  img: string;
  alt: string;
}

export interface CompactEquipmentItem {
  nome: string;
  desc: string;
  img: string;
  alt: string;
}

export const EQUIPAMENTOS_PESADOS: MainEquipmentItem[] = [
  {
    nome: "Caminhão Munck 8T",
    whatsLabel: "Caminhão Munck 8T",
    desc: "Lança de 17m e cesto aéreo para içamento, transporte e trabalho em altura.",
    idealPara: ["Içamento de cargas", "Estruturas metálicas", "Trabalho em altura"],
    img: munckImg,
    alt: "Caminhão Munck 8T vermelho da Nader Engenharia com lança de 17m e cesto aéreo",
  },
  {
    nome: "Retroescavadeira com concha/picão",
    whatsLabel: "Retroescavadeira",
    desc: "Versátil para escavação, terraplenagem, valas e demolição em obra.",
    idealPara: ["Terraplenagem", "Abertura de valas", "Carregamento"],
    img: retroImg,
    alt: "Retroescavadeira amarela CAT com concha e picão da frota Nader Engenharia",
  },
  {
    nome: "Retroescavadeira com picão hidráulico",
    whatsLabel: "Retroescavadeira com picão hidráulico",
    desc: "Alta força de impacto para rompimento de concreto, pisos e rochas.",
    idealPara: ["Quebra de concreto", "Pisos industriais", "Rochas e fundações"],
    img: picaoImg,
    alt: "Retroescavadeira equipada com picão demolidor hidráulico em obra",
  },
  {
    nome: "Caminhão Basculante 12m³",
    whatsLabel: "Caminhão Basculante 12m³",
    desc: "Transporte ágil de terra, pedra, areia e retirada de entulho de obra.",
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
    q: "Qual o prazo para atendimento após fechar o orçamento?",
    a: "O prazo varia conforme a disponibilidade na agenda e a cidade da obra. [CONFIRMAR COM O CLIENTE: prazo médio de mobilização / atendimento no mesmo dia ou em até X horas].",
  },
  {
    q: "Como é cobrado o aluguel (por hora, diária ou mensal)?",
    a: "Trabalhamos com locação por diária, semana ou mês, de acordo com a necessidade da obra. [CONFIRMAR COM O CLIENTE: se há cobrança por hora / franquia mínima de horas e regra de deslocamento].",
  },
  {
    q: "Vocês emitem Nota Fiscal?",
    a: "Sim. Emitimos Nota Fiscal em todas as locações pela Nader Engenharia e Construção Ltda (CNPJ 10.633.547/0001-88), ativa desde 2009.",
  },
  {
    q: "Qual região vocês atendem?",
    a: "Atendemos Sorocaba e Região com frota própria e logística ágil a partir da nossa base.",
  },
  {
    q: "Precisa de documento ou cadastro prévio para alugar?",
    a: "Atendemos empresas, construtoras, condomínios e pessoas físicas. [CONFIRMAR COM O CLIENTE: documentos exigidos para cadastro/contrato de pessoa física e jurídica].",
  },
  {
    q: "Posso alugar por poucas horas ou apenas por diária fechada?",
    a: "[CONFIRMAR COM O CLIENTE: informar se há locação por hora avulsa com mínimo de horas ou somente diária fechada]. Chame no WhatsApp para avaliarmos o seu serviço.",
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
  img: string;
  alt: string;
}

export const HERO_VARIANTS: Record<HeroVariantKey, HeroVariant> = {
  default: {
    key: "default",
    pageTitle:
      "Locação de Caminhão Munck, Retroescavadeira e Basculante em Sorocaba e Região | Nader Engenharia",
    h1Main: "Locação de caminhão munck, retroescavadeira e basculante",
    h1Highlight: "com operador",
    subtitle:
      "Frota própria, operadores com NR-12, nota fiscal e atendimento rápido. Peça seu orçamento em minutos.",
    ctaLabel: "Pedir orçamento no WhatsApp",
    whatsLabel: "Orçamento Geral",
    whatsMessage:
      "Olá! Vi o site da Nader Engenharia e gostaria de pedir um orçamento de locação de equipamentos.",
    img: munckImg,
    alt: "Caminhão Munck 8T vermelho da frota própria Nader Engenharia com lança de 17m",
  },
  munck: {
    key: "munck",
    pageTitle: "Locação de Caminhão Munck 8T com Lança 17m em Sorocaba e Região | Nader Engenharia",
    h1Main: "Locação de caminhão munck 8T (lança 17m e cesto aéreo)",
    h1Highlight: "com operador NR-12",
    subtitle:
      "Içamento de cargas, estruturas metálicas e trabalho em altura com frota própria e Nota Fiscal em Sorocaba e Região.",
    ctaLabel: "Orçamento de Munck no WhatsApp",
    whatsLabel: "Caminhão Munck 8T",
    whatsMessage:
      "Olá! Vi o site e quero um orçamento de locação do Caminhão Munck 8T. Minha obra fica em [cidade].",
    img: munckImg,
    alt: "Caminhão Munck 8T vermelho da frota própria Nader Engenharia com lança de 17m e cesto aéreo",
  },
  retroescavadeira: {
    key: "retroescavadeira",
    pageTitle: "Aluguel de Retroescavadeira com Operador em Sorocaba e Região | Nader Engenharia",
    h1Main: "Aluguel de retroescavadeira para escavação e terraplenagem",
    h1Highlight: "com operador NR-12",
    subtitle:
      "Máquina revisada com concha e picão para abertura de valas, carregamento e obra civil em Sorocaba e Região.",
    ctaLabel: "Orçamento de Retroescavadeira",
    whatsLabel: "Retroescavadeira",
    whatsMessage:
      "Olá! Vi o site e quero um orçamento de locação de Retroescavadeira. Minha obra fica em [cidade].",
    img: retroImg,
    alt: "Retroescavadeira amarela CAT com concha e picão da frota Nader Engenharia",
  },
  picao: {
    key: "picao",
    pageTitle:
      "Locação de Retroescavadeira com Picão Hidráulico em Sorocaba e Região | Nader Engenharia",
    h1Main: "Retroescavadeira com picão demolidor hidráulico",
    h1Highlight: "com operador NR-12",
    subtitle:
      "Alta força de impacto para rompimento de concreto, pisos industriais, rochas e fundações com Nota Fiscal.",
    ctaLabel: "Orçamento com Picão no WhatsApp",
    whatsLabel: "Retroescavadeira com picão hidráulico",
    whatsMessage:
      "Olá! Vi o site e quero um orçamento da Retroescavadeira com picão hidráulico. Minha obra fica em [cidade].",
    img: picaoImg,
    alt: "Retroescavadeira equipada com picão demolidor hidráulico da frota Nader Engenharia",
  },
  basculante: {
    key: "basculante",
    pageTitle:
      "Locação de Caminhão Basculante 12m³ com Motorista em Sorocaba e Região | Nader Engenharia",
    h1Main: "Locação de caminhão basculante 12m³ para obra e entulho",
    h1Highlight: "com motorista",
    subtitle:
      "Transporte ágil de terra, pedra, areia e retirada de entulho com frota própria e Nota Fiscal em Sorocaba e Região.",
    ctaLabel: "Orçamento de Basculante no WhatsApp",
    whatsLabel: "Caminhão Basculante 12m³",
    whatsMessage:
      "Olá! Vi o site e quero um orçamento de locação do Caminhão Basculante 12m³. Minha obra fica em [cidade].",
    img: basculanteImg,
    alt: "Caminhão Basculante 12m³ da frota Nader Engenharia",
  },
};

export function resolveHeroVariant(): HeroVariant {
  if (typeof window === "undefined") return HERO_VARIANTS.default;

  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const rawToken = (
    params.get("equipamento") ||
    params.get("eq") ||
    params.get("utm_term") ||
    path
  ).toLowerCase();

  if (rawToken.includes("munck") || rawToken.includes("cesto")) return HERO_VARIANTS.munck;
  if (rawToken.includes("picao") || rawToken.includes("picão") || rawToken.includes("rompedor"))
    return HERO_VARIANTS.picao;
  if (rawToken.includes("retro")) return HERO_VARIANTS.retroescavadeira;
  if (
    rawToken.includes("basculante") ||
    rawToken.includes("cacamba") ||
    rawToken.includes("entulho")
  )
    return HERO_VARIANTS.basculante;

  return HERO_VARIANTS.default;
}
