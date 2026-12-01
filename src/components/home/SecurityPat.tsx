import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

import { complianceLaws, patRules } from '@/data/flash-content';

import { FadeInUp, SpotlightCard } from '../motion/MotionPrimitives';
import { Icon } from '../shared/Icon';
import { HighlightedText } from '../shared/Section';

const controlChecklist = [
  'MCC validado na autorização',
  'Saldos separados por natureza',
  'Relatórios mensais para auditoria',
  'Enquadramento orientado pelo jurídico',
];

const panelRows = [
  { label: 'Lei 14.442/22', value: 'Aderente' },
  { label: 'Decreto 10.854/21', value: 'Aderente' },
  { label: 'Trava por MCC', value: 'Ativa' },
  { label: 'Segregação de saldos', value: '100%' },
];

export function SecurityPat() {
  return (
    <section
      id="seguranca"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-40 h-[560px] w-[560px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,46,126,0.18) 0%, rgba(255,46,126,0.06) 42%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand/20 blur-[120px]"
      />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <FadeInUp>
            <span className="eyebrow text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              Segurança jurídica e PAT
            </span>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tighter sm:text-4xl md:text-[2.9rem]">
              <HighlightedText
                text="Benefício bem enquadrado protege. Mal enquadrado, vira passivo."
                highlight="protege"
              />
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">
              Controles que barram o uso incompatível antes da compra.
            </p>

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {controlChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/70">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/seguranca-juridica"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Entender os controles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Painel de conformidade</p>
                    <p className="text-[11px] text-white/45">Operação Flash · novembro de 2026</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-300">
                  OK
                </span>
              </div>

              <dl className="mt-5 divide-y divide-white/10">
                {panelRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3">
                    <dt className="text-sm text-white/60">{row.label}</dt>
                    <dd className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 rounded-xl border border-white/10 bg-ink/60 p-3">
                <p className="text-[11px] leading-relaxed text-white/45">
                  Adesão ao PAT e enquadramento são responsabilidade da empresa. A Flash entrega
                  controles e apoio operacional.
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {patRules.map((rule, index) => (
            <FadeInUp key={rule.title} delay={index * 0.08}>
              <SpotlightCard
                spotColor="rgba(255, 46, 126, 0.18)"
                className="h-full rounded-2xl border border-white/15 bg-white/[0.05] p-5 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon name={rule.icon} className="h-4 w-4" />
                  </span>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white/45">
                    {rule.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">
                  {rule.title}
                </h3>
                <ul className="mt-2.5 space-y-1.5">
                  {[rule.description, rule.detail].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-white/70">
                      <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </FadeInUp>
          ))}
        </div>

        <FadeInUp delay={0.1}>
          <div className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-3">
            {complianceLaws.map((law) => (
              <div key={law.code} className="rounded-xl bg-ink/40 p-4">
                <p className="font-display text-sm font-bold tracking-tight text-brand">
                  {law.code}
                </p>
                <p className="mt-1 text-xs font-semibold text-white/80">{law.title}</p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-white/40">
                  {law.description}
                </p>
              </div>
            ))}
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
