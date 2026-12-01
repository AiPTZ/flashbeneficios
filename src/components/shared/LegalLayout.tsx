import Link from 'next/link';
import { ChevronRight, Home, Mail, ShieldCheck } from 'lucide-react';

import { FadeInUp } from '../motion/MotionPrimitives';

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalLayoutProps {
  title: string;
  description: string;
  updatedAt: string;
  breadcrumb: string;
  sections: LegalSection[];
  contactEmail: string;
}

export function LegalLayout({
  title,
  description,
  updatedAt,
  breadcrumb,
  sections,
  contactEmail,
}: LegalLayoutProps) {
  return (
    <article className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-50 [mask-image:radial-gradient(ellipse_70%_45%_at_30%_0%,#000_20%,transparent_75%)]"
      />

      <header className="container-page relative border-b border-surface-line py-10 md:py-14">
        <nav aria-label="Trilha de navegação" className="flex items-center gap-1.5 text-xs text-ink-faint">
          <Link href="/" className="inline-flex items-center gap-1 transition-colors hover:text-ink">
            <Home className="h-3.5 w-3.5" />
            Início
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-ink-soft">{breadcrumb}</span>
        </nav>

        <FadeInUp>
          <span className="eyebrow mt-7">
            <ShieldCheck className="h-3 w-3 text-brand" />
            Documento público
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tightest text-ink sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">{description}</p>
          <p className="mt-4 text-[11px] font-medium uppercase tracking-wide text-ink-faint">
            Última atualização: {updatedAt}
          </p>
        </FadeInUp>
      </header>

      <div className="container-page relative py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-faint">
              Nesta página
            </p>
            <nav aria-label="Índice do documento" className="mt-3">
              <ol className="space-y-1.5 border-l border-surface-line pl-3">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block text-xs leading-relaxed text-ink-muted transition-colors hover:text-brand"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-6 rounded-2xl border border-surface-line bg-surface-subtle p-4">
              <Mail className="h-4 w-4 text-brand" />
              <p className="mt-2 text-[11px] font-semibold text-ink">Dúvidas sobre o documento?</p>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-1 block break-all text-[11px] text-ink-muted underline decoration-surface-line underline-offset-4 hover:text-ink"
              >
                {contactEmail}
              </a>
            </div>
          </aside>

          <div className="min-w-0 max-w-3xl space-y-10">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="font-display text-xl font-bold tracking-tighter text-ink">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="text-sm leading-7 text-ink-soft">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-surface-line bg-surface-subtle p-4">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink-soft">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
