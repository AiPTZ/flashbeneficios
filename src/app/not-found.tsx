import Link from 'next/link';
import { ArrowLeft, Compass, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,#000_20%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]"
      />
      <div className="container-page relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-tint text-brand">
          <Compass className="h-6 w-6" />
        </span>
        <p className="mt-6 font-display text-sm font-extrabold uppercase tracking-[0.2em] text-brand">
          Erro 404
        </p>
        <h1 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-tight tracking-tightest text-ink sm:text-4xl">
          Esta página saiu do saldo.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
          O endereço não existe ou foi movido. Volte para o início ou explore as soluções da Flash.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-brand transition-colors hover:bg-brand-hover"
          >
            <Home className="h-4 w-4" />
            Ir para o início
          </Link>
          <Link
            href="/beneficios"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-surface-line bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/25 hover:bg-surface-subtle"
          >
            Ver benefícios
            <ArrowLeft className="h-4 w-4 rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
