import type { BlogPost } from './types';

export const blogCategories = [
  'Todos',
  'PAT',
  'Gestão de Pessoas',
  'Despesas',
  'Tendências',
] as const;

export const blogPosts: BlogPost[] = [
  {
    slug: 'pat-2026-o-que-muda-para-o-rh',
    title: 'PAT em 2026: o que muda na prática para o RH',
    excerpt:
      'As regras do Programa de Alimentação do Trabalhador seguem firmes, mas a fiscalização ficou mais técnica. Veja o que revisar na sua operação antes do próximo fechamento.',
    category: 'PAT',
    author: 'Camila Duarte',
    role: 'Especialista em Compliance Trabalhista',
    date: '2026-11-18',
    readingTime: '7 min de leitura',
    accent: '#FF2E7E',
    tags: ['PAT', 'Legislação', 'Auditoria'],
    sections: [
      {
        heading: 'O que o PAT exige, sem interpretação criativa',
        paragraphs: [
          'O Programa de Alimentação do Trabalhador existe desde 1976 e continua sendo um incentivo fiscal condicionado: a empresa precisa oferecer alimentação adequada, dentro dos limites definidos, e comprovar a aplicação dos recursos. Não é um vale livre, nem um complemento salarial disfarçado.',
          'Na prática, três pontos concentram as dúvidas do RH: quem pode receber, quanto pode ser creditado e como comprovar o uso. A resposta para os três está na combinação entre a adesão ao programa, a política interna da empresa e o controle efetivo do cartão.',
          'Quem trata o benefício como uma linha da folha costuma descobrir o problema tarde. A auditoria não olha só o valor pago; ela olha a natureza do gasto, o estabelecimento e a separação entre categorias.',
        ],
        bullets: [
          'Adesão ao PAT precisa estar formalizada e atualizada.',
          'Valores e limites devem respeitar o enquadramento da empresa.',
          'O uso do cartão precisa ser rastreável por categoria.',
        ],
      },
      {
        heading: 'MCC: o detalhe técnico que virou central',
        paragraphs: [
          'O Merchant Category Code classifica o tipo de estabelecimento em cada transação. É por meio dele que o sistema identifica se uma compra é compatível com um cartão de refeição, de alimentação ou de mobilidade.',
          'Quando a validação acontece apenas no fechamento, o estrago já foi feito: a compra passou, o saldo foi consumido e a empresa precisa decidir entre assumir o desvio ou cobrar o colaborador. A trava na autorização elimina a discussão antes que ela exista.',
          'Vale revisar também os casos de borda. Um mercado de bairro pode ter MCC de supermercado e vender refeição pronta. Um restaurante dentro de um shopping pode ser classificado de outra forma. A regra precisa ser clara e comunicada.',
        ],
        quote:
          'A pergunta certa não é “o colaborador pode usar aqui?”, mas “este estabelecimento é compatível com a natureza deste saldo?”.',
      },
      {
        heading: 'Segregação de saldos e prestação de contas',
        paragraphs: [
          'Cada categoria deve ter o próprio saldo, com histórico de crédito, uso e residual. Misturar valores de refeição, alimentação e premiação no mesmo bolo inviabiliza a comprovação e abre espaço para questionamento.',
          'A prestação de contas fica simples quando o relatório nasce da mesma base que autorizou a compra. O RH consegue mostrar, por colaborador e por mês, quanto entrou, quanto saiu e em que tipo de estabelecimento.',
          'Para empresas com múltiplas unidades, o recorte por centro de custo ajuda a explicar variações e a identificar unidades com uso fora do padrão.',
        ],
        bullets: [
          'Relatórios mensais por categoria e centro de custo.',
          'Trilha de autorização preservada para auditoria.',
          'Exportação em formato compatível com o ERP.',
        ],
      },
      {
        heading: 'O que revisar antes do próximo fechamento',
        paragraphs: [
          'Comece pelo cadastro: a empresa está formalmente no PAT? Os colaboradores elegíveis estão corretamente vinculados? Depois, revise a política: as categorias fazem sentido para o perfil da equipe e para o que a empresa quer oferecer?',
          'Por fim, teste o controle. Escolha algumas transações e verifique se o MCC foi validado, se o saldo correto foi debitado e se o relatório mostra a mesma informação. Se alguma etapa depende de conferência manual, há risco operacional.',
          'A Flash estruturou esses controles para que o RH não precise ser especialista em MCC. Ainda assim, entender o desenho ajuda a responder às perguntas do jurídico e do financeiro com segurança.',
        ],
      },
    ],
    takeaways: [
      'PAT é incentivo condicionado, não benefício livre.',
      'Trava por MCC evita desvio antes da compra acontecer.',
      'Saldos separados tornam a prestação de contas defensável.',
    ],
  },
  {
    slug: 'beneficios-flexiveis-reduzir-custos',
    title: 'Como reduzir custos com benefícios flexíveis sem perder competitividade',
    excerpt:
      'Cortar benefício é a saída mais óbvia e a menos eficaz. O caminho costuma estar na reorganização das categorias, na negociação e no fim do retrabalho.',
    category: 'Gestão de Pessoas',
    author: 'Renata Siqueira',
    role: 'Consultora de Reward e People Analytics',
    date: '2026-11-04',
    readingTime: '6 min de leitura',
    accent: '#8B5CF6',
    tags: ['Benefícios', 'Custos', 'Retenção'],
    sections: [
      {
        heading: 'Custo não é o mesmo que desperdício',
        paragraphs: [
          'Quando o orçamento aperta, a primeira reação é reduzir o valor do benefício. O problema é que o corte linear atinge o colaborador que usa o cartão todos os dias e raramente mexe na origem do desperdício, que costuma estar na operação.',
          'Empresas com vários fornecedores pagam mais de uma vez pela mesma gestão: cadastro duplicado, recarga em sistemas diferentes, conferência de faturas e suporte paralelo. Esse custo não aparece na proposta comercial, mas aparece na folha de pagamento do time de RH.',
          'A reorganização começa por medir. Quanto tempo o time gasta por mês conciliando benefícios? Quantos chamados poderiam ser resolvidos pelo app? Qual parcela do saldo expira sem uso?',
        ],
        bullets: [
          'Mapeie horas gastas em gestão e suporte por fornecedor.',
          'Compare o custo total, não apenas a taxa por colaborador.',
          'Identifique categorias com baixa adesão antes de cortar.',
        ],
      },
      {
        heading: 'Flexibilidade com regra é diferente de ausência de regra',
        paragraphs: [
          'Benefício flexível não significa deixar o colaborador fazer o que quiser. Significa oferecer opções dentro de uma política clara, com limites e naturezas bem definidos.',
          'Um pacote bem desenhado costuma combinar uma base obrigatória, que garante o essencial, com camadas opcionais de mobilidade, cultura e bem-estar. O colaborador percebe escolha; a empresa mantém previsibilidade.',
          'A comunicação é parte do resultado. Se ninguém sabe que a categoria existe, a adesão não acontece e o investimento parece maior do que é.',
        ],
        quote:
          'Flexibilidade sem comunicação vira saldo parado. Comunicação sem regra vira passivo.',
      },
      {
        heading: 'Onde a economia realmente aparece',
        paragraphs: [
          'A primeira fonte é o tempo. Automatizar pedidos, recargas e relatórios devolve horas ao RH e reduz erros que geram retrabalho. A segunda é a conciliação: menos divergência significa menos ajuste manual e menos juros por atraso.',
          'A terceira é a negociação. Ao concentrar volume em um parceiro, a empresa ganha poder de barganha e elimina taxas pulverizadas. A quarta é a retenção: benefício bem percebido reduz rotatividade, e rotatividade tem custo alto.',
          'Nenhuma dessas alavancas exige cortar o valor que chega ao colaborador. Elas atacam o custo de fazer a gestão, que é onde a maior parte das empresas perde dinheiro sem perceber.',
        ],
        bullets: [
          'Automação de recargas e pedidos.',
          'Conciliação automática e relatórios prontos.',
          'Consolidação de fornecedores e negociação por volume.',
        ],
      },
      {
        heading: 'Um roteiro de 30 dias',
        paragraphs: [
          'Na primeira semana, levante o custo total atual por colaborador, incluindo horas de RH. Na segunda, ouça uma amostra de colaboradores sobre o que realmente é usado. Na terceira, simule dois cenários de pacote com a mesma verba. Na quarta, apresente o comparativo ao financeiro com prazo de implantação e ganho estimado.',
          'O objetivo não é provar que o benefício é caro, e sim mostrar quanto custa mantê-lo do jeito que está. Com números claros, a conversa deixa de ser sobre corte e passa a ser sobre desenho.',
        ],
      },
    ],
    takeaways: [
      'O maior desperdício costuma estar na gestão, não no valor.',
      'Flexibilidade precisa de política clara e comunicação ativa.',
      'Consolidar fornecedores reduz custo total e retrabalho.',
    ],
  },
  {
    slug: 'fim-do-reembolso-manual',
    title: 'Fim do reembolso manual: um guia para o financeiro sair da planilha',
    excerpt:
      'Reembolso não é um processo financeiro: é um processo de confiança com prazo. Veja como redesenhar o fluxo sem aumentar controle e sem travar o colaborador.',
    category: 'Despesas',
    author: 'Bruno Tavares',
    role: 'Controller e consultor de processos',
    date: '2026-10-21',
    readingTime: '8 min de leitura',
    accent: '#3B82F6',
    tags: ['Despesas', 'Conciliação', 'Política'],
    sections: [
      {
        heading: 'Por que o reembolso manual resiste',
        paragraphs: [
          'O reembolso sobrevive porque parece simples: o colaborador gasta, envia o recibo, o financeiro confere e paga. O problema aparece quando o volume cresce e cada etapa depende de uma pessoa diferente.',
          'Recibo ilegível, despesa fora da política, dúvida sobre o centro de custo e atraso no pagamento formam um ciclo previsível. O financeiro reclama do retrabalho, o colaborador reclama do prazo e a liderança perde visibilidade.',
          'Trocar o processo não é proibir o gasto. É definir antes o que pode, quanto pode e como comprovar, para que a decisão não dependa de interpretação caso a caso.',
        ],
        bullets: [
          'Política escrita e acessível antes da compra.',
          'Limite por centro de custo e por tipo de despesa.',
          'Comprovação no momento do gasto, não no fim do mês.',
        ],
      },
      {
        heading: 'O cartão corporativo muda a ordem das etapas',
        paragraphs: [
          'Com cartão corporativo, a política sai do documento e entra no sistema. O limite é aplicado na autorização, o centro de custo vem no cadastro e o comprovante é anexado pelo app.',
          'O OCR transforma a foto do recibo em dados estruturados: valor, data, estabelecimento e categoria. O colaborador confirma, o gestor aprova e o lançamento chega classificado ao ERP.',
          'Isso reduz a dependência de planilha e libera o financeiro para analisar variação, não para digitar nota fiscal.',
        ],
        quote:
          'Política que só existe no PDF é intenção. Política que existe no cartão é controle.',
      },
      {
        heading: 'Como desenhar limites que funcionam',
        paragraphs: [
          'Limites precisam refletir a operação. Um time comercial que viaja toda semana não pode ter o mesmo teto de um time administrativo. Um gestor de projeto pode precisar de alçada maior em determinado período.',
          'O desenho ideal combina limites padrão por cargo, exceções temporárias e aprovação em fluxo. Tudo registrado, para que a exceção não vire regra invisível.',
          'A revisão deve ser trimestral. Consumo abaixo do limite pode indicar política folgada; estouro recorrente pode indicar limite mal calibrado ou gasto fora do padrão.',
        ],
        bullets: [
          'Limite padrão por cargo e por tipo de despesa.',
          'Exceções com prazo e aprovador definidos.',
          'Revisão trimestral com base no consumo real.',
        ],
      },
      {
        heading: 'O que medir depois da mudança',
        paragraphs: [
          'Meça o tempo entre gasto e conciliação, o percentual de despesas sem comprovante, o volume de ajustes manuais e o número de exceções aprovadas. Esses quatro indicadores mostram se o processo está sob controle.',
          'Também vale acompanhar a satisfação de quem usa. Um fluxo eficiente que ninguém entende gera chamado e retrabalho. Um fluxo simples, com orientação clara, reduz dúvida antes que ela vire problema.',
        ],
      },
    ],
    takeaways: [
      'Cartão corporativo antecipa a política para o momento da compra.',
      'OCR e classificação automática eliminam digitação manual.',
      'Limites devem ser revisados com base no consumo real.',
    ],
  },
  {
    slug: 'reconhecimento-alem-do-bonus',
    title: 'Reconhecimento que retém talentos: o que funciona além do bônus',
    excerpt:
      'Bônus resolve o curto prazo. Reconhecimento consistente resolve pertencimento. A diferença está na frequência, na especificidade e na visibilidade.',
    category: 'Gestão de Pessoas',
    author: 'Juliana Reis',
    role: 'Head de Cultura e Engajamento',
    date: '2026-10-07',
    readingTime: '6 min de leitura',
    accent: '#FF2E7E',
    tags: ['Cultura', 'Reconhecimento', 'Retenção'],
    sections: [
      {
        heading: 'Bônus e reconhecimento não competem',
        paragraphs: [
          'Bônus é transação: uma meta, um resultado, um valor. Reconhecimento é relação: um comportamento observado, uma contribuição nomeada, um agradecimento público. Os dois importam, mas resolvem coisas diferentes.',
          'Empresas que só têm bônus criam uma cultura de cálculo. Empresas que só têm elogio solto criam uma cultura de simpatia sem consequência. O equilíbrio aparece quando o reconhecimento é específico e tem lastro no que a empresa valoriza.',
          'Não é preciso um programa caro. É preciso consistência: quem reconhece, com que frequência, por qual critério e com qual visibilidade.',
        ],
        bullets: [
          'Reconheça o comportamento, não apenas o resultado.',
          'Dê visibilidade sem transformar em competição vazia.',
          'Mantenha frequência previsível ao longo do ano.',
        ],
      },
      {
        heading: 'O que torna um reconhecimento crível',
        paragraphs: [
          'Um reconhecimento crível tem três elementos: contexto, impacto e autoria. Contexto explica o que aconteceu. Impacto mostra por que importou. Autoria diz quem percebeu e quem foi reconhecido.',
          '“Mandou bem” não é reconhecimento. “A apresentação para o cliente X ficou clara e evitou retrabalho na proposta” é. A diferença parece pequena, mas muda o efeito sobre quem recebe e sobre quem lê.',
          'Também é importante separar reconhecimento de avaliação de desempenho. Misturar os dois faz o elogio parecer moeda de troca e reduz a confiança no processo.',
        ],
        quote:
          'Reconhecimento genérico soa como obrigação. Reconhecimento específico soa como verdade.',
      },
      {
        heading: 'Saldo flexível como ferramenta, não como prêmio único',
        paragraphs: [
          'Créditos flexíveis funcionam quando são parte de uma campanha maior, com critério e comunicação. Sozinhos, viram bônus pequeno e perdem o efeito simbólico.',
          'A vantagem do saldo é a liberdade: o colaborador escolhe como usar, sem a empresa precisar decidir por ele. Isso aumenta a percepção de valor e reduz a burocracia de premiar com objetos.',
          'O desenho ideal combina reconhecimento público, crédito flexível e uma conversa de carreira. O crédito é o gesto; a conversa é o que sustenta o vínculo.',
        ],
        bullets: [
          'Campanha com critério claro e prazo definido.',
          'Crédito flexível integrado ao app que o colaborador já usa.',
          'Conversa de desenvolvimento depois do reconhecimento.',
        ],
      },
      {
        heading: 'Como medir se está funcionando',
        paragraphs: [
          'Acompanhe adesão às campanhas, quantidade de reconhecimentos por área, distribuição por senioridade e evolução do pulso de clima. Se o reconhecimento se concentra sempre nos mesmos nomes, a política precisa ser revista.',
          'O objetivo não é premiar todo mundo o tempo todo. É garantir que contribuições relevantes sejam vistas e que o critério seja compreensível para quem não foi reconhecido naquele ciclo.',
        ],
      },
    ],
    takeaways: [
      'Reconhecimento específico vale mais que elogio genérico.',
      'Saldo flexível funciona melhor dentro de uma campanha com critério.',
      'Meça distribuição, não apenas volume de reconhecimentos.',
    ],
  },
  {
    slug: 'passivo-trabalhista-beneficios',
    title: 'Benefícios e passivo trabalhista: como blindar a operação do RH',
    excerpt:
      'O risco raramente está no cartão. Está na forma como o valor é concedido, comunicado e comprovado. Quatro decisões que reduzem exposição.',
    category: 'PAT',
    author: 'Camila Duarte',
    role: 'Especialista em Compliance Trabalhista',
    date: '2026-09-23',
    readingTime: '7 min de leitura',
    accent: '#10B981',
    tags: ['PAT', 'Passivo', 'Jurídico'],
    sections: [
      {
        heading: 'O benefício certo na natureza errada',
        paragraphs: [
          'Um valor pago com a intenção de ajudar pode ser lido pela Justiça como salário. Isso acontece quando a natureza do benefício não está clara, quando o valor é pago em dinheiro ou quando o uso não tem controle.',
          'A Lei 14.442/22 avançou ao deixar explícito que o auxílio-alimentação não integra a remuneração. Mas a proteção depende de o benefício ser operado como benefício: categoria definida, uso restrito e comprovação.',
          'O RH não precisa ser especialista em cada artigo. Precisa garantir que a operação reflita o que o contrato e a política dizem.',
        ],
        bullets: [
          'Benefício não substitui salário nem verbas rescisórias.',
          'A natureza do valor deve estar documentada.',
          'Uso em dinheiro descaracteriza o controle.',
        ],
      },
      {
        heading: 'Documentação que sustenta a operação',
        paragraphs: [
          'Contrato, política interna, termo de adesão e relatórios de uso formam o conjunto mínimo. Se um desses documentos falta, a empresa fica dependente de interpretação.',
          'A política precisa dizer quem é elegível, qual o valor, quais categorias existem e como o colaborador pode usar. Também precisa prever o que acontece em desligamento, afastamento e mudança de cargo.',
          'Relatórios mensais com trilha de autorização mostram que o controle existiu de fato. Não basta ter a regra; é preciso provar que ela foi aplicada.',
        ],
        quote:
          'A defesa mais forte não é o argumento jurídico. É o registro operacional que confirma o argumento.',
      },
      {
        heading: 'Quatro decisões que reduzem exposição',
        paragraphs: [
          'Primeira: separar saldos por natureza. Segunda: validar MCC na autorização. Terceira: manter relatórios por colaborador e categoria. Quarta: revisar periodicamente a política com o jurídico.',
          'Essas decisões não eliminam todo risco, mas tornam a operação verificável. Em uma auditoria ou reclamação trabalhista, verificabilidade vale mais do que intenção.',
        ],
        bullets: [
          'Segregar saldos por natureza.',
          'Validar MCC antes de autorizar a compra.',
          'Guardar relatórios e trilhas de uso.',
          'Revisar a política com o jurídico.',
        ],
      },
      {
        heading: 'O papel do fornecedor',
        paragraphs: [
          'O fornecedor deve entregar controle técnico e documentação, não apenas cartão. Vale perguntar: como o MCC é validado? Como o relatório é gerado? O que acontece quando há uso indevido? Quem responde pelo suporte?',
          'A Flash trata essas perguntas como parte do produto. O RH recebe o desenho de controle e o material de apoio para explicar a política internamente, sem precisar construir tudo do zero.',
        ],
      },
    ],
    takeaways: [
      'A proteção depende de operar o benefício como benefício.',
      'Documentação e trilha de uso sustentam a defesa da empresa.',
      'Controle técnico precisa ser verificável, não apenas prometido.',
    ],
  },
  {
    slug: 'mobilidade-corporativa-controle',
    title: 'Mobilidade corporativa: como estruturar o benefício sem perder controle',
    excerpt:
      'Transporte, combustível e aplicativos têm naturezas diferentes. Tratar tudo como um único saldo facilita a vida do colaborador e complica a auditoria.',
    category: 'Tendências',
    author: 'André Lopes',
    role: 'Especialista em Mobilidade e Operações',
    date: '2026-09-09',
    readingTime: '6 min de leitura',
    accent: '#06B6D4',
    tags: ['Mobilidade', 'Política', 'Operação'],
    sections: [
      {
        heading: 'Mobilidade não é uma categoria só',
        paragraphs: [
          'Transporte público, aplicativo, combustível e estacionamento resolvem problemas diferentes. Juntar tudo em um saldo único simplifica a comunicação, mas dificulta o controle e a análise de custo.',
          'Uma equipe de campo pode precisar de combustível e estacionamento. Um time administrativo pode precisar de transporte urbano. Um executivo pode precisar de ambos em viagens. A política precisa refletir essa diversidade.',
          'Separar por finalidade permite definir limites mais justos e identificar desperdício com mais precisão.',
        ],
        bullets: [
          'Diferencie deslocamento urbano, combustível e estacionamento.',
          'Defina limites por função e frequência de uso.',
          'Analise consumo por área, não apenas o total da empresa.',
        ],
      },
      {
        heading: 'O combustível pede controle específico',
        paragraphs: [
          'Combustível é o item mais suscetível a uso indevido, porque o valor é alto e o consumo é difícil de verificar. Limite por colaborador ajuda, mas não resolve se não houver vínculo com o veículo ou com a rotina.',
          'Uma boa política combina limite mensal, restrição de postos, comprovante e revisão por exceção. Para frotas, o controle por veículo evita que o cartão vire benefício pessoal.',
          'Também vale considerar a substituição parcial por crédito de mobilidade em áreas urbanas, onde o transporte por aplicativo é mais eficiente do que o carro próprio.',
        ],
        quote:
          'Mobilidade sem política vira combustível livre. Política sem flexibilidade vira obstáculo para quem precisa trabalhar.',
      },
      {
        heading: 'A experiência de quem usa',
        paragraphs: [
          'O colaborador precisa saber quanto tem, onde pode usar e como comprovar. Se essa informação exige ligar para o RH, o processo está incompleto.',
          'App com saldo em tempo real, extrato por categoria e cartão virtual resolve a maior parte das dúvidas. Avisos proativos quando o saldo está baixo ou quando uma compra é recusada reduzem chamados.',
          'Para o RH, o painel deve mostrar consumo por área e alertas de uso fora do padrão. A gestão deixa de ser reativa e passa a ser preventiva.',
        ],
        bullets: [
          'Saldo e extrato em tempo real no app.',
          'Aviso de recusa com motivo claro.',
          'Painel com consumo por área e alertas.',
        ],
      },
      {
        heading: 'Como começar sem grande projeto',
        paragraphs: [
          'Comece com um piloto em uma área com deslocamento frequente. Defina categoria, limite e comprovação. Rode por dois meses, compare consumo e ouça o time.',
          'Depois, expanda para as demais áreas com regras ajustadas. A migração gradual reduz resistência e permite calibrar limites com dado real, em vez de estimativa.',
        ],
      },
    ],
    takeaways: [
      'Separe mobilidade por finalidade para controlar melhor.',
      'Combustível exige limite, vínculo com a rotina e revisão.',
      'App e painel reduzem dúvida e chamado de suporte.',
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPost(slug);
  if (!current) return blogPosts.slice(0, limit);

  const sameCategory = blogPosts.filter(
    (post) => post.slug !== slug && post.category === current.category,
  );
  const others = blogPosts.filter(
    (post) => post.slug !== slug && post.category !== current.category,
  );

  return [...sameCategory, ...others].slice(0, limit);
}
