import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const DEFAULT_SUPABASE_URL = "https://ylbmupbvppwttfeuhfbc.supabase.co";
const DEFAULT_SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlsYm11cGJ2cHB3dHRmZXVoZmJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI1OTUzMTQsImV4cCI6MjEwODE3MTMxNH0.BijtgtlYFo_ItK1WOXYPKLZIFRjlrL9xwHbxEH0Lkrc";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || DEFAULT_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      })
    : null;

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

function getAttributionParams() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    pagina_url: window.location.href.slice(0, 500),
    utm_source: params.get("utm_source") || null,
    utm_medium: params.get("utm_medium") || null,
    utm_campaign: params.get("utm_campaign") || null,
    utm_term: params.get("utm_term") || null,
    utm_content: params.get("utm_content") || null,
    gclid: params.get("gclid") || null,
  };
}

export async function saveLeadToSupabase(payload: LeadPayload): Promise<{
  saved: boolean;
  error?: string;
}> {
  if (!supabase) {
    return {
      saved: false,
      error:
        "Supabase não configurado (variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY ausentes).",
    };
  }

  const sanitizedNome = payload.nome.trim().slice(0, 120);
  const sanitizedWhats = payload.whatsapp.trim().slice(0, 20);
  const sanitizedObs = payload.observacoes?.trim().slice(0, 500) || null;
  const sanitizedCidade = payload.cidade?.trim().slice(0, 80) || "Não informada";

  const { error } = await supabase.from("clientes_nader").insert([
    {
      nome: sanitizedNome,
      whatsapp: sanitizedWhats,
      equipamento: payload.equipamento,
      periodo: payload.periodo || "A definir",
      cidade: sanitizedCidade,
      observacoes: sanitizedObs,
      tipo_contato: payload.tipo_contato,
      origem: payload.origem,
      lgpd_consentimento: payload.lgpd_consentimento,
      ...getAttributionParams(),
    },
  ]);

  if (error) {
    console.error("[Nader] Erro ao salvar lead no Supabase:", error.message);
    return { saved: false, error: error.message };
  }

  return { saved: true };
}
