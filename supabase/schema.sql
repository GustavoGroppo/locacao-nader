-- =============================================================================
-- NADER ENGENHARIA E CONSTRUCAO LTDA - TABELA DE LEADS / ORÇAMENTOS
-- Execute este script no SQL Editor do seu projeto Supabase:
--   Dashboard Supabase -> SQL Editor -> New query -> Cole e clique em "Run"
-- =============================================================================

create extension if not exists pgcrypto;

create table if not exists public.leads_orcamento (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(trim(nome)) >= 2 and char_length(nome) <= 120),
  whatsapp text not null check (char_length(regexp_replace(whatsapp, '\D', '', 'g')) between 10 and 13),
  whatsapp_limpo text generated always as (regexp_replace(whatsapp, '\D', '', 'g')) stored,
  equipamento text not null default 'Não especificado',
  periodo text default 'A definir',
  cidade text default 'Não informada',
  observacoes text,
  tipo_contato text not null default 'whatsapp' check (tipo_contato in ('whatsapp', 'telefone')),
  origem text not null default 'site',
  lgpd_consentimento boolean not null check (lgpd_consentimento = true),
  lgpd_consentido_em timestamptz not null default now(),
  pagina_url text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  gclid text,
  created_at timestamptz not null default now()
);

-- Índices para consultas rápidas no painel / CRM
create index if not exists idx_leads_orcamento_created_at
  on public.leads_orcamento (created_at desc);

create index if not exists idx_leads_orcamento_whatsapp_limpo
  on public.leads_orcamento (whatsapp_limpo);

-- Segurança (Row Level Security - LGPD):
-- Permite que visitantes do site enviem (INSERT) novos orçamentos apenas com
-- consentimento LGPD marcado, e BLOQUEIA leitura/edição/exclusão pública via anon key.
alter table public.leads_orcamento enable row level security;

drop policy if exists "Permitir envio publico de orcamento com LGPD" on public.leads_orcamento;
create policy "Permitir envio publico de orcamento com LGPD"
  on public.leads_orcamento
  for insert
  to anon, authenticated
  with check (lgpd_consentimento = true);

-- Comentário descritivo da tabela
comment on table public.leads_orcamento is
  'Leads capturados no site da Nader Engenharia antes do redirecionamento para WhatsApp ou Telefone, com registro de consentimento LGPD e UTMs do Google Ads.';
