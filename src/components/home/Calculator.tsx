'use client';

import { ArrowRight, Clock, Minus, Plus, TrendingDown, Users, Wallet } from 'lucide-react';
import { useState } from 'react';

import { calculatorConfig } from '@/data/flash-content';
import { formatCurrencyRound } from '@/lib/utils';

import { AnimatedCounter } from '../motion/MotionPrimitives';
import { useProposal } from '../shared/ProposalProvider';
import { SectionHeading } from '../shared/Section';

interface SliderControlProps {
  id: string;
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  icon: React.ReactNode;
  onChange: (value: number) => void;
}

function SliderControl({
  id,
  label,
  hint,
  value,
  min,
  max,
  step,
  display,
  icon,
  onChange,
}: SliderControlProps) {
  const pct = ((value - min) / (max - min)) * 100;

  function stepBy(direction: 1 | -1) {
    const next = Math.min(max, Math.max(min, value + direction * step));
    onChange(next);
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-tint text-brand">
              {icon}
            </span>
            {label}
          </label>
          <p className="mt-1 pl-9 text-[11px] text-ink-faint">{hint}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label={`Diminuir ${label}`}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-surface-line text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[92px] text-right font-display text-lg font-bold tabular-nums tracking-tight text-ink">
            {display}
          </span>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label={`Aumentar ${label}`}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-surface-line text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range-input mt-4"
        style={{
          background: `linear-gradient(to right, #FF2E7E ${pct}%, #E2E8F0 ${pct}%)`,
        }}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
      />
      <div className="mt-1.5 flex justify-between text-[10px] font-medium text-ink-faint">
        <span>{formatCurrencyRound(min)}</span>
        <span>{formatCurrencyRound(max)}</span>
      </div>
    </div>
  );
}

export function Calculator({
  initialEmployees = calculatorConfig.employees.default,
  initialAverage = calculatorConfig.average.default,
  hideHeading = false,
}: {
  initialEmployees?: number;
  initialAverage?: number;
  hideHeading?: boolean;
}) {
  const { openProposal } = useProposal();
  const [employees, setEmployees] = useState(initialEmployees);
  const [average, setAverage] = useState(initialAverage);

  const hoursSaved = Math.round(employees * calculatorConfig.hoursPerEmployee);
  const monthlySavings =
    employees * average * calculatorConfig.taxSavingsRate +
    employees * calculatorConfig.adminSavingsPerEmployee;
  const annualSavings = monthlySavings * 12;
  const investment = employees * average;
  const efficiency = investment > 0 ? Math.round((monthlySavings / investment) * 100) : 0;
  const hoursPct = Math.min(100, (hoursSaved / 2000) * 100);

  return (
    <section id="calculadora" className="container-page scroll-mt-28 py-12 md:py-16">
      {hideHeading ? null : (
        <SectionHeading
          eyebrow="Calculadora PAT"
          title="Quanto o seu RH ganha ao trocar o processo manual?"
          highlight="processo manual"
          description="Ajuste equipe e valor médio. A estimativa cruza horas, PAT e retrabalho."
        />
      )}

      <div className={hideHeading ? 'grid gap-5 lg:grid-cols-[1fr_1fr]' : 'mt-10 grid gap-5 lg:grid-cols-[1fr_1fr]'}>
        <div className="rounded-4xl border border-surface-line bg-white p-6 shadow-float md:p-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-ink">Sua operação hoje</p>
            <span className="rounded-full bg-surface-subtle px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
              Simulação
            </span>
          </div>

          <div className="mt-7 space-y-8">
            <SliderControl
              id="calc-employees"
              label="Quantidade de colaboradores"
              hint="Inclua todos os elegíveis ao benefício."
              value={employees}
              min={calculatorConfig.employees.min}
              max={calculatorConfig.employees.max}
              step={calculatorConfig.employees.step}
              display={employees.toLocaleString('pt-BR')}
              icon={<Users className="h-3.5 w-3.5" />}
              onChange={setEmployees}
            />

            <SliderControl
              id="calc-average"
              label="Valor médio mensal por colaborador"
              hint="Some as categorias que a empresa oferece hoje."
              value={average}
              min={calculatorConfig.average.min}
              max={calculatorConfig.average.max}
              step={calculatorConfig.average.step}
              display={formatCurrencyRound(average)}
              icon={<Wallet className="h-3.5 w-3.5" />}
              onChange={setAverage}
            />
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-surface-subtle p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
                Investimento mensal
              </p>
              <p className="mt-1 font-display text-base font-bold text-ink">
                {formatCurrencyRound(investment)}
              </p>
            </div>
            <div className="rounded-xl bg-surface-subtle p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
                Colaboradores
              </p>
              <p className="mt-1 font-display text-base font-bold text-ink">
                {employees.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-4xl bg-ink p-6 text-white shadow-card md:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/25 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid-pattern opacity-[0.07]"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">
                Economia estimada por ano
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-bold text-emerald-300">
                <TrendingDown className="h-3 w-3" />
                {efficiency}% do investimento
              </span>
            </div>

            <p className="mt-2 font-display text-4xl font-extrabold tracking-tightest sm:text-[2.9rem]">
              <AnimatedCounter
                value={annualSavings}
                prefix="R$ "
                duration={0.8}
                className="tabular-nums"
              />
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-white/45">
                  <Clock className="h-3 w-3" />
                  Horas de RH por mês
                </p>
                <p className="mt-1 font-display text-xl font-bold tabular-nums">
                  <AnimatedCounter value={hoursSaved} suffix=" h" duration={0.7} />
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-white/45">
                  <Wallet className="h-3 w-3" />
                  Economia por mês
                </p>
                <p className="mt-1 font-display text-xl font-bold tabular-nums">
                  <AnimatedCounter
                    value={monthlySavings}
                    prefix="R$ "
                    duration={0.7}
                  />
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-medium text-white/45">
                <span>Horas devolvidas ao time</span>
                <span>{Math.round(hoursPct)}% do potencial</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-brand-sweep transition-[width] duration-500"
                  style={{ width: `${hoursPct}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openProposal({
                  employees,
                  average,
                  solution: 'Plataforma completa',
                })
              }
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-ink transition-colors hover:bg-brand-tint"
            >
              Receber estudo completo para minha empresa
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 text-[10px] leading-relaxed text-white/35">
              Estimativa baseada em {String(calculatorConfig.hoursPerEmployee).replace('.', ',')}h
              de gestão por colaborador/mês, {Math.round(calculatorConfig.taxSavingsRate * 100)}%
              de incentivo fiscal e R$ {calculatorConfig.adminSavingsPerEmployee} de custo
              administrativo evitado. Valores variam conforme enquadramento e operação.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
