export const CONTACT_WHATSAPP = "5515997559787";
export const CONTACT_PHONE_DISPLAY = "(15) 99755-9787";

export function buildDirectWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(message)}`;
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
}): string {
  const lines = ["Olá! Acessei o site da Nader Engenharia e gostaria de solicitar um orçamento."];
  if (params.nome) lines.push(`*Nome:* ${params.nome}`);
  if (params.whatsapp) lines.push(`*WhatsApp:* ${params.whatsapp}`);
  if (params.equipamento) lines.push(`*Equipamento:* ${params.equipamento}`);
  if (params.periodo) lines.push(`*Modalidade:* ${params.periodo}`);
  if (params.cidade) lines.push(`*Cidade da obra:* ${params.cidade}`);
  if (params.observacoes) lines.push(`*Observações:* ${params.observacoes}`);

  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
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
