import type { Metadata } from 'next';

import { LegalLayout, type LegalSection } from '@/components/shared/LegalLayout';
import { site } from '@/data/flash-content';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Regras de acesso e uso do site, do painel do RH e do aplicativo do colaborador da Flash Benefícios.',
  alternates: { canonical: '/termos-de-uso' },
};

const updatedAt = '30 de novembro de 2026';

const sections: LegalSection[] = [
  {
    id: 'aceitacao',
    title: '1. Aceitação',
    paragraphs: [
      `Estes Termos de Uso regulam o acesso ao site, ao painel do RH e ao aplicativo do colaborador da ${site.legalName}. Ao utilizar qualquer um desses canais, o usuário declara que leu e concorda com as condições abaixo.`,
      'A empresa contratante é responsável por garantir que seus colaboradores e administradores tenham ciência destes termos e das políticas internas aplicáveis ao uso dos benefícios.',
    ],
  },
  {
    id: 'servico',
    title: '2. Descrição do serviço',
    paragraphs: [
      'A Flash disponibiliza uma plataforma de benefícios flexíveis, gestão de despesas corporativas e programas de engajamento, incluindo emissão de cartões, painel administrativo, aplicativo do colaborador e relatórios de uso.',
      'A disponibilidade de categorias, limites e funcionalidades depende do plano contratado e do enquadramento da empresa. Informações comerciais no site não constituem oferta vinculante.',
    ],
  },
  {
    id: 'cadastro',
    title: '3. Cadastro e acesso',
    paragraphs: [
      'O acesso é pessoal e intransferível. O usuário deve manter credenciais em sigilo e comunicar imediatamente qualquer suspeita de uso indevido.',
      'A empresa contratante responde pela veracidade dos dados de cadastro enviados e por manter a lista de administradores atualizada.',
    ],
    bullets: [
      'É vedado compartilhar login, senha ou códigos de verificação.',
      'O administrador deve revogar acessos de colaboradores desligados.',
      'A Flash pode solicitar validações adicionais para proteger a conta.',
    ],
  },
  {
    id: 'uso-adequado',
    title: '4. Uso adequado',
    paragraphs: [
      'O usuário se compromete a utilizar a plataforma apenas para as finalidades previstas no contrato e na política da empresa contratante, respeitando a legislação aplicável.',
    ],
    bullets: [
      'Não utilizar o cartão para finalidade diversa da categoria contratada.',
      'Não tentar burlar limites, travas de MCC ou controles de segurança.',
      'Não inserir informações falsas em comprovantes ou solicitações.',
      'Não realizar engenharia reversa, varredura ou tentativa de acesso não autorizado.',
    ],
  },
  {
    id: 'beneficios-pat',
    title: '5. Benefícios e PAT',
    paragraphs: [
      'O enquadramento no Programa de Alimentação do Trabalhador é responsabilidade da empresa contratante, com orientação da Flash. O uso indevido do benefício pode descaracterizá-lo e gerar consequências fiscais e trabalhistas.',
      'A Flash mantém controles de categoria, segregação de saldos e trilha de auditoria, mas depende das informações e da política fornecidas pela empresa para configurar corretamente a operação.',
    ],
  },
  {
    id: 'propriedade-intelectual',
    title: '6. Propriedade intelectual',
    paragraphs: [
      'Marca, layout, textos, imagens, código e demais elementos da plataforma pertencem à Flash ou a seus licenciantes. É vedada a reprodução, distribuição ou modificação sem autorização escrita, salvo uso pessoal e não comercial do conteúdo público do site.',
    ],
  },
  {
    id: 'disponibilidade',
    title: '7. Disponibilidade e limitações',
    paragraphs: [
      'Buscamos manter a plataforma disponível de forma contínua, mas podem ocorrer manutenções programadas, falhas de terceiros ou eventos fora do nosso controle. Não garantimos operação ininterrupta ou livre de erros.',
      'Na máxima extensão permitida pela lei, a Flash não responde por lucros cessantes, perda de oportunidade ou danos indiretos decorrentes do uso da plataforma. Esta limitação não afasta responsabilidades que não possam ser excluídas por lei.',
    ],
  },
  {
    id: 'suspensao',
    title: '8. Suspensão e encerramento',
    paragraphs: [
      'Podemos suspender ou encerrar acessos em caso de violação destes termos, suspeita de fraude, determinação legal ou inadimplemento contratual. Sempre que possível, comunicamos a empresa contratante e indicamos o procedimento de regularização.',
    ],
  },
  {
    id: 'legislacao-foro',
    title: '9. Legislação e foro',
    paragraphs: [
      'Estes termos são regidos pelas leis brasileiras. Eventuais controvérsias serão submetidas ao foro da comarca de São Paulo, salvo disposição legal ou contratual em sentido diverso aplicável à relação de consumo.',
    ],
  },
  {
    id: 'contato',
    title: '10. Contato',
    paragraphs: [
      `Dúvidas sobre estes termos podem ser enviadas para ${site.email}. Solicitações relacionadas a dados pessoais devem ser direcionadas ao canal indicado na Política de Privacidade.`,
    ],
  },
];

export default function TermosPage() {
  return (
    <LegalLayout
      title="Termos de Uso"
      description="Acesso, responsabilidades e limites de uso da plataforma."
      updatedAt={updatedAt}
      breadcrumb="Termos de Uso"
      sections={sections}
      contactEmail={site.email}
    />
  );
}
