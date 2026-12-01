import { ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';

import { FadeInUp } from '../motion/MotionPrimitives';
import { HighlightedText, JsonLd } from './Section';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  path: string;
  breadcrumb: string;
  stats?: { value: string; label: string }[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  path,
  breadcrumb,
  stats,
  actions,
  aside,
}: PageHeroProps) {
  const hasAside = Boolean(aside) || Boolean(stats && stats.length > 0);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: 'https://flashapp.com.br',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: breadcrumb,
        item: `https://flashapp.com.br${path}`,
      },
    ],
  };

  return (
    <section className="relative overflow-hidden border-b border-surface-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_30%_0%,#000_20%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-brand/10 blur-[120px]"
      />

      <div className="container-page relative py-10 md:py-16">
        <nav aria-label="Trilha de navegação" className="flex items-center gap-1.5 text-xs text-ink-faint">
          <Link href="/" className="inline-flex items-center gap-1 transition-colors hover:text-ink">
            <Home className="h-3.5 w-3.5" />
            Início
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-ink-soft">{breadcrumb}</span>
        </nav>

        <div
          className={
            hasAside
              ? 'mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14'
              : 'mt-8 max-w-3xl'
          }
        >
          <FadeInUp>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {eyebrow}
            </span>
            <h1 className="mt-3 max-w-2xl font-display text-[2.35rem] font-extrabold leading-[1.06] tracking-tightest text-ink sm:text-5xl">
              <HighlightedText text={title} highlight={highlight} />
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
              {description}
            </p>
            {actions ? <div className="mt-7 flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
          </FadeInUp>

          {hasAside ? (
          <FadeInUp delay={0.08}>
            {aside ?? (
              <div className="relative overflow-hidden rounded-3xl border border-surface-line bg-white p-6 shadow-float">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/10 blur-3xl"
                />
                <div className="relative z-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                    Em números
                  </p>
                  <dl className="mt-4 divide-y divide-surface-line">
                    {(stats ?? []).map((stat) => (
                      <div key={stat.label} className="flex items-center justify-between gap-4 py-3.5">
                        <dt className="text-sm text-ink-muted">{stat.label}</dt>
                        <dd className="font-display text-xl font-extrabold tracking-tight text-ink">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-brand-tint px-3 py-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand text-[10px] font-extrabold text-white">
                      f
                    </span>
                    <p className="text-[11px] font-medium text-ink-soft">
                      Cartão Visa · Adequado ao PAT
                    </p>
                  </div>
                </div>
              </div>
            )}
          </FadeInUp>
          ) : null}
        </div>
      </div>

      <JsonLd data={breadcrumbJsonLd} />
    </section>
  );
}
