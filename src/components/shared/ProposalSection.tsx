import { CalendarCheck, Check, ShieldCheck, Sparkles } from 'lucide-react';

import { ProposalForm } from './ProposalForm';
import { HighlightedText } from './Section';

const included = [
  'Estudo com valores, cronograma e enquadramento PAT.',
  'Comparativo entre o modelo atual e a operação Flash.',
  'Simulação de economia e horas devolvidas ao RH.',
  'Plano de implantação com responsáveis e prazos.',
];

export function ProposalSection() {
  return (
    <section id="proposta" className="container-page scroll-mt-24 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-4xl border border-surface-line bg-gradient-to-br from-brand-tint via-white to-surface-subtle p-6 md:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/10 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_20%_20%,#000,transparent)]"
        />

        <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/15 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold text-brand">
              <Sparkles className="h-3 w-3" />
              Peça uma proposta
            </span>
            <h2 className="mt-4 max-w-lg font-display text-3xl font-bold leading-[1.1] tracking-tighter text-ink sm:text-4xl">
              <HighlightedText
                text="Um estudo feito para a sua operação, não para uma média."
                highlight="sua operação"
              />
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted">
              Conte como o RH funciona hoje. O especialista desenha a sua proposta.
            </p>

            <ul className="mt-6 space-y-2.5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-surface-line bg-white/80 p-3">
                <CalendarCheck className="h-4 w-4 text-brand" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
                    Retorno
                  </p>
                  <p className="text-xs font-semibold text-ink">Em até 1 dia útil</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-surface-line bg-white/80 p-3">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
                    Dados
                  </p>
                  <p className="text-xs font-semibold text-ink">Tratados conforme a LGPD</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-surface-line bg-white p-5 shadow-lift sm:p-7">
            <ProposalForm variant="inline" />
          </div>
        </div>
      </div>
    </section>
  );
}
