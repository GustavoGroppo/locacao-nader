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

export const CIDADES_ATENDIDAS = [
  "Alumínio",
  "Sorocaba",
  "Votorantim",
  "São Roque",
  "Itu e região",
  "Mairinque",
  "Boituva",
  "Porto Feliz",
  "Araçoiaba da Serra",
  "Salto de Pirapora",
];

export interface TestimonialPlaceholder {
  nome: string;
  empresaOuCidade: string;
  texto: string;
}

export const DEPOIMENTOS_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    nome: "[SUBSTITUIR: Nome do cliente 1]",
    empresaOuCidade: "[SUBSTITUIR: Construtora / Cidade]",
    texto:
      "[SUBSTITUIR: Depoimento real do cliente sobre pontualidade, qualidade do equipamento e operador.]",
  },
  {
    nome: "[SUBSTITUIR: Nome do cliente 2]",
    empresaOuCidade: "[SUBSTITUIR: Empresa / Cidade]",
    texto:
      "[SUBSTITUIR: Depoimento real do cliente sobre atendimento no WhatsApp e execução do serviço.]",
  },
  {
    nome: "[SUBSTITUIR: Nome do cliente 3]",
    empresaOuCidade: "[SUBSTITUIR: Obra / Cidade]",
    texto:
      "[SUBSTITUIR: Depoimento real do cliente sobre segurança na operação e emissão de Nota Fiscal.]",
  },
];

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
    q: "Quais cidades vocês atendem?",
    a: "Nossa base fica em Alumínio/SP e atendemos toda a região: Sorocaba, Votorantim, São Roque, Itu, Mairinque, Boituva, Porto Feliz, Araçoiaba da Serra e cidades vizinhas.",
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
