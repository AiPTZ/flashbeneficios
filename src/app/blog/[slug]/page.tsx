import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Clock, Quote } from 'lucide-react';

import { CtaBand } from '@/components/shared/CtaBand';
import { getBlogPost, getRelatedPosts, site } from '@/data/flash-content';
import { blogPosts } from '@/data/blog-content';
import { cn, formatDate } from '@/lib/utils';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return { title: 'Artigo não encontrado' };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url: `${site.url}/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0] ?? '')
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function sectionId(index: number): string {
  return `secao-${index + 1}`;
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug);
  const shareUrl = `${site.url}/blog/${post.slug}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    keywords: post.tags.join(', '),
    inLanguage: 'pt-BR',
    mainEntityOfPage: shareUrl,
    image: `${site.url}/opengraph-image`,
    author: {
      '@type': 'Person',
      name: post.author,
      jobTitle: post.role,
    },
    publisher: {
      '@type': 'Organization',
      name: site.legalName,
      url: site.url,
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: site.url },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site.url}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: shareUrl },
    ],
  };

  return (
    <>
      <article>
        <header className="relative overflow-hidden border-b border-surface-line">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_25%_0%,#000_20%,transparent_75%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full blur-[120px]"
            style={{ backgroundColor: `${post.accent}1A` }}
          />
          <div className="container-page relative py-10 md:py-16">
            <nav aria-label="Trilha de navegação" className="flex flex-wrap items-center gap-1.5 text-xs text-ink-faint">
              <Link href="/" className="transition-colors hover:text-ink">
                Início
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/blog" className="transition-colors hover:text-ink">
                Blog
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-ink-soft">{post.category}</span>
            </nav>

            <div className="mt-7 max-w-3xl">
              <span
                className="inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
                style={{ backgroundColor: `${post.accent}15`, color: post.accent }}
              >
                {post.category}
              </span>
              <h1 className="mt-4 font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tightest text-ink sm:text-4xl md:text-[2.9rem]">
                {post.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">{post.excerpt}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
                  {initials(post.author)}
                </span>
                <div>
                  <p className="text-xs font-semibold text-ink">{post.author}</p>
                  <p className="text-[11px] text-ink-faint">{post.role}</p>
                </div>
                <span className="hidden h-6 w-px bg-surface-line sm:block" aria-hidden="true" />
                <div className="flex items-center gap-3 text-[11px] text-ink-faint">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readingTime}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="container-page py-12 md:py-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
            <div className="min-w-0">
              <div className="space-y-10">
                {post.sections.map((section, index) => (
                  <section key={section.heading} id={sectionId(index)} className="scroll-mt-28">
                    <h2 className="font-display text-2xl font-bold leading-tight tracking-tighter text-ink">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 40)} className="text-[15px] leading-7 text-ink-soft">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="mt-5 space-y-2.5 rounded-2xl border border-surface-line bg-surface-subtle p-5">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink-soft">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {section.quote ? (
                      <blockquote className="relative mt-6 overflow-hidden rounded-2xl border-l-4 border-brand bg-brand-tint/60 p-5 pl-6">
                        <Quote className="absolute right-4 top-4 h-8 w-8 text-brand/15" />
                        <p className="relative font-display text-base font-medium leading-relaxed text-ink">
                          {section.quote}
                        </p>
                      </blockquote>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="mt-12 rounded-3xl border border-surface-line bg-white p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                  Principais pontos
                </p>
                <ul className="mt-4 space-y-3">
                  {post.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex items-start gap-3 text-sm text-ink-soft">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[10px] font-bold text-brand">
                        {post.takeaways.indexOf(takeaway) + 1}
                      </span>
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-surface-line pt-6">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Voltar para o blog
                </Link>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-ink-faint">Compartilhar:</span>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-surface-line px-3 py-1.5 text-[11px] font-semibold text-ink-muted transition-colors hover:border-ink/25 hover:text-ink"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-surface-line px-3 py-1.5 text-[11px] font-semibold text-ink-muted transition-colors hover:border-ink/25 hover:text-ink"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-surface-line bg-surface-subtle p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                  Neste artigo
                </p>
                <ol className="mt-3 space-y-2.5">
                  {post.sections.map((section, index) => (
                    <li key={section.heading}>
                      <a
                        href={`#${sectionId(index)}`}
                        className="group flex items-start gap-2 text-xs leading-relaxed text-ink-muted transition-colors hover:text-ink"
                      >
                        <span className="mt-0.5 font-mono text-[10px] font-semibold text-brand">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-4 rounded-2xl border border-surface-line bg-white p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                  Sobre o autor
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-tint text-[11px] font-bold text-brand">
                    {initials(post.author)}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">{post.author}</p>
                    <p className="text-[10px] text-ink-faint">{post.role}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-ink p-5 text-white">
                <p className="font-display text-sm font-bold tracking-tight">
                  Quer revisar a operação da sua empresa?
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-white/60">
                  O time da Flash faz um diagnóstico com foco em PAT e política de benefícios.
                </p>
                <Link
                  href="/#proposta"
                  className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-brand"
                >
                  Pedir proposta
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="border-t border-surface-line bg-surface-subtle">
          <div className="container-page py-16 md:py-20">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold tracking-tighter text-ink">
                Continue lendo
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted transition-colors hover:text-ink"
              >
                Ver todos
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className={cn(
                    'group flex h-full flex-col rounded-2xl border border-surface-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-float',
                  )}
                >
                  <span
                    className="w-fit rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                    style={{ backgroundColor: `${item.accent}15`, color: item.accent }}
                  >
                    {item.category}
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold leading-snug tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-muted">
                    {item.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-brand">
                    Ler artigo
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        title="Do conteúdo à configuração, com o time da Flash."
        secondaryLabel="Ver soluções"
        secondaryHref="/beneficios"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
