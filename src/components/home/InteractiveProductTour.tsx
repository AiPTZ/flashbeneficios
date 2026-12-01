'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Check,
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  Download,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Receipt,
  Search,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

import { EASE_OUT } from '../motion/MotionPrimitives';
import { FlashWordmark } from '../shared/Logo';

const TOUR_STEPS = [
  {
    instruction: 'No menu lateral, acesse "Pedido de benefícios" para acompanhar as solicitações.',
  },
  {
    instruction: 'Defina os saldos por categoria e deixe o enquadramento no PAT automático.',
  },
  {
    instruction: 'Acompanhe limites por centro de custo e cartões corporativos ativos.',
  },
  {
    instruction: 'Fotografe a nota. A Flash identifica, concilia e envia ao ERP.',
  },
] as const;

type StepNumber = 1 | 2 | 3 | 4;

const menuGroups: {
  label?: string;
  items: { label: string; step?: StepNumber; icon: typeof Wallet; sub?: string[] }[];
}[] = [
  {
    label: 'Benefícios',
    items: [
      { label: 'Prateleira de benefícios', icon: LayoutGrid },
      { label: 'Atribuição de benefícios', step: 2, icon: Wallet },
      { label: 'Pedido de benefícios', step: 1, icon: Receipt },
    ],
  },
  {
    items: [
      { label: 'Financeiro', icon: CircleDollarSign },
      { label: 'Relatórios de dados', icon: FileText },
    ],
  },
  {
    label: 'Despesas',
    items: [
      { label: 'Visão geral', icon: LayoutGrid },
      {
        label: 'Cartão Corporativo',
        step: 3,
        icon: CreditCard,
        sub: ['Saldos e cartões', 'Extratos', 'Fechamento'],
      },
      { label: 'Reembolsos', step: 4, icon: Receipt },
    ],
  },
];

export function InteractiveProductTour() {
  const [step, setStep] = useState(0);
  const [tourActive, setTourActive] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const reduce = useReducedMotion();
  const currentStep = (step + 1) as StepNumber;
  const isLast = currentStep === 4;

  useEffect(() => {
    if (!fullscreen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setFullscreen(false);
    }

    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [fullscreen]);

  function goTo(nextStep: number) {
    setStep(Math.min(TOUR_STEPS.length - 1, Math.max(0, nextStep)));
    setTourActive(true);
  }

  function next() {
    if (isLast) {
      setStep(0);
      setTourActive(false);
      return;
    }
    goTo(step + 1);
  }

  function back() {
    goTo(step - 1);
  }

  function restartTour() {
    setStep(0);
    setTourActive(true);
  }

  return (
    <section className="relative overflow-hidden bg-[#680933] py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#FF2279]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#FF2279]/15 blur-[110px]"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            Tour interativo
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tightest text-white sm:text-4xl md:text-[3rem]">
            Veja a demonstração.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 md:text-base">
            A Flash tem tudo o que RH, Financeiro e colaboradores precisam. Descubra como
            centralizar benefícios, despesas e cartão corporativo.
          </p>
        </div>

        <div className="mt-10 md:mt-12">
          {fullscreen ? (
            <button
              type="button"
              aria-label="Fechar visualização em tela cheia"
              onClick={() => setFullscreen(false)}
              className="fixed inset-0 z-[100] cursor-default bg-[#1f0510]/80 backdrop-blur-sm"
            />
          ) : null}

          <div
            className={cn(
              fullscreen
                ? 'fixed inset-0 z-[110] flex items-center justify-center p-3 md:p-6'
                : 'relative',
            )}
          >
            <div
              className={cn(
                'relative mx-auto w-full overflow-hidden bg-white shadow-2xl',
                fullscreen
                  ? 'h-[calc(100vh-1.5rem)] max-w-6xl rounded-2xl border border-white/15'
                  : 'max-w-5xl rounded-2xl border border-white/15',
              )}
            >
              <div className={cn('flex', fullscreen ? 'h-full' : 'min-h-[640px]')}>
                <Sidebar
                  step={currentStep}
                  tourActive={tourActive}
                  onNavigate={goTo}
                  onNext={next}
                  onBack={back}
                />

                <main className="relative min-w-0 flex-1 bg-[#FAFAFB]">
                  <button
                    type="button"
                    onClick={() => setFullscreen((current) => !current)}
                    aria-label={fullscreen ? 'Sair da tela cheia' : 'Expandir demonstração'}
                    className="absolute right-3 top-3 z-50 flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-500 shadow-sm transition-colors hover:border-[#FF2279]/40 hover:text-[#FF2279]"
                  >
                    {fullscreen ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={reduce ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className={cn(
                        'h-full overflow-y-auto px-5 pb-10 pt-6 sm:px-6',
                        fullscreen ? 'max-h-none' : 'max-h-[640px]',
                      )}
                    >
                      {currentStep === 1 ? <OrdersStep /> : null}
                      {currentStep === 2 ? <AssignmentStep /> : null}
                      {currentStep === 3 ? <CorporateCardsStep /> : null}
                      {currentStep === 4 ? <ReimbursementsStep /> : null}
                    </motion.div>
                  </AnimatePresence>
                </main>
              </div>

              <button
                type="button"
                onClick={restartTour}
                className="absolute bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#222222]/85 px-3.5 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur transition-colors hover:bg-[#222222]"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2279] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF2279]" />
                </span>
                Iniciar tour
                <span className="rounded-full bg-[#FF2279] px-1.5 py-0.5 text-[10px] tabular-nums">
                  {currentStep}/4
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Sidebar({
  step,
  tourActive,
  onNavigate,
  onNext,
  onBack,
}: {
  step: StepNumber;
  tourActive: boolean;
  onNavigate: (step: number) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-neutral-200 bg-white md:flex">
      <div className="flex h-16 items-center border-b border-neutral-100 px-5">
        <FlashWordmark className="h-6 text-[#FF2279]" />
      </div>

      <div className="px-4 pt-4">
        <div className="rounded-xl bg-[#FFF0F6] px-3 py-2.5 text-[11px] font-semibold leading-snug text-[#FF2279]">
          Perfil da Empresa <span className="text-[#FF2279]/50">•</span> Admin ou gestor
        </div>
      </div>

      <nav aria-label="Menu da demonstração" className="flex-1 px-3 py-4">
        {menuGroups.map((group, groupIndex) => (
          <div key={group.label ?? `group-${groupIndex}`} className="mb-4 last:mb-0">
            {group.label ? (
              <p className="px-2 pb-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400">
                {group.label}
              </p>
            ) : null}

            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isTarget = item.step === step;
                const isActive = isTarget && tourActive;
                const Icon = item.icon;

                return (
                  <div key={item.label} className="relative">
                    <button
                      type="button"
                      onClick={() => (item.step ? onNavigate(item.step - 1) : undefined)}
                      className={cn(
                        'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] font-medium transition-colors',
                        isActive
                          ? 'bg-[#FFF0F6] text-[#FF2279]'
                          : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900',
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {isActive ? (
                        <ChevronRight className="h-3 w-3 shrink-0 text-[#FF2279]" />
                      ) : null}
                    </button>

                    {item.sub ? (
                      <div className="mb-1 ml-6 mt-0.5 space-y-0.5 border-l border-neutral-200 pl-3">
                        {item.sub.map((subItem) => (
                          <p
                            key={subItem}
                            className="truncate py-1 text-[10px] text-neutral-400"
                          >
                            {subItem}
                          </p>
                        ))}
                      </div>
                    ) : null}

                    {isTarget && tourActive ? (
                      <TourHotspot
                        step={step}
                        instruction={TOUR_STEPS[step - 1]?.instruction ?? ''}
                        align={step >= 3 ? 'bottom' : 'center'}
                        onNext={onNext}
                        onBack={onBack}
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}

function TourHotspot({
  step,
  instruction,
  align,
  onNext,
  onBack,
}: {
  step: StepNumber;
  instruction: string;
  align: 'center' | 'bottom';
  onNext: () => void;
  onBack: () => void;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onNext}
        aria-label={`Avançar tour do passo ${step} de 4`}
        className="absolute -right-1.5 top-1/2 z-50 flex h-4 w-4 -translate-y-1/2 items-center justify-center"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2279] opacity-70" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-[#FF2279] shadow-[0_0_0_4px_rgba(255,34,121,0.18)]" />
      </button>

      <div
        className={cn(
          'absolute left-[calc(100%+16px)] z-50 w-64',
          align === 'bottom' ? 'bottom-0' : 'top-1/2 -translate-y-1/2',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute -left-1.5 h-3 w-3 rotate-45 bg-[#222222]',
            align === 'bottom' ? 'bottom-4' : 'top-1/2 -translate-y-1/2',
          )}
        />
        <div className="rounded-xl bg-[#222222] p-4 text-white shadow-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
            Passo {step} de 4
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-white/90">{instruction}</p>
          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBack}
              disabled={step === 1}
              aria-label="Voltar etapa do tour"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-sm text-white/80 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#FF2279] px-3 text-[11px] font-semibold text-white transition-colors hover:bg-[#E01E68]"
            >
              {step === 4 ? 'Concluir tour' : 'Próximo'}
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function StepHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 pr-12">
      <div>
        <h3 className="font-display text-lg font-bold tracking-tight text-neutral-900">{title}</h3>
        <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

const orderRows = [
  {
    id: '#PED-2048',
    created: '12/11/2026',
    payment: 'Boleto',
    amount: 'R$ 7.000,00',
    status: 'Aguardando pagamento',
    available: '13/11/2026',
    author: 'Marina Albuquerque',
  },
  {
    id: '#PED-2047',
    created: '10/11/2026',
    payment: 'Pix',
    amount: 'R$ 7.000,00',
    status: 'Aguardando pagamento',
    available: 'Imediata',
    author: 'Rafael Nunes',
  },
  {
    id: '#PED-2041',
    created: '02/11/2026',
    payment: 'Pix',
    amount: 'R$ 3.500,00',
    status: 'Cancelado',
    available: '—',
    author: 'Cláudia Menezes',
  },
  {
    id: '#PED-2038',
    created: '28/10/2026',
    payment: 'Boleto',
    amount: 'R$ 7.000,00',
    status: 'Pago',
    available: '30/10/2026',
    author: 'Eduardo Salles',
  },
];

function OrdersStep() {
  return (
    <div>
      <StepHeader
        title="Pedidos de benefícios"
        description="Solicitações, pagamentos e disponibilização de saldos em um só lugar."
        action={
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FF2279] px-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#E01E68]"
          >
            Fazer novo pedido
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        }
      />

      <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-neutral-200">
        <button
          type="button"
          className="relative pb-2.5 text-[11px] font-semibold text-[#FF2279] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#FF2279]"
        >
          Pedidos realizados (40)
        </button>
        <button
          type="button"
          className="pb-2.5 text-[11px] font-medium text-neutral-500 transition-colors hover:text-neutral-800"
        >
          Depósitos por pessoa
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <label className="relative block max-w-xs flex-1">
          <span className="sr-only">Buscar pedidos</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            placeholder="Buscar pedido, criado por ou status"
            className="h-9 w-full rounded-lg border border-neutral-200 bg-white pl-9 pr-3 text-[11px] text-neutral-700 placeholder:text-neutral-400 focus:border-[#FF2279] focus:outline-none focus:ring-2 focus:ring-[#FF2279]/10"
          />
        </label>
        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-[11px] font-medium text-neutral-600"
        >
          <Download className="h-3.5 w-3.5" />
          Exportar
        </button>
      </div>

      <div className="mt-3 overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead className="bg-neutral-50">
            <tr className="text-[9px] font-bold uppercase tracking-[0.1em] text-neutral-500">
              <th className="px-3 py-2.5">Pedido</th>
              <th className="px-3 py-2.5">Criado em</th>
              <th className="px-3 py-2.5">Pagamento</th>
              <th className="px-3 py-2.5">Valor</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5">Disponibilização</th>
              <th className="px-3 py-2.5">Criado por</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {orderRows.map((row) => (
              <tr key={row.id} className="text-[10px] text-neutral-600">
                <td className="whitespace-nowrap px-3 py-3 font-semibold text-neutral-900">
                  {row.id}
                </td>
                <td className="whitespace-nowrap px-3 py-3">{row.created}</td>
                <td className="whitespace-nowrap px-3 py-3">
                  <span className="inline-flex items-center gap-1 rounded-md bg-neutral-100 px-1.5 py-0.5 text-[9px] font-semibold text-neutral-600">
                    {row.payment === 'Pix' ? (
                      <Banknote className="h-2.5 w-2.5" />
                    ) : (
                      <FileText className="h-2.5 w-2.5" />
                    )}
                    {row.payment}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-3 font-semibold text-neutral-900">
                  {row.amount}
                </td>
                <td className="whitespace-nowrap px-3 py-3">
                  <StatusBadge status={row.status} />
                </td>
                <td className="whitespace-nowrap px-3 py-3">{row.available}</td>
                <td className="whitespace-nowrap px-3 py-3">{row.author}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-2 text-[10px] text-neutral-400">
        Mostrando 4 de 40 pedidos · Atualizado há 2 minutos
      </p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles =
    status === 'Cancelado'
      ? 'bg-rose-50 text-rose-600'
      : status === 'Pago'
        ? 'bg-emerald-50 text-emerald-700'
        : 'bg-amber-50 text-amber-700';

  return (
    <span className={cn('inline-flex rounded-md px-1.5 py-0.5 text-[9px] font-semibold', styles)}>
      {status}
    </span>
  );
}

const benefitRules = [
  { label: 'Refeição', value: 'R$ 850,00', tag: 'PAT automático', pat: true },
  { label: 'Alimentação', value: 'R$ 650,00', tag: 'PAT automático', pat: true },
  { label: 'Auxílio Home Office', value: 'R$ 300,00', tag: 'Não tributável', pat: false },
  { label: 'Mobilidade', value: 'R$ 250,00', tag: 'Não tributável', pat: false },
];

function AssignmentStep() {
  return (
    <div>
      <StepHeader
        title="Atribuição de benefícios"
        description="Configure saldos por categoria com regras de uso e limites."
        action={
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FF2279] px-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#E01E68]"
          >
            <Check className="h-3.5 w-3.5" />
            Salvar regras
          </button>
        }
      />

      <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
        <div>
          <p className="text-[11px] font-semibold text-emerald-800">
            Enquadramento automático no PAT
          </p>
          <p className="mt-0.5 text-[10px] leading-relaxed text-emerald-700">
            Refeição e Alimentação com trava por MCC. Saldos separados por natureza.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {benefitRules.map((rule) => (
          <div
            key={rule.label}
            className="rounded-xl border border-neutral-200 bg-white p-3.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold text-neutral-900">{rule.label}</p>
                <p className="mt-0.5 text-[9px] text-neutral-400">Saldo mensal por colaborador</p>
              </div>
              <span
                className={cn(
                  'rounded-md px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide',
                  rule.pat ? 'bg-[#FFF0F6] text-[#FF2279]' : 'bg-neutral-100 text-neutral-500',
                )}
              >
                {rule.tag}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="font-display text-lg font-bold tracking-tight text-neutral-900">
                {rule.value}
              </p>
              <span className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2 py-1 text-[9px] font-medium text-neutral-500">
                Editar
                <ChevronRight className="h-2.5 w-2.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-neutral-200 bg-white">
        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
          <p className="text-[11px] font-semibold text-neutral-900">Regras aplicadas</p>
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
            4 categorias ativas
          </span>
        </div>
        <div className="grid gap-2 p-4 text-[10px] text-neutral-500 sm:grid-cols-3">
          <p className="flex items-center gap-1.5">
            <Check className="h-3 w-3 text-emerald-600" /> MCC validado
          </p>
          <p className="flex items-center gap-1.5">
            <Check className="h-3 w-3 text-emerald-600" /> Saldos segregados
          </p>
          <p className="flex items-center gap-1.5">
            <Check className="h-3 w-3 text-emerald-600" /> Relatório automático
          </p>
        </div>
      </div>
    </div>
  );
}

const costCenters = [
  { name: 'Tecnologia', limit: 'R$ 18.000,00', cards: 12, approval: 'Instantânea' },
  { name: 'Comercial', limit: 'R$ 9.500,00', cards: 8, approval: 'Instantânea' },
  { name: 'Operações', limit: 'R$ 7.200,00', cards: 6, approval: 'Instantânea' },
];

function CorporateCardsStep() {
  return (
    <div>
      <StepHeader
        title="Saldos e cartões"
        description="Limites por centro de custo, cartões ativos e aprovação em tempo real."
        action={
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FF2279] px-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#E01E68]"
          >
            <CreditCard className="h-3.5 w-3.5" />
            Emitir cartão
          </button>
        }
      />

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
            <p className="text-[11px] font-semibold text-neutral-900">Limites por centro de custo</p>
            <span className="rounded-md bg-[#FFF0F6] px-1.5 py-0.5 text-[9px] font-semibold text-[#FF2279]">
              Tempo real
            </span>
          </div>
          <div className="divide-y divide-neutral-100">
            {costCenters.map((center) => (
              <div key={center.name} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 text-neutral-500">
                    <Building2 className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-neutral-900">{center.name}</p>
                    <p className="text-[9px] text-neutral-400">{center.cards} cartões ativos</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-semibold text-neutral-900">{center.limit}</p>
                  <p className="text-[9px] text-emerald-600">{center.approval}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl bg-gradient-to-br from-[#FF2279] to-[#C8135A] p-4 text-white shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/60">
                  Flash Corporate
                </p>
                <p className="mt-2 text-sm font-semibold">Marina Albuquerque</p>
              </div>
              <BadgeCheck className="h-5 w-5 text-white/80" />
            </div>
            <p className="mt-5 font-mono text-sm tracking-[0.18em] text-white/85">
              •••• •••• •••• 4821
            </p>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <p className="text-[8px] uppercase tracking-wide text-white/50">Limite disponível</p>
                <p className="text-sm font-bold">R$ 12.480,00</p>
              </div>
              <span className="font-display text-sm font-extrabold italic tracking-[-0.08em]">
                VISA
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <BadgeCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-neutral-900">Aprovação instantânea</p>
                <p className="text-[9px] text-neutral-400">Compra liberada em 0,8s</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const reimbursements = [
  { id: 'NF 4821', merchant: 'Posto Shell', category: 'Combustível', value: 'R$ 184,90', status: 'Conciliado para ERP' },
  { id: 'NF 4818', merchant: 'Uber', category: 'Mobilidade', value: 'R$ 42,70', status: 'Conciliado para ERP' },
  { id: 'NF 4812', merchant: 'iFood', category: 'Refeição', value: 'R$ 68,40', status: 'Aguardando revisão' },
  { id: 'NF 4807', merchant: 'Drogasil', category: 'Saúde', value: 'R$ 37,80', status: 'Conciliado para ERP' },
];

function ReimbursementsStep() {
  return (
    <div>
      <StepHeader
        title="Reembolsos"
        description="Notas fiscais lidas automaticamente pela foto enviada no app."
        action={
          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FF2279] px-3.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#E01E68]"
          >
            <Download className="h-3.5 w-3.5" />
            Exportar ERP
          </button>
        }
      />

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
            <p className="text-[11px] font-semibold text-neutral-900">Notas do mês</p>
            <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-700">
              98% conciliado
            </span>
          </div>
          <div className="divide-y divide-neutral-100">
            {reimbursements.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF0F6] text-[#FF2279]">
                    <Receipt className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-neutral-900">
                      {item.merchant}
                    </p>
                    <p className="text-[9px] text-neutral-400">
                      {item.id} · {item.category}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-semibold text-neutral-900">{item.value}</p>
                  <p
                    className={cn(
                      'text-[8px] font-semibold',
                      item.status === 'Conciliado para ERP'
                        ? 'text-emerald-600'
                        : 'text-amber-600',
                    )}
                  >
                    {item.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-neutral-900">Leitura por OCR</p>
            <span className="rounded-md bg-[#FFF0F6] px-1.5 py-0.5 text-[9px] font-bold text-[#FF2279]">
              98% confiança
            </span>
          </div>

          <div className="mt-3 rounded-lg border border-dashed border-neutral-200 bg-neutral-50 p-3">
            <div className="flex items-center justify-between border-b border-dashed border-neutral-200 pb-2">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FF2279] text-[9px] font-bold text-white">
                  F
                </span>
                <p className="text-[9px] font-semibold text-neutral-700">Nota fiscal · Posto Shell</p>
              </div>
              <p className="text-[9px] font-bold text-neutral-900">R$ 184,90</p>
            </div>
            <div className="mt-2 space-y-1.5">
              <span className="block h-1.5 w-4/5 rounded-full bg-neutral-200" />
              <span className="block h-1.5 w-3/5 rounded-full bg-neutral-200" />
              <span className="block h-1.5 w-2/3 rounded-full bg-neutral-200" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Combustível', 'Centro de custo', 'Data 14/11'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white px-1.5 py-0.5 text-[8px] font-medium text-neutral-600 ring-1 ring-neutral-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-50 px-3 py-2.5">
            <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <p className="text-[9px] leading-relaxed text-emerald-800">
              Categoria identificada e lançamento conciliado para ERP.
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between text-[9px] text-neutral-400">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3 w-3" /> 32 notas na fila
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-neutral-600">
              Ver todas <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
