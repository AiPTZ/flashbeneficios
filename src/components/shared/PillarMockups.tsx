import { Check } from 'lucide-react';

import { Icon } from './Icon';
import { VisaMark } from './Logo';

const categoryBars = [
  { label: 'Refeição', value: 92, color: '#FF2E7E' },
  { label: 'Alimentação', value: 78, color: '#10B981' },
  { label: 'Mobilidade', value: 64, color: '#3B82F6' },
  { label: 'Cultura', value: 41, color: '#8B5CF6' },
];

export function BenefitsMockup() {
  return (
    <div className="relative w-full max-w-[430px] pb-14 sm:pl-4">
      <div className="surface-card rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-tint text-brand">
              <Icon name="wallet" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">Painel do RH</p>
              <p className="text-[10px] text-ink-faint">Carteira de benefícios</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
            <span className="h-1 w-1 rounded-full bg-emerald-500" />
            Ao vivo
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
              Colaboradores ativos
            </p>
            <p className="font-display text-3xl font-extrabold tracking-tighter text-ink">
              2.184
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
            +12% no mês
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {categoryBars.map((bar) => (
            <div key={bar.label}>
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-medium text-ink-soft">{bar.label}</span>
                <span className="font-semibold tabular-nums text-ink-faint">{bar.value}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-sunken">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${bar.value}%`, backgroundColor: bar.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-surface-line pt-3">
          <div className="flex -space-x-1.5">
            {['MA', 'JP', 'LC', 'RS'].map((initials, index) => (
              <span
                key={initials}
                className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[8px] font-bold text-ink-soft"
                style={{
                  backgroundColor: ['#FFE4EE', '#E0F2FE', '#DCFCE7', '#FEF3C7'][index],
                }}
              >
                {initials}
              </span>
            ))}
          </div>
          <span className="text-[10px] font-medium text-ink-faint">
            +2.180 colaboradores
          </span>
        </div>
      </div>

      <div className="absolute -bottom-1 left-0 w-[230px] -rotate-3 rounded-2xl bg-brand p-4 text-white shadow-card sm:left-2">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-extrabold leading-none tracking-[-0.045em]">
            flash
          </span>
          <VisaMark className="text-[11px] text-white" />
        </div>
        <p className="mt-3 text-[9px] uppercase tracking-wide text-white/60">
          Saldo disponível
        </p>
        <p className="font-display text-xl font-extrabold tracking-tight">R$ 1.240,00</p>
        <div className="mt-3 flex items-center gap-1">
          {['Apple Pay', 'Google Pay'].map((wallet) => (
            <span
              key={wallet}
              className="rounded-full border border-white/25 px-1.5 py-0.5 text-[8px] font-medium text-white/80"
            >
              {wallet}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const expenseRows = [
  { label: 'Viagem', value: 72, limit: 'R$ 8.000', color: '#3B82F6' },
  { label: 'Representação', value: 54, limit: 'R$ 3.500', color: '#8B5CF6' },
  { label: 'Software', value: 88, limit: 'R$ 12.000', color: '#10B981' },
];

export function ExpenseMockup() {
  return (
    <div className="relative w-full max-w-[430px] pb-20">
      <div className="surface-card rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Icon name="receipt" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">Política de despesas</p>
              <p className="text-[10px] text-ink-faint">Centro de custo · Comercial</p>
            </div>
          </div>
          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-semibold text-blue-700">
            Ciclo aberto
          </span>
        </div>

        <div className="mt-4 space-y-3">
          {expenseRows.map((row) => (
            <div key={row.label} className="rounded-xl border border-surface-line p-2.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-ink-soft">{row.label}</span>
                <span className="text-ink-faint">limite {row.limit}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-sunken">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${row.value}%`, backgroundColor: row.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-surface-subtle p-2.5">
          <span className="text-[10px] font-medium text-ink-soft">
            Conciliação automática
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
            <Check className="h-3 w-3" strokeWidth={3} />
            98%
          </span>
        </div>
      </div>

      <div className="absolute -bottom-2 right-0 w-[236px] rotate-3 rounded-2xl border border-surface-line bg-white p-3.5 shadow-lift sm:right-2">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-700">
            OCR concluído
          </span>
          <Icon name="scan-line" className="h-3.5 w-3.5 text-ink-faint" />
        </div>
        <p className="mt-2 text-[11px] font-semibold text-ink">Posto Shell · 12/11</p>
        <p className="font-display text-lg font-extrabold tracking-tight text-ink">R$ 248,90</p>
        <p className="text-[9px] text-ink-faint">Mobilidade · Centro de custo Comercial</p>
        <div className="mt-2.5 flex items-center gap-1 text-[9px] font-medium text-emerald-700">
          <Check className="h-3 w-3" strokeWidth={3} />
          Classificado e pronto para o ERP
        </div>
      </div>

      <div className="absolute -right-2 top-6 rotate-2 rounded-xl border border-surface-line bg-white px-2.5 py-1.5 shadow-float">
        <span className="flex items-center gap-1 text-[9px] font-semibold text-ink-soft">
          <Icon name="refresh-cw" className="h-3 w-3 text-blue-600" />
          ERP sincronizado
        </span>
      </div>
    </div>
  );
}

const recognitions = [
  { name: 'Marina P.', reason: 'Entrega do projeto Orion', value: '+R$ 150', initials: 'MP', color: '#FFE4EE' },
  { name: 'Rafael N.', reason: 'Apoio ao time de suporte', value: '+R$ 100', initials: 'RN', color: '#E0F2FE' },
  { name: 'Cláudia M.', reason: '5 anos de casa', value: '+R$ 250', initials: 'CM', color: '#F3E8FF' },
];

export function PeopleMockup() {
  return (
    <div className="relative w-full max-w-[430px] pb-16">
      <div className="surface-card rounded-3xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <Icon name="users" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">Reconhecimentos</p>
              <p className="text-[10px] text-ink-faint">Campanha · Novembro</p>
            </div>
          </div>
          <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[9px] font-semibold text-violet-700">
            Ativa
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {recognitions.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-xl border border-surface-line p-2.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[9px] font-bold text-ink-soft"
                  style={{ backgroundColor: item.color }}
                >
                  {item.initials}
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-ink">{item.name}</p>
                  <p className="text-[9px] text-ink-faint">{item.reason}</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-surface-subtle p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-ink-soft">Adesão à campanha</span>
            <span className="text-[10px] font-bold text-violet-700">76%</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white">
            <div className="h-full w-[76%] rounded-full bg-violet-500" />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-1 left-0 w-[210px] -rotate-2 rounded-2xl border border-surface-line bg-white p-3.5 shadow-lift sm:left-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-ink-soft">Pulso de clima</span>
          <Icon name="bar-chart-3" className="h-3.5 w-3.5 text-violet-600" />
        </div>
        <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink">
          8,7<span className="text-sm text-ink-faint">/10</span>
        </p>
        <div className="mt-2 flex h-8 items-end gap-1">
          {[40, 55, 48, 70, 62, 84, 76].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-sm bg-violet-200"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <p className="mt-2 text-[9px] text-ink-faint">+0,6 vs. trimestre anterior</p>
      </div>
    </div>
  );
}
