import type { Metadata } from 'next';

import { LegalLayout, type LegalSection } from '@/components/shared/LegalLayout';
import { site } from '@/data/flash-content';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Como a Flash Benefícios coleta, usa, compartilha e protege dados pessoais de empresas, colaboradores e visitantes do site.',
  alternates: { canonical: '/politica-de-privacidade' },
};

const updatedAt = '30 de novembro de 2026';

const sections: LegalSection[] = [
  {
    id: 'quem-somos',
    title: '1. Quem somos',
    paragraphs: [
      `${site.legalName}, com sede em ${site.location}, é controladora dos dados pessoais tratados neste site e operadora dos dados tratados na prestação dos serviços contratados por empresas clientes.`,
      'Esta política descreve o tratamento realizado no site institucional, no aplicativo do colaborador e no painel do RH. Ela não substitui o contrato de prestação de serviços nem os instrumentos de tratamento de dados firmados com cada empresa.',
    ],
  },
  {
    id: 'dados-coletados',
    title: '2. Dados que coletamos',
    paragraphs: [
      'Coletamos apenas os dados necessários para responder a uma solicitação comercial, operar o benefício ou cumprir uma obrigação legal. As categorias variam conforme o canal utilizado.',
    ],
    bullets: [
      'Dados de contato e identificação: nome, e-mail corporativo, telefone, empresa e cargo.',
      'Dados de cadastro: CPF, data de nascimento, matrícula, centro de custo e informações de elegibilidade ao benefício.',
      'Dados transacionais: valor, data, estabelecimento, categoria e comprovantes de compras realizadas com o cartão.',
      'Dados de navegação: endereço IP, tipo de dispositivo, páginas acessadas e cookies estritamente necessários.',
    ],
  },
  {
    id: 'finalidades',
    title: '3. Finalidades e bases legais',
    paragraphs: [
      'Tratamos dados pessoais para executar o contrato de prestação de serviços, cumprir obrigações legais e regulatórias, atender legítimo interesse na segurança da operação e, quando exigido, mediante consentimento do titular.',
      'O cadastro de colaboradores é realizado pela empresa contratante, que responde pela base legal aplicável ao vínculo de trabalho. A Flash atua conforme as instruções da controladora.',
    ],
  },
  {
    id: 'compartilhamento',
    title: '4. Compartilhamento',
    paragraphs: [
      'Compartilhamos dados com a rede credenciada e com instituições de pagamento apenas no necessário para autorizar e liquidar transações. Também podemos usar operadores de tecnologia, hospedagem e atendimento, sempre sob obrigações contratuais de confidencialidade e segurança.',
      'Não vendemos dados pessoais. Compartilhamentos com autoridades públicas ocorrem somente quando houver requisição legal, judicial ou administrativa fundamentada.',
    ],
  },
  {
    id: 'retencao',
    title: '5. Retenção',
    paragraphs: [
      'Mantemos os dados pelo prazo necessário ao cumprimento das finalidades, das obrigações fiscais e trabalhistas e dos prazos prescricionais aplicáveis. Encerrados os prazos, os dados são eliminados ou anonimizados de forma segura.',
      'Registros de acesso e trilhas de auditoria podem ser conservados por período superior para atender exigências regulatórias e de prevenção a fraude.',
    ],
  },
  {
    id: 'direitos',
    title: '6. Direitos do titular',
    paragraphs: [
      'A LGPD assegura ao titular o direito de confirmar a existência de tratamento, acessar os dados, corrigir informações incompletas ou desatualizadas, solicitar anonimização, bloqueamento ou eliminação, revogar consentimento e se opor a tratamentos específicos.',
      `As solicitações podem ser enviadas para ${site.email} ou para o canal do DPO indicado no site. Respondemos nos prazos legais e podemos solicitar informações adicionais para confirmar a identidade do solicitante.`,
    ],
  },
  {
    id: 'seguranca',
    title: '7. Segurança',
    paragraphs: [
      'Adotamos controles técnicos e administrativos para proteger os dados, incluindo acesso por perfil, criptografia em trânsito, monitoramento de eventos e trilha de auditoria. Nenhum ambiente é imune a incidentes; caso ocorra um incidente relevante, seguimos o plano de resposta e comunicação previsto na LGPD.',
    ],
  },
  {
    id: 'cookies',
    title: '8. Cookies',
    paragraphs: [
      'Utilizamos cookies estritamente necessários para o funcionamento do site e, quando aplicável, cookies de medição para entender o desempenho das páginas. O visitante pode gerenciar cookies nas configurações do navegador.',
    ],
  },
  {
    id: 'alteracoes-contato',
    title: '9. Alterações e contato',
    paragraphs: [
      'Esta política pode ser atualizada para refletir mudanças na operação ou na legislação. A versão vigente é sempre a publicada nesta página, com a data de atualização indicada no topo.',
      `Para exercer direitos ou esclarecer dúvidas, fale com ${site.email} ou com o encarregado de proteção de dados pelo e-mail privacidade@${site.domain}.`,
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <LegalLayout
      title="Política de Privacidade"
      description="Dados tratados, finalidades e canais do titular."
      updatedAt={updatedAt}
      breadcrumb="Política de Privacidade"
      sections={sections}
      contactEmail={`privacidade@${site.domain}`}
    />
  );
}
