'use client';

import { ArrowRight, CalendarClock, ShieldCheck } from 'lucide-react';

import { MagneticButton } from '../motion/MotionPrimitives';
import { useProposal } from './ProposalProvider';
import { HighlightedText } from './Section';

interface CtaBandProps {
  title?: string;
  titleHighlight?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  seed?: { employees?: number; average?: number; solution?: string };
}

export function CtaBand({
  title = 'Pronto para tirar benefícios e despesas da planilha?',
  titleHighlight,
  description = 'Um especialista desenha a operação, simula o PAT e monta o cronograma.',
  primaryLabel = 'Falar com um especialista',
  secondaryLabel = 'Simular economia',
  secondaryHref = '/calculadora-pat',
  seed,
}: CtaBandProps) {
  const { openProposal } = useProposal();

  return (
    <section className="container-page py-16 md:py-24">
      <div className="relative overflow-hidden rounded-4xl bg-ink px-6 py-12 text-white md:px-14 md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid-pattern opacity-[0.08]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-brand/25 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]"
        />

        <div className="relative z-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Proposta em até 1 dia útil
            </span>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-bold leading-[1.1] tracking-tighter md:text-[2.6rem]">
              <HighlightedText text={title} highlight={titleHighlight} />
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 md:text-base">
              {description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <MagneticButton onClick={() => openProposal(seed)} className="px-6">
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href={secondaryHref} variant="outlineLight">
                {secondaryLabel}
              </MagneticButton>
            </div>
          </div>

          <ul className="grid gap-3">
            {[
              {
                icon: CalendarClock,
                title: 'Implantação em até 15 dias',
                description: 'Cadastro, importação e cartões virtuais liberados.',
              },
              {
                icon: ShieldCheck,
                title: 'Enquadramento PAT assistido',
                description: 'O time de compliance orienta a configuração.',
              },
              {
                icon: ArrowRight,
                title: 'Migração sem retrabalho',
                description: 'Colaboradores importados e integração com a folha.',
              },
            ].map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{item.title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-white/55">
                    {item.description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
