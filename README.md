# Nader Engenharia — Site de Locação de Equipamentos

Landing pages de alta performance para campanhas de Google Ads da **Nader Engenharia e Construção Ltda** (Alumínio, Sorocaba e região/SP), construídas em **Astro 5 (saída estática)** + **Tailwind CSS 4**, fontes WOFF2 self-hosted, imagens AVIF/WebP responsivas e animações progressivas com scroll.

---

## Arquitetura e Rotas Estáticas

Cada rota gera HTML estático completo no build (sem dependência de JS para renderizar conteúdo crítico), com `title`, `meta description`, `H1`, `canonical`, Open Graph, Twitter Card, FAQ e JSON-LD (`LocalBusiness` + `FAQPage` + `Service`) próprios:

| Rota                | Foco / Grupo de Anúncios                                               | Equipamento pré-selecionado           |
| :------------------ | :--------------------------------------------------------------------- | :------------------------------------ |
| `/`                 | Geral (com melhoria progressiva por `utm_term`, `equipamento` ou `eq`) | Caminhão Munck 8T                     |
| `/munck`            | Caminhão Munck 8T (lança 17m e cesto aéreo)                            | Caminhão Munck 8T                     |
| `/retroescavadeira` | Retroescavadeira com concha/picão e operador NR-12                     | Retroescavadeira com concha / picão   |
| `/basculante`       | Caminhão Basculante 12m³ com motorista                                 | Caminhão Basculante 12m³              |
| `/picao`            | Retroescavadeira com picão demolidor hidráulico                        | Retroescavadeira com picão hidráulico |
| `/privacidade`      | Política de Privacidade (LGPD)                                         | —                                     |
| `/termos`           | Termos de Uso e Condições Gerais de Locação                            | —                                     |
| `/cookies`          | Política de Cookies e Consent Mode v2                                  | —                                     |
| `/sitemap.xml`      | Sitemap gerado dinamicamente usando `PUBLIC_SITE_URL`                  | —                                     |
| `/robots.txt`       | Robots gerado dinamicamente usando `PUBLIC_SITE_URL`                   | —                                     |
| `/llms.txt`         | Resumo estruturado da empresa gerado usando `PUBLIC_SITE_URL`          | —                                     |

### Principais decisões técnicas

- **Zero React/UI frameworks**: HTML estático + Tailwind 4 (CSS crítico inline) + módulos TypeScript leves (`~6,8 kB` gzip de JS inicial).
- **Animações progressivas**: CSS Scroll-Driven Animations nativas (`animation-timeline: view()` / `scroll()`) com fallback via `IntersectionObserver`; `gsap` + `ScrollTrigger` carregados via `import()` dinâmico apenas no desktop ao se aproximar de `#equipamentos`; `lenis` opcional apenas em desktop não-touch no 1º scroll; suporte integral a `prefers-reduced-motion: reduce`.
- **Leads sem SDK pesado**: envio via `fetch` `POST` direto para `/rest/v1/clientes_nader` (timeout de 3,5 s + `keepalive: true`), com honeypot, rate-limit de 30 s por navegador e abertura garantida do WhatsApp pré-preenchido mesmo em caso de falha na API.
- **Fontes e ativos**: `Oswald` e `Inter` em WOFF2 variável (subset latino, `font-display: swap`, preload apenas dessas 2 fontes), logo vetorizado em SVG (688 B) e fotos reais da frota em AVIF/WebP com `srcset`.

---

## Desenvolvimento Local

```bash
# 1. Instalar dependências (Bun ou Node 22+)
bun install

# 2. Copiar variáveis de ambiente
cp .env.example .env

# 3. Rodar servidor de desenvolvimento
bun run dev

# 4. Validar tipagem, lint, formatação e build estático
bun run lint
bun run build
bun run preview
```

---

## Variáveis de Ambiente

Configure estas variáveis no `.env` local e no painel da **Vercel** (_Project Settings → Environment Variables_):

| Variável                    | Obrigatória | Exemplo / Descrição                                                                                                                                                                      |
| :-------------------------- | :---------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_SITE_URL`           |     Sim     | `https://www.naderengenharia.com.br` (ou `https://nader-engenharia.vercel.app` em staging). Define `canonical`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`, `llms.txt` e JSON-LD. |
| `PUBLIC_SUPABASE_URL`       |     Sim     | `https://SEU-PROJETO.supabase.co` — URL do projeto Supabase.                                                                                                                             |
| `PUBLIC_SUPABASE_ANON_KEY`  |     Sim     | Chave `anon` pública do Supabase (a tabela usa RLS permitindo apenas `INSERT` com `lgpd_consentimento = true`).                                                                          |
| `PUBLIC_GTM_ID`             | Recomendado | `GTM-XXXXXXX` — Container do Google Tag Manager (carregado apenas na 1ª interação ou após idle).                                                                                         |
| `PUBLIC_GA4_ID`             | Opcional\*  | `G-XXXXXXXXXX` — usado apenas como fallback direto via `gtag.js` caso `PUBLIC_GTM_ID` não esteja definido.                                                                               |
| `PUBLIC_GOOGLE_ADS_ID`      | Opcional\*  | `AW-XXXXXXXXXX` — ID de conversão do Google Ads (usado no fallback direto sem GTM).                                                                                                      |
| `PUBLIC_ADS_LABEL_FORM`     | Opcional\*  | Label da conversão de envio de formulário no Google Ads.                                                                                                                                 |
| `PUBLIC_ADS_LABEL_WHATSAPP` | Opcional\*  | Label da conversão de clique no WhatsApp no Google Ads.                                                                                                                                  |
| `PUBLIC_ADS_LABEL_PHONE`    | Opcional\*  | Label da conversão de clique no telefone no Google Ads.                                                                                                                                  |

> \* Quando `PUBLIC_GTM_ID` está configurado, recomenda-se gerenciar as tags de GA4 e Google Ads dentro do próprio GTM (guia abaixo) para evitar disparos duplicados.

---

## Banco de Dados (Supabase)

1. No painel do Supabase, acesse **SQL Editor → New query**.
2. Execute o conteúdo de [`supabase/schema.sql`](./supabase/schema.sql).
3. A política RLS criada (`Permitir envio publico de orcamento com LGPD`) autoriza apenas `INSERT` pela role `anon` quando `lgpd_consentimento = true`, mantendo `SELECT`/`UPDATE`/`DELETE` bloqueados publicamente.
4. Copie a **Project URL** e a **anon public key** em _Project Settings → API_ para `PUBLIC_SUPABASE_URL` e `PUBLIC_SUPABASE_ANON_KEY`.

---

## Deploy na Vercel

1. Importe o repositório `GustavoGroppo/locacao-nader` na Vercel.
2. Configurações do projeto (detectadas automaticamente):
   - **Framework Preset**: `Astro`
   - **Build Command**: `bun run build` (ou `npm run build`)
   - **Output Directory**: `dist`
3. Em **Settings → Environment Variables**, adicione todas as variáveis da tabela acima (para **Production** e, se desejar, **Preview** com `PUBLIC_SITE_URL` de homologação).
4. O arquivo [`vercel.json`](./vercel.json) já configura `cleanUrls: true`, headers de segurança (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) e cache imutável de 1 ano para `/fonts/*` e `/_astro/*`.
5. Ao trocar de domínio (ex.: de `nader-engenharia.vercel.app` para `www.naderengenharia.com.br`), basta atualizar `PUBLIC_SITE_URL` e fazer um **Redeploy** para atualizar `canonical`, `sitemap.xml`, `robots.txt`, `llms.txt` e Open Graph automaticamente.

---

## Passo a Passo no Google Tag Manager (GTM) — GA4, Google Ads e Consent Mode v2

O site já envia automaticamente o **Consent Mode v2** com estado padrão `denied` antes de qualquer tag, atualiza para `granted` via `CookieBanner`, carrega o container GTM de forma adiada (1ª interação ou idle) e empurra todos os eventos padronizados na `window.dataLayer`.

### 1. Ativar Visão Geral de Consentimento (Consent Mode v2)

1. No GTM, abra **Administrador → Configurações do contêiner**.
2. Marque **Ativar visão geral do consentimento** e salve.
3. Não crie uma tag de "consent default" no GTM — o `<head>` do site já executa `gtag("consent", "default", { ... denied })` antes do GTM carregar.

### 2. Criar Variáveis da Camada de Dados (Variáveis → Variáveis definidas pelo usuário → Nova → Variável da camada de dados)

Crie as seguintes variáveis (mesmo nome na camada de dados):

- `DLV - equipamento` → `equipamento`
- `DLV - origem` → `origem`
- `DLV - cidade` → `cidade`
- `DLV - variante_hero` → `variante_hero`
- `DLV - gclid` → `gclid`
- `DLV - tipo` → `tipo`
- `DLV - percent_scrolled` → `percent_scrolled`
- `DLV - items` → `items`

### 3. Criar Acionadores (Acionadores → Novo → Evento personalizado)

| Nome do Acionador       | Nome do Evento (exato) |
| :---------------------- | :--------------------- |
| `CE - generate_lead`    | `generate_lead`        |
| `CE - clique_whatsapp`  | `clique_whatsapp`      |
| `CE - clique_ligar`     | `clique_ligar`         |
| `CE - clique_cta_hero`  | `clique_cta_hero`      |
| `CE - clique_cta_final` | `clique_cta_final`     |
| `CE - scroll_depth`     | `scroll_depth`         |
| `CE - view_item_list`   | `view_item_list`       |

### 4. Criar Tags do Google Analytics 4 (GA4)

1. **Tag do Google (Configuração GA4)**:
   - Tipo: **Tag do Google**
   - ID da tag: seu `G-XXXXXXXXXX`
   - Acionamento: **Inicialização — Todas as páginas**
2. **Eventos GA4** (Tipo: **Google Analytics: evento do GA4**, usando o mesmo ID de métrica):
   - **`generate_lead`** → Acionador `CE - generate_lead` → Parâmetros: `equipamento`, `origem`, `cidade`, `variante_hero`, `gclid`
   - **`clique_whatsapp`** → Acionador `CE - clique_whatsapp` → Parâmetros: `equipamento`, `origem`, `variante_hero`
   - **`clique_ligar`** → Acionador `CE - clique_ligar` → Parâmetros: `origem`, `variante_hero`
   - **`clique_cta_hero`** → Acionador `CE - clique_cta_hero` → Parâmetro: `tipo`
   - **`clique_cta_final`** → Acionador `CE - clique_cta_final` → Parâmetro: `tipo`
   - **`scroll_depth`** → Acionador `CE - scroll_depth` → Parâmetro: `percent_scrolled`
   - **`view_item_list`** → Acionador `CE - view_item_list` → Parâmetros: `item_list_id` (`equipamentos_principais`), `items` (`{{DLV - items}}`)
3. No painel do **GA4** (_Administrador → Exibição de dados → Eventos chave / Conversões_), marque como **Evento chave**:
   - `generate_lead`
   - `clique_whatsapp`
   - `clique_ligar`

### 5. Criar Tags do Google Ads (Conversões)

1. **Vinculador de conversões (Conversion Linker)**:
   - Tipo: **Vinculador de conversões**
   - Acionamento: **Inicialização — Todas as páginas**
2. **Acompanhamento de conversões do Google Ads** (crie 3 tags com seu ID de conversão `AW-XXXXXXXXXX`):
   - **Ads — Conversão Formulário**: Rótulo do formulário (`PUBLIC_ADS_LABEL_FORM`) → Acionador `CE - generate_lead`
   - **Ads — Conversão WhatsApp**: Rótulo do WhatsApp (`PUBLIC_ADS_LABEL_WHATSAPP`) → Acionador `CE - clique_whatsapp`
   - **Ads — Conversão Ligação**: Rótulo de telefone (`PUBLIC_ADS_LABEL_PHONE`) → Acionador `CE - clique_ligar`
3. Em _Configurações avançadas → Configurações de consentimento_ de cada tag de Google Ads e GA4, confirme que o modo integrado de consentimento está ativo (`ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`).

### 6. Testar antes de publicar

1. Clique em **Visualizar (Preview)** no GTM apontando para a URL publicada (ex.: `/?utm_source=google&utm_medium=cpc&utm_term=munck&gclid=TESTE123`).
2. Na aba **Consent** do Tag Assistant, valide que o estado inicial é `denied` e muda para `granted` ao clicar em **Aceitar todos** no banner de cookies.
3. Role a página até 90% e verifique `view_item_list` e `scroll_depth` (`25`, `50`, `75`, `90`).
4. Envie um lead de teste no formulário e clique nos botões de WhatsApp/Ligar confirmando `generate_lead`, `clique_whatsapp`, `clique_ligar` e o registro na tabela `public.clientes_nader` do Supabase.
5. Publique o container no GTM.
