'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Clock, Search } from 'lucide-react';

import type { BlogPost } from '@/data/types';
import { cn, formatDate } from '@/lib/utils';

const categories = ['Todos', 'PAT', 'Gestão de Pessoas', 'Despesas', 'Tendências'] as const;

function PostVisual({ post, large = false }: { post: BlogPost; large?: boolean }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden',
        large ? 'min-h-[220px] lg:min-h-full' : 'h-36',
      )}
      style={{
        background: `linear-gradient(135deg, ${post.accent}1F 0%, ${post.accent}0A 45%, #FFFFFF 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl"
        style={{ backgroundColor: `${post.accent}33` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 grid-pattern opacity-40"
      />
      <div className="relative flex h-full flex-col justify-between p-5">
        <span
          className="w-fit rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide shadow-sm backdrop-blur"
          style={{ color: post.accent }}
        >
          {post.category}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {post.tags.slice(0, large ? 3 : 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/60 bg-white/60 px-2 py-0.5 text-[10px] font-medium text-ink-soft backdrop-blur"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function PostMeta({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-faint">
      <span className="font-medium text-ink-soft">{post.author}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3 w-3" />
        {post.readingTime}
      </span>
    </div>
  );
}

export function BlogIndex({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>('Todos');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === 'Todos' || post.category === category;
      const matchesQuery =
        term.length === 0 ||
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.tags.some((tag) => tag.toLowerCase().includes(term));
      return matchesCategory && matchesQuery;
    });
  }, [category, posts, query]);

  const [featured, ...rest] = filtered;
  const total = filtered.length;

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-surface-line pb-6 md:flex-row md:items-center md:justify-between">
        <div
          className="flex gap-1 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filtrar por categoria"
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              onClick={() => setCategory(item)}
              className={cn(
                'whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                category === item
                  ? 'bg-ink text-white'
                  : 'text-ink-muted hover:bg-surface-sunken hover:text-ink',
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="relative block w-full md:w-64">
          <span className="sr-only">Buscar artigos</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar artigo"
            className="w-full rounded-full border border-surface-line bg-white py-2 pl-9 pr-3 text-xs text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
          />
        </label>
      </div>

      <p className="mt-4 text-xs text-ink-faint">
        {total} {total === 1 ? 'artigo encontrado' : 'artigos encontrados'}
      </p>

      {featured ? (
        <Link
          href={`/blog/${featured.slug}`}
          className="group mt-5 grid overflow-hidden rounded-4xl border border-surface-line bg-white transition-all hover:border-brand/25 hover:shadow-float lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="flex flex-col p-6 md:p-9">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand">
              <span className="h-1 w-1 rounded-full bg-brand" />
              Em destaque
            </span>
            <h2 className="mt-4 max-w-xl font-display text-2xl font-bold leading-[1.15] tracking-tighter text-ink md:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
              {featured.excerpt}
            </p>
            <div className="mt-5">
              <PostMeta post={featured} />
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
              Ler artigo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
          <PostVisual post={featured} large />
        </Link>
      ) : null}

      {rest.length > 0 ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-surface-line bg-white transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-float"
            >
              <PostVisual post={post} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-ink">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-ink-muted">
                  {post.excerpt}
                </p>
                <div className="mt-4 border-t border-surface-line pt-3">
                  <PostMeta post={post} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : null}

      {!featured ? (
        <div className="mt-10 rounded-3xl border border-dashed border-surface-line bg-surface-subtle p-10 text-center">
          <p className="font-display text-lg font-semibold text-ink">Nenhum artigo encontrado.</p>
          <p className="mt-1 text-sm text-ink-muted">
            Tente outra categoria ou termo de busca.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Todos');
              setQuery('');
            }}
            className="mt-4 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Limpar filtros
          </button>
        </div>
      ) : null}
    </div>
  );
}
