'use client';

import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

import { benefitCategories, hero } from '@/data/flash-content';
import { cn } from '@/lib/utils';

import { AnimatedCounter, MagneticButton } from '../motion/MotionPrimitives';
import { VisaMark } from '../shared/Logo';
import { useProposal } from '../shared/ProposalProvider';

const heroCategoryIds = new Set(['refeicao', 'alimentacao', 'mobilidade', 'livre']);
const heroCategories = benefitCategories.filter((category) => heroCategoryIds.has(category.id));

const heroParts = hero.title.split(hero.highlightPhrase);
const titleBefore = heroParts[0] ?? '';
const titleAfter = heroParts[1] ?? '';

export function Hero() {
  const { openProposal } = useProposal();
  const [activeId, setActiveId] = useState(heroCategories[0]?.id ?? 'refeicao');
  const active = heroCategories.find((category) => category.id === activeId) ?? heroCategories[0];

  if (!active) return null;

  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-[#ECEEF2] lg:min-h-[720px]">
      <video
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-20 contrast-[1.06] saturate-[1.12] lg:opacity-100"
        src="/videos/hero-flash.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#ECEEF2] via-[#ECEEF2]/70 via-38% to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-transparent to-transparent"
      />

      <div className="container-page relative grid lg:grid-cols-12">
        <div className="relative z-10 max-w-2xl pt-28 pb-20 lg:col-span-8 xl:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-tint px-3.5 py-1.5 text-[11px] font-semibold text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            {hero.badge}
          </span>

          <h1 className="mt-6 max-w-2xl font-display text-4xl font-extrabold leading-[1.08] tracking-tightest text-slate-900 lg:text-[54px]">
            {titleBefore}
            <span className="text-gradient-brand">{hero.highlightPhrase}</span>
            {titleAfter}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton onClick={() => openProposal()} className="px-6 py-4">
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#calculadora" variant="secondary" className="px-6 py-4">
              {hero.secondaryCta}
            </MagneticButton>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5">
            {hero.trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100/80 text-emerald-700">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 hidden min-h-[620px] lg:col-span-4 lg:block xl:col-span-5">
          <div className="absolute right-0 top-16 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-4 py-2 shadow-lg backdrop-blur-xl">
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span className="text-xs font-semibold text-slate-700">
              Conformidade PAT <span className="text-slate-400">•</span> Lei 14.442
            </span>
          </div>

          <div className="absolute bottom-12 right-0 w-72 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 pb-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Simulador de saldo
              </p>
              <VisaMark className="text-[11px] text-[#1A1F71]" />
            </div>

            <p className="mt-3 text-[10px] font-medium text-slate-500">
              Saldo de {active.label}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold leading-none tracking-tight tabular-nums text-slate-900">
              <AnimatedCounter
                key={active.id}
                value={active.amount}
                prefix="R$ "
                decimals={2}
                duration={0.8}
              />
            </p>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {heroCategories.map((category) => {
                const isActive = category.id === active.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveId(category.id)}
                    aria-pressed={isActive}
                    className={cn(
                      'rounded-lg border px-2.5 py-2 text-[10px] font-semibold transition-all duration-200',
                      isActive
                        ? 'border-transparent text-slate-900 shadow-sm'
                        : 'border-slate-200/80 bg-white/50 text-slate-500 hover:bg-white hover:text-slate-800',
                    )}
                    style={{
                      backgroundColor: isActive ? category.tint : undefined,
                    }}
                  >
                    <span className="flex items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-1.5 border-t border-slate-200/70 pt-2.5 text-[9px] font-medium text-slate-500">
              <VisaMark className="text-[9px] text-[#1A1F71]" />
              Aceito em 12 mi de locais Visa
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
