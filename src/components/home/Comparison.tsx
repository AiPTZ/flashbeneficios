import { AlertTriangle, Check } from 'lucide-react';
import Link from 'next/link';

import { comparisonRows } from '@/data/flash-content';

import { StaggerContainer, StaggerItem } from '../motion/MotionPrimitives';
import { SectionHeading } from '../shared/Section';

export function Comparison() {
  return (
    <section className="border-y border-surface-line bg-surface-subtle">
      <div className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Comparativo"
          title="Flash ao lado dos vales tradicionais."
          highlight="Flash"
          description="Os mesmos seis critérios. A diferença aparece na operação."
          action={
            <Link
              href="/seguranca-juridica"
              className="link-underline inline-flex items-center text-sm font-semibold text-ink"
            >
              Ver segurança jurídica
            </Link>
          }
        />

        <StaggerContainer className="mt-8 overflow-hidden rounded-3xl border border-surface-line bg-white shadow-float">
          <div className="hidden grid-cols-[1.05fr_1.3fr_1.3fr] border-b border-surface-line bg-ink px-6 py-4 text-white md:grid">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
              Critério
            </span>
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] font-extrabold">
                f
              </span>
              Flash
            </span>
            <span className="text-sm font-semibold text-white/55">Vales tradicionais</span>
          </div>

          {comparisonRows.map((row, index) => (
            <StaggerItem key={row.criterion}>
              <div
                className={
                  index > 0
                    ? 'grid grid-cols-1 gap-4 border-t border-surface-line p-5 md:grid-cols-[1.05fr_1.3fr_1.3fr] md:items-start md:gap-6 md:px-6 md:py-5'
                    : 'grid grid-cols-1 gap-4 p-5 md:grid-cols-[1.05fr_1.3fr_1.3fr] md:items-start md:gap-6 md:px-6 md:py-5'
                }
              >
                <p className="font-display text-sm font-semibold text-ink">{row.criterion}</p>

                <div className="flex items-start gap-2.5 rounded-xl bg-brand-tint/50 p-3 md:bg-transparent md:p-0">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <p className="text-xs leading-relaxed text-ink-soft">{row.flash}</p>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-surface-sunken/60 p-3 md:bg-transparent md:p-0">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                    <AlertTriangle className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  <p className="text-xs leading-relaxed text-ink-muted">{row.traditional}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <p className="mt-4 text-center text-[11px] text-ink-faint">
          Comparativo qualitativo, sujeito a acordo coletivo e política interna.
        </p>
      </div>
    </section>
  );
}
