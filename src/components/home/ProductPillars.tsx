'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { pillars } from '@/data/flash-content';
import { cn } from '@/lib/utils';

import { EASE_OUT } from '../motion/MotionPrimitives';
import { Icon } from '../shared/Icon';
import { BenefitsMockup, ExpenseMockup, PeopleMockup } from '../shared/PillarMockups';
import { HighlightedText, SectionHeading } from '../shared/Section';

const pillarHrefs: Record<string, string> = {
  beneficios: '/beneficios',
  despesas: '/despesas',
  pessoas: '/pessoas',
};

const pillarIcons: Record<string, string> = {
  beneficios: 'wallet',
  despesas: 'receipt',
  pessoas: 'users',
};

export function ProductPillars() {
  const [activeId, setActiveId] = useState(pillars[0]?.id ?? 'beneficios');
  const reduce = useReducedMotion();
  const active = pillars.find((pillar) => pillar.id === activeId) ?? pillars[0];

  if (!active) return null;

  return (
    <section id="solucoes" className="container-page scroll-mt-28 py-16 md:py-24">
      <SectionHeading
        eyebrow="Ecossistema Flash"
        title="Três frentes conectadas por uma única conta."
        highlight="única conta"
        description="Um cadastro, um cartão e um painel para RH e financeiro."
      />

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Pilares da plataforma"
          className="inline-flex w-full max-w-xl items-center gap-1 rounded-full border border-surface-line bg-surface-sunken p-1.5"
        >
          {pillars.map((pillar) => {
            const isActive = pillar.id === active.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`pillar-panel-${pillar.id}`}
                id={`pillar-tab-${pillar.id}`}
                onClick={() => setActiveId(pillar.id)}
                className={cn(
                  'relative flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm',
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="pillar-tab-pill"
                    className="absolute inset-0 rounded-full bg-white shadow-sm"
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                  />
                ) : null}
                <Icon
                  name={pillarIcons[pillar.id] ?? 'wallet'}
                  className="relative z-10 h-3.5 w-3.5"
                />
                <span className="relative z-10">{pillar.tab}</span>
              </button>
            );
          })}
        </div>

        <p className="hidden text-xs text-ink-faint lg:block">
          Role para explorar cada frente
        </p>
      </div>

      <div className="mt-4 overflow-hidden rounded-4xl border border-surface-line bg-gradient-to-b from-white via-white to-surface-subtle shadow-float">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            id={`pillar-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`pillar-tab-${active.id}`}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="grid gap-10 p-6 sm:p-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:p-12"
          >
            <div className="flex flex-col justify-center">
              <span
                className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]"
                style={{ backgroundColor: active.tint, color: active.accent }}
              >
                <Sparkles className="h-3 w-3" />
                {active.eyebrow}
              </span>
              <h3 className="mt-4 max-w-lg font-display text-2xl font-bold leading-[1.15] tracking-tighter text-ink sm:text-3xl">
                <HighlightedText text={active.title} highlight={active.id === 'beneficios' ? 'Sete saldos' : active.id === 'despesas' ? 'reembolso manual' : 'cabe no orçamento'} />
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
                {active.description}
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {active.bullets.map((bullet) => (
                  <li
                    key={bullet.title}
                    className="rounded-2xl border border-surface-line bg-white/80 p-3.5"
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{ backgroundColor: active.tint, color: active.accent }}
                    >
                      <Icon name={bullet.icon} className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-sm font-semibold text-ink">{bullet.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {bullet.description}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
                {active.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-xl font-extrabold tracking-tight text-ink">
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-ink-faint">{stat.label}</p>
                  </div>
                ))}
              </div>

              <Link
                href={pillarHrefs[active.id] ?? '/beneficios'}
                className="link-underline mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-ink"
              >
                Conhecer {active.tab}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex items-center justify-center pt-2 lg:pt-0">
              {active.id === 'beneficios' ? <BenefitsMockup /> : null}
              {active.id === 'despesas' ? <ExpenseMockup /> : null}
              {active.id === 'pessoas' ? <PeopleMockup /> : null}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
