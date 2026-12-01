import { clientLogos, metrics } from '@/data/flash-content';

import { AnimatedCounter } from '../motion/MotionPrimitives';

export function SocialProof() {
  const marqueeLogos = [...clientLogos, ...clientLogos];

  return (
    <section className="relative">
      <div className="relative overflow-hidden bg-gradient-to-br from-[#FF2E7E] via-[#F41F72] to-[#C8135A] py-12 text-white md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-white/10 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid-pattern opacity-[0.08]"
        />

        <div className="container-page relative">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              Flash em números
            </span>
            <p className="text-xs font-medium text-white/75">
              Resultados de quem já saiu da planilha.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-y-0">
            {metrics.map((metric, index) => (
              <div
                key={metric.label}
                className={cnKpi(index)}
              >
                <dt className="font-display text-4xl font-extrabold leading-none tracking-tightest text-white sm:text-5xl lg:text-[3.4rem]">
                  {metric.display ?? (
                    <AnimatedCounter
                      value={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                      decimals={metric.decimals}
                    />
                  )}
                </dt>
                <dd className="mt-2 text-sm font-semibold text-white/85">{metric.label}</dd>
                <dd className="mt-1 max-w-[24ch] text-[11px] leading-relaxed text-white/65">
                  {metric.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-b border-surface-line bg-surface-subtle">
        <div className="container-page py-10 md:py-12">
          <div className="flex flex-col gap-1.5 md:flex-row md:items-center md:justify-between">
            <p className="font-display text-base font-semibold tracking-tight text-ink">
              Mais de 30.000 empresas já evoluíram com a Flash.
            </p>
            <p className="text-xs text-ink-muted">
              Tecnologia, indústria, varejo e serviços.
            </p>
          </div>

          <div className="marquee-mask mt-6 overflow-hidden">
            <div className="marquee-track items-center gap-12 pr-12">
              {marqueeLogos.map((logo, index) => (
                <span
                  key={`${logo.name}-${index}`}
                  aria-hidden="true"
                  className="select-none whitespace-nowrap font-display text-xl font-semibold tracking-tighter text-slate-500 transition-colors duration-300 hover:text-slate-900 sm:text-2xl"
                >
                  {logo.name}
                </span>
              ))}
            </div>
          </div>
          <p className="sr-only">
            Empresas clientes: {clientLogos.map((logo) => logo.name).join(', ')}.
          </p>
        </div>
      </div>
    </section>
  );
}

function cnKpi(index: number) {
  return index > 0 ? 'lg:border-l lg:border-white/20 lg:pl-7' : '';
}
