import type {
  BenefitCategory,
  CaseStudy,
  ComparisonRow,
  ComplianceLaw,
  FaqItem,
  Feature,
  FooterColumn,
  LoginLink,
  MegaMenu,
  Metric,
  Pillar,
  SpotlightRule,
} from './types';

export * from './blog-content';
export type * from './types';

export const site = {
  name: 'Flash Benefícios',
  legalName: 'Flash Benefícios S.A.',
  domain: 'flashapp.com.br',
  url: 'https://flashapp.com.br',
  tagline:
    'Benefícios, despesas e pessoas em uma única plataforma.',
  description:
    'Centralize VR, VA, mobilidade, despesas corporativas e premiações em um cartão Visa. Adequado ao PAT, com gestão simples para o RH, liberdade real para o colaborador e sem taxas de envio, emissão, manutenção e reemissão.',
  email: 'contato@flashapp.com.br',
  commercialEmail: 'comercial@flashapp.com.br',
  location: 'São Paulo, Brasil',
  supportHours: 'Segunda a sexta, das 8h às 19h',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/flash-beneficios' },
    { label: 'Instagram', href: 'https://www.instagram.com/flashbeneficios' },
    { label: 'YouTube', href: 'https://www.youtube.com/@flashbeneficios' },
  ],
};

export const megaMenus: MegaMenu[] = [
  {
    id: 'solucoes',
    label: 'Soluções',
    href: '/beneficios',
    columns: [
      {
        title: 'Plataforma',
        items: [
          {
            label: 'Benefícios Flexíveis',
            description: 'VR, VA, home office, saúde, educação e mobilidade.',
            href: '/beneficios',
            icon: 'wallet',
          },
          {
            label: 'Gestão de Despesas',
            description: 'Cartão corporativo, políticas e conciliação em tempo real.',
            href: '/despesas',
            icon: 'receipt',
          },
          {
            label: 'Pessoas & Engajamento',
            description: 'Premiações, clima e comunicação interna.',
            href: '/pessoas',
            icon: 'users',
          },
        ],
      },
      {
        title: 'Para decidir melhor',
        items: [
          {
            label: 'Calculadora PAT',
            description: 'Estime a economia e as horas devolvidas ao RH.',
            href: '/calculadora-pat',
            icon: 'calculator',
            badge: 'Nova',
          },
          {
            label: 'Segurança jurídica',
            description: 'Como a Flash trata PAT, MCC e segregação fiscal.',
            href: '/seguranca-juridica',
            icon: 'shield',
          },
        ],
      },
    ],
    footnote: 'Cartão Visa físico e virtual, com aceitação em mais de 12 milhões de locais.',
  },
  {
    id: 'empresas',
    label: 'Para Empresas',
    href: '/#proposta',
    columns: [
      {
        title: 'Por porte',
        items: [
          {
            label: '1 a 30 colaboradores',
            description: 'Implantação enxuta, sem taxa de adesão e com cartão virtual imediato.',
            href: '/#proposta',
            icon: 'building',
          },
          {
            label: '31 a 100 colaboradores',
            description: 'Governança de benefícios e integração com a folha.',
            href: '/#proposta',
            icon: 'building',
          },
          {
            label: '101 a 500 colaboradores',
            description: 'Múltiplos centros de custo e relatórios por área.',
            href: '/#proposta',
            icon: 'building',
          },
          {
            label: '+500 colaboradores',
            description: 'Operação assistida, SLA dedicado e integrações sob medida.',
            href: '/#proposta',
            icon: 'building',
          },
        ],
      },
      {
        title: 'Prova e conteúdo',
        items: [
          {
            label: 'Cases de clientes',
            description: 'Resultados de RH em tecnologia, indústria, varejo e serviços.',
            href: '/#cases',
            icon: 'trending',
          },
          {
            label: 'Perguntas frequentes',
            description: 'Respostas diretas sobre cartão, PAT, custos e prazos.',
            href: '/#faq',
            icon: 'help',
          },
          {
            label: 'Blog Flash',
            description: 'Gestão de pessoas, legislação e rotinas de RH.',
            href: '/blog',
            icon: 'book',
          },
        ],
      },
    ],
  },
  {
    id: 'seguranca',
    label: 'Segurança PAT',
    href: '/seguranca-juridica',
    columns: [
      {
        title: 'Conformidade',
        items: [
          {
            label: 'Regras do PAT',
            description: 'O que a legislação exige e como a Flash aplica na prática.',
            href: '/seguranca-juridica#pat',
            icon: 'shield',
          },
          {
            label: 'Lei 14.442/22',
            description: 'Benefícios de alimentação e transporte no contrato de trabalho.',
            href: '/seguranca-juridica#leis',
            icon: 'scale',
          },
          {
            label: 'Decreto 10.854/21',
            description: 'Regulamento da reforma trabalhista e boas práticas de PAT.',
            href: '/seguranca-juridica#leis',
            icon: 'scale',
          },
        ],
      },
      {
        title: 'Controles técnicos',
        items: [
          {
            label: 'Trava por MCC',
            description: 'Bloqueio de estabelecimentos incompatíveis com a categoria.',
            href: '/seguranca-juridica#controles',
            icon: 'lock',
          },
          {
            label: 'Segregação fiscal',
            description: 'Saldos separados por natureza para prestação de contas.',
            href: '/seguranca-juridica#controles',
            icon: 'layers',
          },
          {
            label: 'Proteção trabalhista',
            description: 'Uso correto do benefício reduz exposição a encargos.',
            href: '/seguranca-juridica#controles',
            icon: 'gavel',
          },
        ],
      },
    ],
  },
  {
    id: 'conteudos',
    label: 'Conteúdos',
    href: '/blog',
    columns: [
      {
        title: 'Aprenda',
        items: [
          {
            label: 'Blog',
            description: 'Artigos práticos para quem cuida de gente e de custos.',
            href: '/blog',
            icon: 'book',
          },
          {
            label: 'Cases',
            description: 'O que mudou na rotina de RH de quem já usa a Flash.',
            href: '/#cases',
            icon: 'trending',
          },
          {
            label: 'Calculadora PAT',
            description: 'Simule economia fiscal e horas economizadas.',
            href: '/calculadora-pat',
            icon: 'calculator',
          },
          {
            label: 'Central de dúvidas',
            description: 'As perguntas que mais chegam ao time comercial.',
            href: '/#faq',
            icon: 'help',
          },
        ],
      },
    ],
  },
];

export const loginLinks: LoginLink[] = [
  {
    label: 'Acesso RH',
    description: 'Painel de gestão, pedidos, saldos e relatórios.',
    href: 'https://app.flashapp.com.br',
  },
  {
    label: 'Acesso Colaborador',
    description: 'App Flash para consultar saldo e usar o cartão.',
    href: 'https://app.flashapp.com.br/colaborador',
  },
  {
    label: 'Rede Credenciada',
    description: 'Consulta de estabelecimentos e credenciamento.',
    href: 'https://flashapp.com.br/rede-credenciada',
  },
];

export const hero = {
  badge: 'Plataforma gratuita de RH • 100% conforme o PAT',
  title: 'Benefícios, despesas e pessoas em um só lugar.',
  highlightPhrase: 'em um só lugar.',
  subtitle:
    'A plataforma gratuita de RH com cartão Visa aceito em 12 milhões de locais, 100% adequada ao PAT e sem taxas.',
  primaryCta: 'Contrate grátis',
  secondaryCta: 'Simular economia no RH',
  trustPoints: [
    'Taxa zero de manutenção',
    'Bandeira Visa (12 mi de locais)',
    'Segurança jurídica PAT',
  ],
  card: {
    holder: 'MARINA ALBUQUERQUE',
    last4: '4821',
    expiry: '08/29',
  },
};

export const metrics: Metric[] = [
  {
    value: 30,
    prefix: '+',
    suffix: ' mil',
    label: 'empresas',
    detail: 'De startups a operações com milhares de colaboradores.',
  },
  {
    value: 1.5,
    decimals: 1,
    prefix: '+',
    suffix: ' milhão',
    label: 'de colaboradores',
    detail: 'Usando o cartão e o app Flash todos os meses.',
  },
  {
    value: 12,
    suffix: ' milhões',
    label: 'de locais Visa',
    detail: 'Aceitação no Brasil e no exterior.',
  },
  {
    value: 0,
    display: 'Taxa zero',
    label: 'de manutenção',
    detail: 'Sem adesão, envio, emissão ou reemissão.',
  },
];

export const clientLogos = [
  { name: 'Nexa', color: '#FF2E7E' },
  { name: 'Ferrolar', color: '#3B82F6' },
  { name: 'Bem Viver', color: '#10B981' },
  { name: 'Orbe', color: '#8B5CF6' },
  { name: 'Prisma', color: '#F59E0B' },
  { name: 'Lumina', color: '#06B6D4' },
  { name: 'Aurora', color: '#E01E68' },
  { name: 'Vetor', color: '#0F172A' },
];

export const benefitCategories: BenefitCategory[] = [
  {
    id: 'refeicao',
    label: 'Refeição',
    amount: 850,
    color: '#FF2E7E',
    tint: '#FFF0F6',
    icon: 'utensils',
    description:
      'Para o almoço de todo dia, com aceitação em restaurantes, padarias e delivery.',
    merchants: ['iFood', 'Madero', 'Padaria Real', 'Restaurantes da rede'],
    transactions: [
      { merchant: 'iFood', amount: 48.9, when: 'Hoje, 12:41', kind: 'Almoço' },
      { merchant: 'Padaria Real', amount: 18.5, when: 'Ontem, 08:12', kind: 'Café' },
      { merchant: 'Madero', amount: 76, when: '12 nov, 13:05', kind: 'Almoço' },
    ],
  },
  {
    id: 'alimentacao',
    label: 'Alimentação',
    amount: 650,
    color: '#10B981',
    tint: '#ECFDF5',
    icon: 'shopping-basket',
    description:
      'Para a compra do mês no supermercado, hortifruti e lojas de conveniência.',
    merchants: ['Carrefour', 'Assaí', 'Hortifruti', 'Mercados locais'],
    transactions: [
      { merchant: 'Carrefour', amount: 214.3, when: 'Hoje, 18:22', kind: 'Mercado' },
      { merchant: 'Hortifruti', amount: 62.9, when: '14 nov, 10:44', kind: 'Feira' },
      { merchant: 'Assaí', amount: 88.45, when: '09 nov, 19:02', kind: 'Mercado' },
    ],
  },
  {
    id: 'mobilidade',
    label: 'Mobilidade',
    amount: 300,
    color: '#3B82F6',
    tint: '#EFF6FF',
    icon: 'car-front',
    description:
      'Deslocamento urbano, combustível e estacionamento para o dia a dia.',
    merchants: ['Uber', '99', 'Posto Shell', 'Estacionamentos'],
    transactions: [
      { merchant: 'Uber', amount: 32.9, when: 'Hoje, 09:07', kind: 'Corrida' },
      { merchant: '99', amount: 24.7, when: '13 nov, 19:31', kind: 'Corrida' },
      { merchant: 'Posto Shell', amount: 120, when: '08 nov, 07:58', kind: 'Combustível' },
    ],
  },
  {
    id: 'cultura',
    label: 'Cultura',
    amount: 150,
    color: '#8B5CF6',
    tint: '#F5F3FF',
    icon: 'clapperboard',
    description:
      'Cinema, streaming, livros e experiências que fazem parte da vida fora do trabalho.',
    merchants: ['Cinemark', 'Spotify', 'Livraria Cultura', 'Teatros'],
    transactions: [
      { merchant: 'Spotify', amount: 21.9, when: 'Hoje, 06:00', kind: 'Streaming' },
      { merchant: 'Cinemark', amount: 42, when: '15 nov, 20:10', kind: 'Cinema' },
      { merchant: 'Livraria Cultura', amount: 59.9, when: '10 nov, 16:25', kind: 'Livros' },
    ],
  },
  {
    id: 'livre',
    label: 'Saldo Livre',
    amount: 250,
    color: '#F59E0B',
    tint: '#FFFBEB',
    icon: 'sparkles',
    description:
      'Premiações e valores flexíveis sem natureza salarial, usados onde fizer sentido.',
    merchants: ['Drogasil', 'Amazon', 'Smart Fit', 'Farmácias'],
    transactions: [
      { merchant: 'Drogasil', amount: 37.8, when: 'Hoje, 15:36', kind: 'Farmácia' },
      { merchant: 'Amazon', amount: 89.9, when: '11 nov, 21:14', kind: 'Compra' },
      { merchant: 'Smart Fit', amount: 99.9, when: '05 nov, 07:20', kind: 'Academia' },
    ],
  },
];

export const pillars: Pillar[] = [
  {
    id: 'beneficios',
    tab: 'Benefícios Flexíveis',
    eyebrow: 'Pilar 01',
    title: 'Um cartão. Sete saldos. A regra certa para cada uso.',
    description:
      'Sete categorias no mesmo cartão Visa, com saldo e regra por uso.',
    accent: '#FF2E7E',
    tint: '#FFF0F6',
    bullets: [
      {
        title: 'Cartão físico e virtual',
        description: 'Virtual na hora; físico em até 7 dias.',
        icon: 'credit-card',
      },
      {
        title: 'Carteira digital',
        description: 'Apple Pay e Google Pay por aproximação.',
        icon: 'smartphone',
      },
      {
        title: 'Saldos por categoria',
        description: 'Limites separados por natureza do benefício.',
        icon: 'layers',
      },
      {
        title: 'Integração com a folha',
        description: 'Arquivos e APIs para os principais sistemas.',
        icon: 'plug',
      },
    ],
    stats: [
      { label: 'categorias de benefício', value: '7' },
      { label: 'adesão média em 90 dias', value: '92%' },
      { label: 'locais Visa aceitos', value: '+12 mi' },
    ],
  },
  {
    id: 'despesas',
    tab: 'Gestão de Despesas',
    eyebrow: 'Pilar 02',
    title: 'O fim do reembolso manual e da planilha.',
    description:
      'Política, limite e comprovante no mesmo fluxo, em tempo real.',
    accent: '#3B82F6',
    tint: '#EFF6FF',
    bullets: [
      {
        title: 'Limites por política',
        description: 'Valor por área, cargo, viagem ou projeto.',
        icon: 'sliders-horizontal',
      },
      {
        title: 'Comprovante por OCR',
        description: 'Foto do recibo vira dado estruturado.',
        icon: 'scan-line',
      },
      {
        title: 'Conciliação contínua',
        description: 'Lançamentos classificados para o ERP.',
        icon: 'refresh-cw',
      },
      {
        title: 'Aprovação em fluxo',
        description: 'Alçadas antes ou depois da compra.',
        icon: 'check-check',
      },
    ],
    stats: [
      { label: 'menos tempo em reembolso', value: '-71%' },
      { label: 'despesas conciliadas no mês', value: '98%' },
      { label: 'visibilidade por centro de custo', value: '100%' },
    ],
  },
  {
    id: 'pessoas',
    tab: 'Pessoas & Engajamento',
    eyebrow: 'Pilar 03',
    title: 'Reconhecimento que cabe no orçamento.',
    description:
      'Premiação, clima e comunicação no app que o time já usa.',
    accent: '#8B5CF6',
    tint: '#F5F3FF',
    bullets: [
      {
        title: 'Premiação com saldo',
        description: 'Créditos flexíveis para entregas e tempo de casa.',
        icon: 'award',
      },
      {
        title: 'Pesquisas de clima',
        description: 'Pulsos rápidos com leitura por área.',
        icon: 'bar-chart-3',
      },
      {
        title: 'Comunicação interna',
        description: 'Avisos segmentados por time ou unidade.',
        icon: 'megaphone',
      },
      {
        title: 'Clube de descontos',
        description: 'Vantagens em parceiros sem custo extra.',
        icon: 'tag',
      },
    ],
    stats: [
      { label: 'colaboradores reconhecidos', value: '+180 mil' },
      { label: 'adesão a campanhas', value: '76%' },
      { label: 'economia em parceiros', value: 'até 40%' },
    ],
  },
];

export const patRules: SpotlightRule[] = [
  {
    title: 'Trava inteligente por MCC',
    description: 'Bloqueio por MCC no momento da compra.',
    detail: 'Refeição não passa em posto, por exemplo.',
    icon: 'lock',
    tag: 'Autorização',
  },
  {
    title: 'Segregação fiscal dos saldos',
    description: 'Saldos separados por natureza do benefício.',
    detail: 'Relatórios mensais prontos para auditoria.',
    icon: 'layers',
    tag: 'Prestação de contas',
  },
  {
    title: 'Proteção contra encargos',
    description: 'Uso correto evita encargos trabalhistas.',
    detail: 'Enquadramento e documentação organizados.',
    icon: 'shield-check',
    tag: 'Jurídico',
  },
];

export const complianceLaws: ComplianceLaw[] = [
  {
    code: 'Lei 14.442/22',
    title: 'Benefícios de alimentação no contrato',
    description: 'Alimentação sem natureza salarial, com regras claras.',
  },
  {
    code: 'Decreto 10.854/21',
    title: 'Regulamento e boas práticas',
    description: 'Regras do PAT: inscrição, prazos e prestação de contas.',
  },
  {
    code: 'PAT',
    title: 'Programa de Alimentação do Trabalhador',
    description: 'Incentivo fiscal para alimentação adequada.',
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    criterion: 'Aceitação no dia a dia',
    flash: 'Visa aceito em 12 milhões de locais.',
    traditional: 'Rede restrita ao arranjo de cada operador.',
  },
  {
    criterion: 'Gestão de saldos',
    flash: 'Categorias separadas e extrato em tempo real.',
    traditional: 'Planilhas e conferência manual por lote.',
  },
  {
    criterion: 'Conformidade PAT',
    flash: 'Trava por MCC e documentação para auditoria.',
    traditional: 'Regras verificadas caso a caso.',
  },
  {
    criterion: 'Rotina do RH',
    flash: 'Pedidos e relatórios em um painel único.',
    traditional: 'Vários fornecedores e solicitações por e-mail.',
  },
  {
    criterion: 'Experiência do colaborador',
    flash: 'App com saldo, extrato e cartão virtual.',
    traditional: 'Consulta limitada e sem visão consolidada.',
  },
  {
    criterion: 'Conciliação e prestação de contas',
    flash: 'Relatórios por centro de custo para o ERP.',
    traditional: 'Fechamento manual sujeito a divergência.',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'nexa',
    company: 'Nexa Tecnologia',
    segment: 'Tecnologia',
    monogram: 'NX',
    accent: '#FF2E7E',
    quote:
      'Concentramos sete fornecedores em um só. O time de People ganhou tempo para cuidar de gente, não de planilha.',
    author: 'Marina Prado',
    role: 'Head de People',
    employees: '620 colaboradores',
    solution: 'Benefícios Flexíveis + Pessoas',
    metrics: [
      { value: '92%', label: 'de adesão em 90 dias' },
      { value: '38h', label: 'economizadas por mês' },
      { value: '4,8/5', label: 'de satisfação interna' },
    ],
  },
  {
    id: 'orbe',
    company: 'Orbe Digital',
    segment: 'Tecnologia',
    monogram: 'OR',
    accent: '#3B82F6',
    quote:
      'A conciliação deixou de ser um evento mensal. O financeiro acompanha a despesa no dia em que ela acontece.',
    author: 'Rafael Nunes',
    role: 'CFO',
    employees: '180 colaboradores',
    solution: 'Flash Expense',
    metrics: [
      { value: '-71%', label: 'no tempo de reembolso' },
      { value: '98%', label: 'das despesas conciliadas' },
      { value: '12 dias', label: 'para implantar' },
    ],
  },
  {
    id: 'ferrolar',
    company: 'Grupo Ferrolar',
    segment: 'Indústria',
    monogram: 'FL',
    accent: '#10B981',
    quote:
      'Com três unidades e turnos diferentes, precisávamos de regra clara. A segregação por categoria resolveu a auditoria.',
    author: 'Cláudia Menezes',
    role: 'Gerente de RH',
    employees: '2.400 colaboradores',
    solution: 'Benefícios Flexíveis + Expense',
    metrics: [
      { value: '3', label: 'unidades em uma conta' },
      { value: '0', label: 'apontamentos na auditoria' },
      { value: 'R$ 41 mil', label: 'economizados no ano' },
    ],
  },
  {
    id: 'aurora',
    company: 'Aurora Alimentos',
    segment: 'Indústria',
    monogram: 'AU',
    accent: '#F59E0B',
    quote:
      'O colaborador passou a entender o próprio benefício. Reduzimos chamados de suporte em quase metade.',
    author: 'Eduardo Salles',
    role: 'Diretor de Gente',
    employees: '1.150 colaboradores',
    solution: 'Benefícios Flexíveis',
    metrics: [
      { value: '-46%', label: 'nos chamados de suporte' },
      { value: '88%', label: 'de uso do app' },
      { value: '7 dias', label: 'para o cartão chegar' },
    ],
  },
  {
    id: 'bemviver',
    company: 'Rede Bem Viver',
    segment: 'Varejo & Serviços',
    monogram: 'BV',
    accent: '#8B5CF6',
    quote:
      'Contratamos em janeiro e já rodamos a primeira campanha de reconhecimento em fevereiro. Sem projeto de seis meses.',
    author: 'Patrícia Lima',
    role: 'Diretora de RH',
    employees: '840 colaboradores',
    solution: 'Plataforma completa',
    metrics: [
      { value: '76%', label: 'de adesão à campanha' },
      { value: '2x', label: 'mais reconhecimentos' },
      { value: '30 dias', label: 'para o primeiro ciclo' },
    ],
  },
  {
    id: 'prisma',
    company: 'Prisma Serviços',
    segment: 'Varejo & Serviços',
    monogram: 'PR',
    accent: '#06B6D4',
    quote:
      'Antes tínhamos cartão e vale em fornecedores diferentes. Hoje é uma conta, um relatório e um time de suporte.',
    author: 'Thiago Barros',
    role: 'Coordenador de Administração',
    employees: '310 colaboradores',
    solution: 'Benefícios Flexíveis + Expense',
    metrics: [
      { value: '1', label: 'fornecedor para gerenciar' },
      { value: '+18%', label: 'de uso do benefício' },
      { value: '9h', label: 'economizadas por semana' },
    ],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: 'O cartão Flash é Visa?',
    answer:
      'Sim. O cartão Flash é emitido com a bandeira Visa, aceito em mais de 12 milhões de locais no Brasil e no exterior, além de estar habilitado para Apple Pay e Google Pay.',
    category: 'Cartão',
  },
  {
    question: 'Como a Flash garante as regras do PAT?',
    answer:
      'A plataforma valida o Merchant Category Code (MCC) na autorização de cada compra, mantém os saldos separados por natureza e gera relatórios de prestação de contas. O enquadramento segue a Lei 14.442/22, o Decreto 10.854/21 e as regras do Programa de Alimentação do Trabalhador.',
    category: 'PAT',
  },
  {
    question: 'Posso transferir saldo entre categorias?',
    answer:
      'Saldos com natureza PAT, como refeição e alimentação, não podem ser transferidos entre si nem convertidos em dinheiro. Já os valores de premiação e saldo livre seguem a política definida pela empresa.',
    category: 'PAT',
  },
  {
    question: 'Qual é o prazo de entrega do cartão?',
    answer:
      'O cartão virtual é liberado imediatamente após a adesão. O cartão físico é produzido e enviado em até 7 dias úteis para o endereço cadastrado.',
    category: 'Cartão',
  },
  {
    question: 'O cartão virtual funciona em carteiras digitais?',
    answer:
      'Sim. O cartão virtual pode ser incluído em Apple Pay e Google Pay e usado por aproximação em maquininhas compatíveis.',
    category: 'Cartão',
  },
  {
    question: 'Quanto custa implantar a Flash?',
    answer:
      'Sem taxas de envio, emissão, manutenção e reemissão. O modelo é definido conforme o porte da empresa, o número de colaboradores e as soluções contratadas, e a proposta é enviada com todos os valores detalhados.',
    category: 'Implantação',
  },
  {
    question: 'Como funciona o suporte?',
    answer:
      'O RH conta com atendimento dedicado por e-mail e telefone, além de um time de implantação nos primeiros ciclos. Colaboradores têm suporte pelo app e pela central de ajuda.',
    category: 'Gestão',
  },
  {
    question: 'O que é MCC e por que ele importa?',
    answer:
      'MCC é o Merchant Category Code, código que classifica o tipo de estabelecimento em cada compra. Ele permite bloquear usos incompatíveis com a categoria do benefício, protegendo a empresa e o colaborador.',
    category: 'PAT',
  },
  {
    question: 'A Flash atende empresas de qualquer porte?',
    answer:
      'Sim. A operação vai de equipes com poucas dezenas de colaboradores a empresas com milhares de pessoas, com regras, centros de custo e integrações proporcionais ao porte.',
    category: 'Implantação',
  },
  {
    question: 'Como é feita a prestação de contas?',
    answer:
      'Todo mês a Flash disponibiliza relatórios por categoria, centro de custo e colaborador, com exportação em CSV e integração com o ERP. O material serve para a auditoria interna e para a comprovação exigida pelo PAT.',
    category: 'Gestão',
  },
  {
    question: 'O benefício pode substituir parte do salário?',
    answer:
      'Não. O benefício tem finalidade específica e não pode ser usado como substituto de salário ou de verbas trabalhistas. A Flash orienta o enquadramento correto de cada valor.',
    category: 'PAT',
  },
  {
    question: 'Como começa a implantação?',
    answer:
      'Depois da proposta, o time de implantação valida o cadastro da empresa, define as categorias e limites, importa os colaboradores e libera os cartões virtuais. A maioria das operações entra no ar em até 15 dias.',
    category: 'Implantação',
  },
];

export const proposalSizes = [
  '1 a 30 colaboradores',
  '31 a 100 colaboradores',
  '101 a 500 colaboradores',
  '+500 colaboradores',
] as const;

export const proposalSolutions = [
  'Benefícios Flexíveis',
  'Gestão de Despesas (Flash Expense)',
  'Pessoas & Engajamento',
  'Plataforma completa',
  'Ainda estou avaliando',
] as const;

export const calculatorConfig = {
  employees: { min: 10, max: 5000, step: 10, default: 300 },
  average: { min: 200, max: 2500, step: 50, default: 750 },
  hoursPerEmployee: 0.4,
  taxSavingsRate: 0.15,
  adminSavingsPerEmployee: 18,
};

export const footerColumns: FooterColumn[] = [
  {
    title: 'Soluções',
    links: [
      { label: 'Benefícios Flexíveis', href: '/beneficios' },
      { label: 'Gestão de Despesas', href: '/despesas' },
      { label: 'Pessoas & Engajamento', href: '/pessoas' },
      { label: 'Calculadora PAT', href: '/calculadora-pat' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Segurança jurídica', href: '/seguranca-juridica' },
      { label: 'Cases de clientes', href: '/#cases' },
      { label: 'Perguntas frequentes', href: '/#faq' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Acessos',
    links: [
      { label: 'Painel do RH', href: 'https://app.flashapp.com.br' },
      { label: 'App do colaborador', href: 'https://app.flashapp.com.br/colaborador' },
      { label: 'Rede credenciada', href: 'https://flashapp.com.br/rede-credenciada' },
      { label: 'Fale com o comercial', href: '/#proposta' },
    ],
  },
  {
    title: 'Institucional',
    links: [
      { label: 'Sobre a Flash', href: '/' },
      { label: 'Trabalhe com a gente', href: 'https://www.linkedin.com/company/flash-beneficios/jobs' },
      { label: 'Privacidade e LGPD', href: '/politica-de-privacidade' },
      { label: 'Termos de uso', href: '/termos-de-uso' },
    ],
  },
];

export const pageCopy = {
  beneficios: {
    eyebrow: 'Benefícios Flexíveis',
    title: 'O cartão que acompanha a rotina real de quem trabalha com você.',
    description:
      'Sete categorias no cartão Visa, com regra, limite e rastro fiscal para o RH.',
    stats: [
      { value: '7', label: 'categorias de benefício' },
      { value: '+2 mi', label: 'estabelecimentos aceitos' },
      { value: '7 dias', label: 'para o cartão físico' },
    ],
  },
  despesas: {
    eyebrow: 'Flash Expense',
    title: 'Despesa corporativa com política, comprovante e conciliação no mesmo fluxo.',
    description:
      'Política no cartão, recibo por OCR e conciliação em tempo real.',
    stats: [
      { value: '-71%', label: 'no tempo de reembolso' },
      { value: '98%', label: 'de conciliação automática' },
      { value: '100%', label: 'de visibilidade por área' },
    ],
  },
  pessoas: {
    eyebrow: 'Pessoas & Engajamento',
    title: 'Reconhecimento, clima e comunicação no mesmo lugar em que o colaborador já vive.',
    description:
      'Premiação, clima e comunicação no app que o colaborador já usa.',
    stats: [
      { value: '+180 mil', label: 'colaboradores reconhecidos' },
      { value: '76%', label: 'de adesão a campanhas' },
      { value: 'até 40%', label: 'de desconto no clube' },
    ],
  },
  seguranca: {
    eyebrow: 'Segurança Jurídica',
    title: 'Benefício bem enquadrado protege a empresa.',
    description:
      'PAT, MCC e saldos segregados com documentação pronta para auditoria.',
    stats: [
      { value: '3', label: 'camadas de controle' },
      { value: '100%', label: 'dos saldos segregados' },
      { value: 'MCC', label: 'validado na autorização' },
    ],
  },
  calculadora: {
    eyebrow: 'Calculadora PAT',
    title: 'Quanto o seu RH ganha ao trocar o processo manual?',
    description:
      'Ajuste equipe e valor médio. A estimativa cruza horas, PAT e retrabalho.',
    stats: [
      { value: '0,4h', label: 'economizadas por colaborador/mês' },
      { value: '15%', label: 'de economia fiscal estimada' },
      { value: '15 dias', label: 'média de implantação' },
    ],
  },
};

export const benefitsDetail: Feature[] = [
  {
    title: 'Refeição',
    description: 'Almoço em restaurantes, padarias e delivery.',
    icon: 'utensils',
  },
  {
    title: 'Alimentação',
    description: 'Supermercados, hortifruti e lojas de conveniência.',
    icon: 'shopping-basket',
  },
  {
    title: 'Home office',
    description: 'Internet, energia e equipamentos para o home office.',
    icon: 'home',
  },
  {
    title: 'Saúde',
    description: 'Planos, farmácias e bem-estar com coparticipação.',
    icon: 'heart-pulse',
  },
  {
    title: 'Educação',
    description: 'Cursos, graduação e certificações por elegibilidade.',
    icon: 'graduation-cap',
  },
  {
    title: 'Mobilidade',
    description: 'Transporte, aplicativos, combustível e estacionamento.',
    icon: 'car-front',
  },
  {
    title: 'Combustível',
    description: 'Abastecimento credenciado com limite por veículo.',
    icon: 'fuel',
  },
];

export const benefitsSteps = [
  {
    title: 'Diagnóstico da operação',
    description: 'Mapeamos categorias, fornecedores, política e sistemas.',
  },
  {
    title: 'Configuração da carteira',
    description: 'Definimos saldos, limites e centros de custo.',
  },
  {
    title: 'Importação e adesão',
    description: 'Colaboradores importados e cartão virtual liberado.',
  },
  {
    title: 'Ativação e acompanhamento',
    description: 'Cartão físico em até 7 dias e adesão em tempo real.',
  },
];

export const expenseFeatures: Feature[] = [
  {
    title: 'Cartão com política',
    description: 'A regra de gasto vive no cartão.',
    icon: 'credit-card',
  },
  {
    title: 'Limites por área',
    description: 'Teto por cargo, projeto ou viagem.',
    icon: 'sliders-horizontal',
  },
  {
    title: 'OCR de comprovantes',
    description: 'A foto do recibo vira dado estruturado.',
    icon: 'scan-line',
  },
  {
    title: 'Aprovação em fluxo',
    description: 'Alçadas antes ou depois da compra.',
    icon: 'check-check',
  },
  {
    title: 'Conciliação em tempo real',
    description: 'Transação classificada pronta para o fechamento.',
    icon: 'refresh-cw',
  },
  {
    title: 'Integração com ERP',
    description: 'Exportação e APIs para os principais ERPs.',
    icon: 'plug',
  },
];

export const expenseSteps = [
  {
    title: 'Desenho da política',
    description: 'Levantamos despesas, alçadas e limites da operação.',
  },
  {
    title: 'Emissão dos cartões',
    description: 'Cartões virtuais por colaborador ou projeto.',
  },
  {
    title: 'Uso e comprovação',
    description: 'O colaborador paga, fotografa o recibo e confirma.',
  },
  {
    title: 'Conciliação e fechamento',
    description: 'O financeiro revisa exceções e exporta para o ERP.',
  },
];

export const peopleFeatures: Feature[] = [
  {
    title: 'Premiação com saldo',
    description: 'Créditos flexíveis para entregas e tempo de casa.',
    icon: 'award',
  },
  {
    title: 'Pesquisas de clima',
    description: 'Pulsos rápidos com leitura por área.',
    icon: 'bar-chart-3',
  },
  {
    title: 'Comunicação interna',
    description: 'Avisos segmentados por time, unidade ou cargo.',
    icon: 'megaphone',
  },
  {
    title: 'Clube de descontos',
    description: 'Vantagens em parceiros sem custo extra.',
    icon: 'tag',
  },
  {
    title: 'Onboarding integrado',
    description: 'Boas-vindas e benefícios no mesmo fluxo.',
    icon: 'graduation-cap',
  },
  {
    title: 'Campanhas sazonais',
    description: 'Datas e metas com regra e prazo claros.',
    icon: 'sparkles',
  },
];

export const peopleSteps = [
  {
    title: 'Desenho da campanha',
    description: 'Objetivo, critério, orçamento e comunicação.',
  },
  {
    title: 'Lançamento',
    description: 'Campanha no app e nos canais internos.',
  },
  {
    title: 'Engajamento',
    description: 'Gestores reconhecem e o RH mede adesão.',
  },
  {
    title: 'Leitura de resultados',
    description: 'Relatórios de distribuição, adesão e clima.',
  },
];

export const benefitsFaq: FaqItem[] = faqItems.filter((item) =>
  ['Cartão', 'PAT', 'Implantação'].includes(item.category),
);

export const expenseFaq: FaqItem[] = faqItems.filter((item) =>
  ['Gestão', 'Implantação'].includes(item.category),
);

export const peopleFaq: FaqItem[] = faqItems.filter((item) =>
  ['Gestão', 'Implantação'].includes(item.category),
);

export const securityFaq: FaqItem[] = faqItems.filter((item) => item.category === 'PAT');

export const calculatorFaq: FaqItem[] = faqItems.filter((item) =>
  ['PAT', 'Implantação'].includes(item.category),
);
