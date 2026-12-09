import type { APIRoute } from "astro";
import { CIDADES_ATENDIDAS, COMPANY, EQUIPAMENTOS_PESADOS, SITE_URL } from "@/data/company";

export const GET: APIRoute = () => {
  const equipmentLines = EQUIPAMENTOS_PESADOS.map(
    (eq) => `- ${eq.nome}: ${eq.desc} (${SITE_URL}${eq.slug})`,
  ).join("\n");

  const body = `# ${COMPANY.razaoSocial}

> Locação de equipamentos para construção civil em Alumínio, Sorocaba e região (SP). Frota própria desde ${COMPANY.anoFundacao}, operadores certificados NR-12 e emissão de Nota Fiscal.

## Dados Oficiais

- Razão Social: ${COMPANY.razaoSocial}
- Nome Fantasia: ${COMPANY.nomeFantasia}
- CNPJ: ${COMPANY.cnpj}
- Fundação: ${COMPANY.fundacao}
- Endereço: ${COMPANY.endereco}
- WhatsApp e Telefone: ${COMPANY.whatsappDisplay} (https://wa.me/${COMPANY.whatsapp})
- Horário: ${COMPANY.horario}

## Equipamentos Principais

${equipmentLines}
- Retroescavadeira com picão demolidor hidráulico: Rompimento de concreto, pisos industriais e rochas (${SITE_URL}/picao)

## Equipamentos Complementares

- Betoneiras, rompedores elétricos (11 kg a 30 kg), serra clipper, andaimes tubulares e escoramentos metálicos.

## Cidades Atendidas

${CIDADES_ATENDIDAS.join(", ")}.

## Páginas Oficiais

- Início: ${SITE_URL}/
- Caminhão Munck 8T: ${SITE_URL}/munck
- Retroescavadeira: ${SITE_URL}/retroescavadeira
- Caminhão Basculante 12m³: ${SITE_URL}/basculante
- Picão Hidráulico: ${SITE_URL}/picao
- Política de Privacidade (LGPD): ${SITE_URL}/privacidade
- Termos de Uso: ${SITE_URL}/termos
- Política de Cookies: ${SITE_URL}/cookies
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
