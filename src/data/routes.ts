import type { ImageMetadata } from "astro";
import {
  CIDADES_ATENDIDAS,
  COMPANY,
  FAQ_ITEMS,
  HERO_VARIANTS,
  SITE_URL,
  type FaqItem,
  type HeroVariantKey,
} from "@/data/company";

export interface RouteConfig {
  key: HeroVariantKey;
  path: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  ctaLabel: string;
  defaultEquipment: string;
  whatsLabel: string;
  whatsMessage: string;
  heroImage: ImageMetadata;
  heroAlt: string;
  faq: FaqItem[];
  serviceName: string;
  serviceDescription: string;
}

export const ROUTES: Record<HeroVariantKey, RouteConfig> = {
  default: {
    key: "default",
    path: "/",
    title: "Locação de Munck, Retroescavadeira e Basculante | Nader",
    description:
      "Locação de caminhão munck, retroescavadeira e basculante em Alumínio e Sorocaba. Frota própria desde 2009, operadores NR-12 e nota fiscal.",
    h1: "Locação de caminhão munck, retroescavadeira e basculante em Alumínio e Sorocaba",
    subtitle: HERO_VARIANTS.default.subtitle,
    ctaLabel: HERO_VARIANTS.default.ctaLabel,
    defaultEquipment: "Caminhão Munck 8T",
    whatsLabel: HERO_VARIANTS.default.whatsLabel,
    whatsMessage: HERO_VARIANTS.default.whatsMessage,
    heroImage: HERO_VARIANTS.default.img,
    heroAlt: HERO_VARIANTS.default.alt,
    faq: FAQ_ITEMS,
    serviceName: "Locação de equipamentos pesados para construção civil",
    serviceDescription:
      "Locação de caminhão munck 8T, retroescavadeira com concha e picão, caminhão basculante 12m³ e equipamentos compactos em Alumínio, Sorocaba e região.",
  },
  munck: {
    key: "munck",
    path: "/munck",
    title: "Locação de Caminhão Munck 8T em Sorocaba | Nader Engenharia",
    description:
      "Locação de Caminhão Munck 8T com lança 17m e cesto aéreo em Alumínio e Sorocaba. Operador NR-12, frota própria e Nota Fiscal. Orce no WhatsApp.",
    h1: "Locação de caminhão munck 8T com lança 17m e cesto aéreo em Alumínio e Sorocaba",
    subtitle: HERO_VARIANTS.munck.subtitle,
    ctaLabel: HERO_VARIANTS.munck.ctaLabel,
    defaultEquipment: "Caminhão Munck 8T",
    whatsLabel: HERO_VARIANTS.munck.whatsLabel,
    whatsMessage: HERO_VARIANTS.munck.whatsMessage,
    heroImage: HERO_VARIANTS.munck.img,
    heroAlt: HERO_VARIANTS.munck.alt,
    faq: [
      {
        q: "Qual a capacidade e o alcance do Caminhão Munck da Nader Engenharia?",
        a: "Nosso Caminhão Munck possui capacidade para até 8 toneladas, lança com alcance de 17 metros e opção de cesto aéreo para trabalho em altura.",
      },
      {
        q: "O Caminhão Munck é locado com operador NR-12?",
        a: "Sim. Toda locação de Caminhão Munck inclui operador experiente e certificado NR-12, além de emissão de Nota Fiscal.",
      },
      {
        q: "Para quais serviços o Munck 8T é mais indicado?",
        a: "É indicado para içamento e movimentação de cargas pesadas, montagem de estruturas metálicas, descarga de máquinas e trabalho em altura com cesto aéreo.",
      },
      FAQ_ITEMS[1],
      FAQ_ITEMS[2],
    ],
    serviceName: "Locação de Caminhão Munck 8T (lança 17m e cesto aéreo)",
    serviceDescription:
      "Locação de Caminhão Munck 8 toneladas com lança de 17 metros, cesto aéreo e operador NR-12 para içamento e transporte de cargas em Alumínio e Sorocaba.",
  },
  retroescavadeira: {
    key: "retroescavadeira",
    path: "/retroescavadeira",
    title: "Aluguel de Retroescavadeira em Sorocaba | Nader Engenharia",
    description:
      "Aluguel de retroescavadeira com concha e picão em Alumínio e Sorocaba. Operador NR-12, frota própria revisada e Nota Fiscal. Peça orçamento.",
    h1: "Aluguel de retroescavadeira com operador NR-12 em Alumínio e Sorocaba",
    subtitle: HERO_VARIANTS.retroescavadeira.subtitle,
    ctaLabel: HERO_VARIANTS.retroescavadeira.ctaLabel,
    defaultEquipment: "Retroescavadeira com concha / picão",
    whatsLabel: HERO_VARIANTS.retroescavadeira.whatsLabel,
    whatsMessage: HERO_VARIANTS.retroescavadeira.whatsMessage,
    heroImage: HERO_VARIANTS.retroescavadeira.img,
    heroAlt: HERO_VARIANTS.retroescavadeira.alt,
    faq: [
      {
        q: "A retroescavadeira pode ser locada com concha e picão hidráulico?",
        a: "Sim. Disponibilizamos retroescavadeira equipada com concha para escavação e carregamento, e também com picão demolidor hidráulico.",
      },
      {
        q: "A locação da retroescavadeira inclui operador?",
        a: "Sim. A máquina vai com operador habilitado e certificado NR-12, garantindo segurança operacional e rendimento no canteiro.",
      },
      {
        q: "Em quais etapas da obra a retroescavadeira atende melhor?",
        a: "Atende terraplenagem, abertura de valas para drenagem e infraestrutura, limpeza de terrenos, carregamento de basculantes e demolição com picão.",
      },
      FAQ_ITEMS[1],
      FAQ_ITEMS[2],
    ],
    serviceName: "Locação de Retroescavadeira com concha e picão",
    serviceDescription:
      "Aluguel de retroescavadeira com operador NR-12 para terraplenagem, escavação, abertura de valas e demolição em Alumínio, Sorocaba e região.",
  },
  basculante: {
    key: "basculante",
    path: "/basculante",
    title: "Locação de Caminhão Basculante 12m³ | Nader Engenharia",
    description:
      "Locação de caminhão basculante 12m³ com motorista em Alumínio e Sorocaba. Terra, pedra, areia e retirada de entulho com frota própria e NF.",
    h1: "Locação de caminhão basculante 12m³ em Alumínio e Sorocaba",
    subtitle: HERO_VARIANTS.basculante.subtitle,
    ctaLabel: HERO_VARIANTS.basculante.ctaLabel,
    defaultEquipment: "Caminhão Basculante 12m³",
    whatsLabel: HERO_VARIANTS.basculante.whatsLabel,
    whatsMessage: HERO_VARIANTS.basculante.whatsMessage,
    heroImage: HERO_VARIANTS.basculante.img,
    heroAlt: HERO_VARIANTS.basculante.alt,
    faq: [
      {
        q: "Qual o volume da caçamba do caminhão basculante?",
        a: "Nosso caminhão basculante tem capacidade de 12m³, ideal para movimentação de terra, areia, brita e retirada de entulho de obra.",
      },
      {
        q: "O caminhão basculante é locado com motorista?",
        a: "Sim. O caminhão basculante pertence à frota própria da Nader Engenharia e opera com motorista habilitado e Nota Fiscal.",
      },
      {
        q: "Posso contratar o basculante junto com a retroescavadeira?",
        a: "Sim. A combinação de retroescavadeira com caminhão basculante 12m³ agiliza carregamento, terraplenagem e retirada de material da obra.",
      },
      FAQ_ITEMS[1],
      FAQ_ITEMS[2],
    ],
    serviceName: "Locação de Caminhão Basculante 12m³",
    serviceDescription:
      "Locação de caminhão basculante 12m³ com motorista para transporte de terra, pedra, areia e retirada de entulho em Alumínio, Sorocaba e região.",
  },
  picao: {
    key: "picao",
    path: "/picao",
    title: "Retroescavadeira com Picão Hidráulico | Nader Engenharia",
    description:
      "Locação de retroescavadeira com picão demolidor hidráulico em Alumínio e Sorocaba. Rompimento de concreto e piso industrial com operador NR-12.",
    h1: "Locação de retroescavadeira com picão hidráulico em Alumínio e Sorocaba",
    subtitle: HERO_VARIANTS.picao.subtitle,
    ctaLabel: HERO_VARIANTS.picao.ctaLabel,
    defaultEquipment: "Retroescavadeira com picão hidráulico",
    whatsLabel: HERO_VARIANTS.picao.whatsLabel,
    whatsMessage: HERO_VARIANTS.picao.whatsMessage,
    heroImage: HERO_VARIANTS.picao.img,
    heroAlt: HERO_VARIANTS.picao.alt,
    faq: [
      {
        q: "Quais materiais o picão hidráulico consegue romper?",
        a: "O picão demolidor hidráulico acoplado à retroescavadeira atua no rompimento de concreto armado, pisos industriais, fundações, vigas e rochas.",
      },
      {
        q: "O serviço com picão hidráulico vai com operador certificado?",
        a: "Sim. O equipamento é operado por profissional habilitado com certificação NR-12 e manutenção preventiva em dia.",
      },
      {
        q: "Vocês também retiram o entulho gerado na demolição?",
        a: "Sim. Podemos compor o orçamento com caminhão basculante 12m³ para carregamento e retirada de entulho da obra.",
      },
      FAQ_ITEMS[1],
      FAQ_ITEMS[2],
    ],
    serviceName: "Locação de Retroescavadeira com Picão Demolidor Hidráulico",
    serviceDescription:
      "Locação de retroescavadeira com picão demolidor hidráulico e operador NR-12 para rompimento de concreto, pisos industriais e rochas em Alumínio e Sorocaba.",
  },
};

export const ALL_ROUTE_PATHS = [
  "/",
  "/munck",
  "/retroescavadeira",
  "/basculante",
  "/picao",
  "/privacidade",
  "/termos",
  "/cookies",
] as const;

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.razaoSocial,
    alternateName: COMPANY.nomeFantasia,
    description:
      "Locação de caminhão munck, retroescavadeira e basculante em Alumínio e Sorocaba, com operadores NR-12 e emissão de Nota Fiscal.",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og-nader-engenharia.jpg`,
    telephone: `+${COMPANY.phone}`,
    foundingDate: "2009-02-05",
    taxID: COMPANY.cnpj,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.logradouro,
      addressLocality: COMPANY.cidadeSede,
      addressRegion: COMPANY.estado,
      postalCode: COMPANY.cep,
      addressCountry: "BR",
    },
    areaServed: [...CIDADES_ATENDIDAS],
    openingHours: "Mo-Fr 07:00-18:00, Sa 07:00-12:00",
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildServiceSchema(route: RouteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: route.serviceName,
    description: route.serviceDescription,
    url: `${SITE_URL}${route.path === "/" ? "/" : route.path}`,
    provider: {
      "@type": "LocalBusiness",
      name: COMPANY.razaoSocial,
      telephone: `+${COMPANY.phone}`,
      taxID: COMPANY.cnpj,
    },
    areaServed: [...CIDADES_ATENDIDAS],
  };
}
