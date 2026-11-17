import { X, Shield, FileText, RotateCcw, Copyright } from "lucide-react";
import { COMPANY } from "@/data/company";

export type LegalDocType = "privacidade" | "termos" | "reembolso" | "direitos";

interface LegalModalProps {
  doc: LegalDocType | null;
  onSelectDoc: (doc: LegalDocType) => void;
  onClose: () => void;
}

const TABS: { id: LegalDocType; label: string; icon: React.ReactNode }[] = [
  { id: "privacidade", label: "Privacidade (LGPD)", icon: <Shield className="h-4 w-4" /> },
  { id: "termos", label: "Termos de Uso", icon: <FileText className="h-4 w-4" /> },
  { id: "reembolso", label: "Garantia e Cancelamento", icon: <RotateCcw className="h-4 w-4" /> },
  { id: "direitos", label: "Imagens e Marcas", icon: <Copyright className="h-4 w-4" /> },
];

export function LegalModal({ doc, onSelectDoc, onClose }: LegalModalProps) {
  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Documentos Legais e Segurança"
    >
      <div className="relative w-full max-w-3xl max-h-[88vh] flex flex-col bg-white text-ink rounded-2xl shadow-2xl overflow-hidden border border-black/10">
        {/* Header */}
        <div className="bg-[#0e0e0e] text-white px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-brand font-display">
              Transparência &amp; Conformidade Legal
            </span>
            <h3 className="font-display text-xl uppercase mt-0.5">{COMPANY.razaoSocial}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar documento legal"
            className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation tabs */}
        <div className="flex flex-wrap gap-1.5 px-6 py-3 bg-neutral-100 border-b border-neutral-200">
          {TABS.map((tab) => {
            const active = doc === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectDoc(tab.id)}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition cursor-pointer ${
                  active ? "bg-black text-white" : "bg-white text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto text-sm text-neutral-700 leading-relaxed space-y-4">
          {doc === "privacidade" && <PrivacidadeContent />}
          {doc === "termos" && <TermosContent />}
          {doc === "reembolso" && <ReembolsoContent />}
          {doc === "direitos" && <DireitosContent />}
        </div>

        <div className="px-6 py-3.5 bg-neutral-50 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
          <span>
            CNPJ: {COMPANY.cnpj} · {COMPANY.endereco}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="bg-black text-white font-display uppercase tracking-wider text-xs px-4 py-2 rounded-lg hover:bg-neutral-800 transition cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}

function PrivacidadeContent() {
  return (
    <>
      <h4 className="font-display text-lg text-ink uppercase">
        Política de Privacidade e Proteção de Dados (LGPD — Lei nº 13.709/2018)
      </h4>
      <p>
        A <strong>{COMPANY.razaoSocial}</strong> (CNPJ <strong>{COMPANY.cnpj}</strong>), sediada na{" "}
        {COMPANY.endereco}, atua como <strong>Controladora</strong> dos dados pessoais coletados
        neste site e reafirma seu compromisso com a transparência, segurança e privacidade das
        informações dos visitantes e clientes.
      </p>

      <h5 className="font-bold text-ink">1. Dados Coletados e Finalidade</h5>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          <strong>Dados fornecidos voluntariamente:</strong> Nome completo, número de
          WhatsApp/telefone, cidade da obra, equipamento de interesse e eventuais observações —
          coletados exclusivamente para elaborar orçamentos, verificar disponibilidade de frota e
          prestar atendimento comercial via WhatsApp ou ligação.
        </li>
        <li>
          <strong>Dados técnicos e de campanha:</strong> Parâmetros de origem de navegação (como{" "}
          <code>utm_source</code>, <code>utm_campaign</code>, <code>gclid</code>) e preferências de
          cookies, utilizados para mensuração estatística de anúncios e melhoria do atendimento.
        </li>
      </ul>

      <h5 className="font-bold text-ink">2. Base Legal e Consentimento</h5>
      <p>
        O tratamento de dados ocorre mediante <strong>consentimento expresso</strong> do titular
        (Art. 7º, I da LGPD), registrado no momento em que o usuário marca voluntariamente a caixa
        de aceite antes de enviar o formulário, e também para execução de procedimentos preliminares
        relacionados a contrato (Art. 7º, V).
      </p>

      <h5 className="font-bold text-ink">3. Armazenamento, Segurança e Compartilhamento</h5>
      <p>
        Os dados são transmitidos sob criptografia <strong>SSL/TLS (HTTPS)</strong> e armazenados em
        infraestrutura de banco de dados protegida por controle de acesso (Row Level Security). A{" "}
        {COMPANY.nomeFantasia} <strong>não vende, aluga ou comercializa</strong> dados pessoais com
        terceiros. O compartilhamento restringe-se exclusivamente a provedores de infraestrutura
        tecnológica e comunicação necessários à operação (como hospedagem, banco de dados e
        WhatsApp).
      </p>

      <h5 className="font-bold text-ink">4. Direitos do Titular e Contato (Encarregado / DPO)</h5>
      <p>
        A qualquer momento você pode solicitar confirmação de tratamento, acesso, correção,
        anonimização, revogação do consentimento ou eliminação dos seus dados enviando solicitação
        para: <strong>{COMPANY.email}</strong> ou pelo telefone{" "}
        <strong>{COMPANY.phoneDisplay}</strong>.
      </p>
    </>
  );
}

function TermosContent() {
  return (
    <>
      <h4 className="font-display text-lg text-ink uppercase">
        Termos de Uso e Condições Gerais de Locação
      </h4>
      <p>
        Ao navegar neste site ou solicitar uma cotação com a <strong>{COMPANY.razaoSocial}</strong>{" "}
        (CNPJ <strong>{COMPANY.cnpj}</strong>), o usuário concorda com os termos abaixo:
      </p>

      <h5 className="font-bold text-ink">1. Orçamentos e Transparência na Oferta</h5>
      <p>
        As solicitações enviadas pelo site configuram pedido de orçamento sem compromisso. Os
        valores finais dependem da confirmação do equipamento, modalidade (diária, semanal ou
        mensal), local de entrega/frete e inclusão ou não de operador certificado. Todas as
        condições comerciais e eventuais despesas logísticas são informadas previamente de forma
        clara na proposta formal, sem taxas ocultas, com emissão de Nota Fiscal.
      </p>

      <h5 className="font-bold text-ink">2. Reserva e Disponibilidade</h5>
      <p>
        A efetivação da reserva ocorre somente após aprovação do orçamento, confirmação de
        disponibilidade na agenda da frota, validação cadastral e assinatura/aceite do contrato
        específico de locação.
      </p>

      <h5 className="font-bold text-ink">3. Segurança Operacional e Responsabilidade em Obra</h5>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Equipamentos pesados que demandam operação técnica (como Caminhão Munck e
          Retroescavadeira) são disponibilizados com operadores certificados conforme norma{" "}
          <strong>NR-12</strong>, salvo pactuação contratual expressa distinta.
        </li>
        <li>
          O locatário é responsável por garantir condições seguras de acesso, solo
          firme/estabilizado, guarda e integridade dos equipamentos no canteiro durante o período
          locado.
        </li>
        <li>A entrega e a devolução são registradas mediante vistoria técnica de conferência.</li>
      </ul>

      <h5 className="font-bold text-ink">4. Responsabilidade pelo Conteúdo e Ofertas</h5>
      <p>
        Todas as informações institucionais, especificações de máquinas, disponibilidade operacional
        e condições comerciais exibidas neste site são de responsabilidade direta da controladora e
        prestadora dos serviços, <strong>{COMPANY.razaoSocial}</strong>.
      </p>
    </>
  );
}

function ReembolsoContent() {
  return (
    <>
      <h4 className="font-display text-lg text-ink uppercase">
        Política de Garantia Operacional, Cancelamento e Reembolso
      </h4>
      <p>
        Nosso objetivo é garantir que sua obra não pare e que todas as regras comerciais sejam
        justas e transparentes desde o primeiro contato.
      </p>

      <h5 className="font-bold text-ink">1. Garantia Técnica e Reposição</h5>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Todos os equipamentos passam por manutenção preventiva periódica antes do envio ao
          canteiro.
        </li>
        <li>
          Caso algum equipamento apresente falha técnica ou mecânica não decorrente de mau uso,
          sobrecarga ou operação inadequada pelo contratante, a {COMPANY.nomeFantasia} garante{" "}
          <strong>assistência técnica prioritária ou substituição ágil do equipamento</strong>, sem
          cobrança pelas horas/dias em que a máquina permanecer inoperante por falha técnica.
        </li>
      </ul>

      <h5 className="font-bold text-ink">2. Cancelamento Antes da Mobilização</h5>
      <p>
        Cancelamentos comunicados por escrito (WhatsApp ou e-mail oficial){" "}
        <strong>antes do início do deslocamento/frete</strong> da máquina ou equipamento da nossa
        base em Alumínio/SP possuem <strong>cancelamento gratuito</strong> e reembolso integral de
        eventual sinal antecipado em até 5 dias úteis.
      </p>

      <h5 className="font-bold text-ink">
        3. Cancelamento Após Mobilização ou Devolução Antecipada
      </h5>
      <p>
        Caso o cancelamento ocorra após a saída do caminhão/equipamento para a obra, ou haja
        devolução antecipada durante vigência contratual, serão descontados exclusivamente os custos
        efetivos de mobilização/frete e as diárias já disponibilizadas até o momento da comunicação,
        sendo eventual saldo remanescente devolvido integralmente via transferência/PIX ao titular
        pagador.
      </p>

      <h5 className="font-bold text-ink">4. Canal de Suporte e Cancelamentos</h5>
      <p>
        Solicitações de suporte ou cancelamento devem ser encaminhadas para{" "}
        <strong>{COMPANY.email}</strong> ou pelos contatos diretos {COMPANY.phoneDisplay} /{" "}
        {COMPANY.whatsappDisplay}.
      </p>
    </>
  );
}

function DireitosContent() {
  return (
    <>
      <h4 className="font-display text-lg text-ink uppercase">
        Direitos de Imagem, Fontes, Ícones e Uso de Marcas
      </h4>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Fotografias da Frota:</strong> As imagens dos caminhões munck, caminhão basculante
          e retroescavadeira exibidas no catálogo principal são fotografias reais e originais da
          frota própria da {COMPANY.razaoSocial}, autorizadas pela empresa para exibição comercial.
        </li>
        <li>
          <strong>Imagens Ilustrativas e de Estúdio:</strong> Demais imagens de equipamentos
          compactos e banner principal foram produzidas/licenciadas especificamente para uso
          comercial livre de royalties e sem marcas d'água de terceiros.
        </li>
        <li>
          <strong>Tipografia Livre:</strong> O site utiliza exclusivamente as famílias tipográficas{" "}
          <em>Oswald</em> e <em>Inter</em>, licenciadas sob a{" "}
          <strong>SIL Open Font License (OFL 1.1)</strong>, totalmente liberadas para uso comercial.
        </li>
        <li>
          <strong>Ícones:</strong> Os ícones de interface utilizam a biblioteca{" "}
          <em>Lucide Icons</em> (licença ISC) e vetores SVG próprios.
        </li>
        <li>
          <strong>Uso de Marcas:</strong> Não utilizamos logotipos de fabricantes, revendas ou
          terceiros como endosso comercial sem autorização. Eventuais detalhes visuais naturais em
          fotos reais da frota própria têm caráter meramente descritivo dos veículos pertencentes à
          empresa.
        </li>
      </ul>
    </>
  );
}
