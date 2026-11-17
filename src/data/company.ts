import munckImg from "@/assets/caminhao-munck-locacao-sorocaba-frota-real.webp";
import munckLatImg from "@/assets/caminhao-munck-lateral-frota-real.webp";
import munckOpImg from "@/assets/caminhao-munck-operacao-frota-real.webp";
import retroImg from "@/assets/retroescavadeira-locacao-sorocaba-frota-real.webp";
import retroRampaImg from "@/assets/retroescavadeira-rampa-frota-real.webp";
import picaoImg from "@/assets/picao.webp";
import basculanteImg from "@/assets/caminhao-basculante-locacao-sorocaba-frota-real.webp";
import basculanteTraseiraImg from "@/assets/caminhao-basculante-traseira-frota-real.webp";

import betoneiraImg from "@/assets/betoneira-aluguel.webp";
import rompedorImg from "@/assets/rompedores-para-alugar.webp";
import serraImg from "@/assets/serra-clipper-aluguel.webp";
import andaimeImg from "@/assets/andaime.webp";
import escoramentoImg from "@/assets/escoramentos-para-locar.webp";
import outrosImg from "@/assets/geral-locacao.webp";

export interface HeroMontageTile {
  src: string;
  alt: string;
  label: string;
  equipamento: string;
}

export const HERO_MONTAGE_SETS: HeroMontageTile[][] = [
  [
    {
      src: munckImg,
      alt: "Caminhão Munck vermelho da frota real Nader Engenharia disponível para locação em Sorocaba e Alumínio",
      label: "Caminhão Munck",
      equipamento: "Caminhão Munck",
    },
    {
      src: retroImg,
      alt: "Retroescavadeira amarela CAT 416 da frota real Nader Engenharia operando em obra",
      label: "Retroescavadeira",
      equipamento: "Retroescavadeira",
    },
    {
      src: basculanteImg,
      alt: "Caminhão Basculante Volkswagen da frota real Nader Engenharia para transporte em obras",
      label: "Caminhão Basculante",
      equipamento: "Caminhão Basculante",
    },
    {
      src: munckLatImg,
      alt: "Vista lateral do Caminhão Munck com lança articulada de 17 metros da Nader Engenharia",
      label: "Munck · Lança 17m",
      equipamento: "Caminhão Munck",
    },
  ],
  [
    {
      src: munckOpImg,
      alt: "Caminhão Munck da Nader Engenharia em operação de içamento de carga",
      label: "Munck em Operação",
      equipamento: "Caminhão Munck",
    },
    {
      src: retroRampaImg,
      alt: "Retroescavadeira CAT 416 da frota própria Nader Engenharia pronta para mobilização",
      label: "Retroescavadeira CAT",
      equipamento: "Retroescavadeira",
    },
    {
      src: basculanteTraseiraImg,
      alt: "Caminhão Basculante trucado da frota real Nader Engenharia para retirada de entulho e terra",
      label: "Basculante Trucado",
      equipamento: "Caminhão Basculante",
    },
    {
      src: picaoImg,
      alt: "Equipamento com picão demolidor hidráulico para rompimento de concreto e rochas",
      label: "Picão Demolidor",
      equipamento: "Retroescavadeira com Picão",
    },
  ],
];

export const COMPANY = {
  razaoSocial: "Nader Engenharia e Construção Ltda",
  nomeFantasia: "Nader Engenharia",
  cnpj: "10.633.547/0001-88",
  fundacao: "05/02/2009",
  endereco: "Rua Goiás, nº 67 — Vila Pedágio — Alumínio / SP — CEP 18.125-000",
  email: "cristiano.nader@naderengenharia.com.br",
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER || "5515997559787").replace(/\D/g, ""),
  whatsappDisplay: import.meta.env.VITE_WHATSAPP_DISPLAY || "(15) 99755-9787",
  phone: (import.meta.env.VITE_PHONE_NUMBER || "551533292808").replace(/\D/g, ""),
  phoneDisplay: import.meta.env.VITE_PHONE_DISPLAY || "(15) 3329-2808",
  horario: "Segunda a Sexta, 07h às 18h · Sábado, 07h às 12h",
};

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

export interface EquipmentItem {
  nome: string;
  categoria: "pesados" | "compactos";
  desc: string;
  condicao: string;
  img: string;
  alt: string;
  realFleetPhoto?: boolean;
}

export const EQUIPAMENTOS_PESADOS: EquipmentItem[] = [
  {
    nome: "Caminhão Munck",
    categoria: "pesados",
    desc: "Içamento e transporte de cargas · Capacidade até 7,0T e lança de 17,0m.",
    condicao: "Diária, semanal ou mensal · Com operador certificado NR-12",
    img: munckImg,
    alt: "Caminhão Munck vermelho da frota real Nader Engenharia disponível para locação em Sorocaba e Alumínio",
    realFleetPhoto: true,
  },
  {
    nome: "Retroescavadeira",
    categoria: "pesados",
    desc: "Escavação, terraplanagem, valas e carregamento de materiais em obra.",
    condicao: "Diária, semanal ou mensal · Com operador certificado NR-12",
    img: retroImg,
    alt: "Retroescavadeira amarela CAT 416 da frota real Nader Engenharia operando em obra em Sorocaba e região",
    realFleetPhoto: true,
  },
  {
    nome: "Retroescavadeira com Picão",
    categoria: "pesados",
    desc: "Rompimento hidráulico de concreto, pisos industriais e rochas.",
    condicao: "Diária, semanal ou mensal · Com operador certificado NR-12",
    img: picaoImg,
    alt: "Retroescavadeira equipada com picão demolidor hidráulico em obra de construção civil",
  },
  {
    nome: "Caminhão Basculante",
    categoria: "pesados",
    desc: "Transporte de terra, pedra, areia e retirada de entulho de obra.",
    condicao: "Diária, semanal ou mensal · Frota revisada e segurada",
    img: basculanteImg,
    alt: "Caminhão Basculante branco e vermelho da frota real Nader Engenharia para locação em Sorocaba",
    realFleetPhoto: true,
  },
];

export const EQUIPAMENTOS_COMPACTOS: EquipmentItem[] = [
  {
    nome: "Betoneiras",
    categoria: "compactos",
    desc: "Preparo ágil de concreto e argamassa no canteiro.",
    condicao: "Locação diária, semanal ou mensal",
    img: betoneiraImg,
    alt: "Betoneira amarela para locação em obras civis",
  },
  {
    nome: "Rompedores",
    categoria: "compactos",
    desc: "Modelos elétricos de 11 kg, 16 kg e 30 kg para demolição.",
    condicao: "Locação diária, semanal ou mensal",
    img: rompedorImg,
    alt: "Rompedores elétricos industriais para locação",
  },
  {
    nome: "Serra Clipper",
    categoria: "compactos",
    desc: "Corte preciso de pisos de concreto e asfalto.",
    condicao: "Locação diária, semanal ou mensal",
    img: serraImg,
    alt: "Serra Clipper cortadora de piso de concreto para aluguel",
  },
  {
    nome: "Andaimes",
    categoria: "compactos",
    desc: "Torres modulares com piso metálico e guarda-corpo.",
    condicao: "Locação semanal ou mensal sob medida",
    img: andaimeImg,
    alt: "Andaime tubular metálico modular para locação",
  },
  {
    nome: "Escoramentos",
    categoria: "compactos",
    desc: "Escoras metálicas reguláveis para lajes e vigas.",
    condicao: "Locação semanal ou mensal sob medida",
    img: escoramentoImg,
    alt: "Escoramento metálico para lajes em obra civil",
  },
  {
    nome: "Outros Equipamentos",
    categoria: "compactos",
    desc: "Compactadores de solo, vibradores de concreto e geradores.",
    condicao: "Consulte disponibilidade imediata",
    img: outrosImg,
    alt: "Compactador de solo, gerador portátil e vibrador de concreto para locação",
  },
];

export const ALL_EQUIPAMENTOS = [...EQUIPAMENTOS_PESADOS, ...EQUIPAMENTOS_COMPACTOS];

export const CIDADES_ATENDIDAS = [
  "Sorocaba",
  "Alumínio",
  "Votorantim",
  "São Roque",
  "Mairinque",
  "Itu",
  "Boituva",
  "Porto Feliz",
  "Araçoiaba da Serra",
  "Salto de Pirapora",
];
