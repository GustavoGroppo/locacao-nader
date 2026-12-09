export interface LeadPayload {
  nome: string;
  whatsapp: string;
  equipamento: string;
  periodo?: string;
  cidade?: string;
  observacoes?: string;
  tipo_contato: "whatsapp" | "telefone";
  origem: string;
  lgpd_consentimento: boolean;
}

const supabaseUrl = (import.meta.env.PUBLIC_SUPABASE_URL as string | undefined)
  ?.trim()
  .replace(/\/+$/, "");
const supabaseAnonKey = (import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string | undefined)?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

const AD_STORAGE_KEY = "nader_ad_params";
const REQUEST_TIMEOUT_MS = 3500;

function getStoredAdParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(AD_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function getAttributionParams() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const stored = getStoredAdParams();
  return {
    pagina_url: window.location.href.slice(0, 500),
    utm_source: params.get("utm_source") || stored.utm_source || null,
    utm_medium: params.get("utm_medium") || stored.utm_medium || null,
    utm_campaign: params.get("utm_campaign") || stored.utm_campaign || null,
    utm_term: params.get("utm_term") || stored.utm_term || null,
    utm_content: params.get("utm_content") || stored.utm_content || null,
    gclid: params.get("gclid") || stored.gclid || null,
  };
}

export async function saveLeadToSupabase(payload: LeadPayload): Promise<{
  saved: boolean;
  error?: string;
}> {
  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      saved: false,
      error:
        "Supabase não configurado (variáveis PUBLIC_SUPABASE_URL e PUBLIC_SUPABASE_ANON_KEY ausentes).",
    };
  }

  const sanitizedNome = payload.nome.trim().slice(0, 120);
  const sanitizedWhats = payload.whatsapp.trim().slice(0, 20);
  const sanitizedObs = payload.observacoes?.trim().slice(0, 500) || null;
  const sanitizedCidade = payload.cidade?.trim().slice(0, 80) || "Não informada";

  const body = {
    nome: sanitizedNome,
    whatsapp: sanitizedWhats,
    equipamento: payload.equipamento.trim().slice(0, 120) || "Não especificado",
    periodo: payload.periodo || "A definir",
    cidade: sanitizedCidade,
    observacoes: sanitizedObs,
    tipo_contato: payload.tipo_contato,
    origem: payload.origem,
    lgpd_consentimento: payload.lgpd_consentimento,
    ...getAttributionParams(),
  };

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/clientes_nader`, {
      method: "POST",
      keepalive: true,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => `HTTP ${response.status}`);
      console.error("[Nader] Erro ao salvar lead no Supabase:", errorText);
      return { saved: false, error: errorText };
    }

    return { saved: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erro de rede ao enviar lead";
    console.error("[Nader] Erro ao salvar lead no Supabase:", message);
    return { saved: false, error: message };
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}
