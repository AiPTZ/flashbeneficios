'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Quote } from 'lucide-react';
import { useState } from 'react';

import { caseStudies } from '@/data/flash-content';
import type { CaseStudy } from '@/data/types';
import { cn } from '@/lib/utils';

import { EASE_OUT } from '../motion/MotionPrimitives';
import { SectionHeading } from '../shared/Section';

const filters = ['Todos', 'Tecnologia', 'Indústria', 'Varejo & Serviços'] as const;

function CaseCard({ item }: { item: CaseStudy }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-surface-line bg-white shadow-float transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="h-1 w-full" style={{ backgroundColor: item.accent }} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-extrabold tracking-tight"
              style={{ backgroundColor: `${item.accent}14`, color: item.accent }}
            >
              {item.monogram}
            </span>
            <div>
              <h3 className="font-display text-base font-bold tracking-tight text-ink">
                {item.company}
              </h3>
              <p className="text-[11px] text-ink-faint">
                {item.segment} · {item.employees}
              </p>
            </div>
          </div>
          <span className="rounded-full border border-surface-line px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-ink-faint">
            {item.solution}
          </span>
        </div>

        <Quote className="mt-5 h-5 w-5 text-brand/30" aria-hidden="true" />
        <blockquote className="mt-1 text-sm leading-relaxed text-ink-soft">
          {item.quote}
        </blockquote>

        <div className="mt-auto pt-5">
          <p className="text-xs font-semibold text-ink">{item.author}</p>
          <p className="text-[11px] text-ink-faint">{item.role}</p>

          <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-surface-line pt-4">
            {item.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-display text-base font-extrabold tracking-tight text-ink">
                  {metric.value}
                </dt>
                <dd className="mt-0.5 text-[9px] leading-tight text-ink-faint">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

export function Cases() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos');
  const reduce = useReducedMotion();

  const visible =
    filter === 'Todos'
      ? caseStudies
      : caseStudies.filter((item) => item.segment === filter);

  return (
    <section id="cases" className="container-page scroll-mt-28 py-16 md:py-24">
      <SectionHeading
        eyebrow="Cases de clientes"
        title="O que muda quando benefícios deixam de ser planilha."
        highlight="deixam de ser planilha"
        description="O que mudou na rotina de RH, financeiro e colaborador."
      />

      <div className="mt-8 flex flex-wrap items-center gap-2">
        {filters.map((item) => {
          const isActive = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={isActive}
              className={cn(
                'relative rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                isActive ? 'text-white' : 'text-ink-muted hover:text-ink',
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="case-filter-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                />
              ) : (
                <span className="absolute inset-0 rounded-full border border-surface-line bg-white" />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          );
        })}
        <span className="ml-auto hidden text-xs text-ink-faint sm:block">
          {visible.length} {visible.length === 1 ? 'case' : 'cases'}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filter}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {visible.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-between rounded-2xl border border-surface-line bg-surface-subtle px-5 py-4">
        <p className="text-xs text-ink-muted">
          Resultados informados pelas empresas clientes. Cada operação tem um ponto de partida.
        </p>
        <a
          href="#proposta"
          className="hidden items-center gap-1 text-xs font-semibold text-ink sm:inline-flex"
        >
          Quero um diagnóstico
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
