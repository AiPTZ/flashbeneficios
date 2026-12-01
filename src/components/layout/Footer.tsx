import { Apple, ArrowUpRight, Play, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

import { footerColumns, site } from '@/data/flash-content';

import { Logo, VisaMark } from '../shared/Logo';

const seals = [
  { label: 'Visa', icon: 'visa' },
  { label: 'PAT', icon: 'pat' },
  { label: 'LGPD', icon: 'lgpd' },
  { label: 'Great Place to Work', icon: 'gptw' },
] as const;

function SealPill({ label, icon }: { label: string; icon: string }) {
  return (
    <div
      aria-label={label}
      className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2"
    >
      {icon === 'visa' ? (
        <VisaMark className="text-sm text-white" />
      ) : (
        <>
          <ShieldCheck className="h-4 w-4 text-white/60" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-wide text-white/70">{label}</span>
        </>
      )}
    </div>
  );
}

function AppBadge({
  store,
  icon,
}: {
  store: string;
  icon: React.ReactNode;
}) {
  return (
    <div
      aria-label={`App Flash disponível na ${store}`}
      className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2"
    >
      <span className="text-white">{icon}</span>
      <span className="leading-tight">
        <span className="block text-[9px] uppercase tracking-[0.12em] text-white/50">
          Baixar na
        </span>
        <span className="block text-xs font-semibold text-white">{store}</span>
      </span>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-pattern opacity-[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-brand/15 blur-[120px]"
      />

      <div className="container-page relative">
        <div className="grid gap-12 border-b border-white/10 py-14 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Benefícios, despesas e pessoas em uma única plataforma. Cartão Visa,
              segurança jurídica PAT, gestão simples para o RH e sem taxas de envio, emissão, manutenção e reemissão.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {seals.map((seal) => (
                <SealPill key={seal.label} label={seal.label} icon={seal.icon} />
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <AppBadge store="App Store" icon={<Apple className="h-5 w-5" />} />
              <AppBadge store="Google Play" icon={<Play className="h-5 w-5" />} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">
                  {column.title}
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith('http') ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-white/65 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p className="text-xs text-white/50">
              {site.legalName} · {site.location}
            </p>
            <p className="text-xs text-white/40">
              {site.supportHours} · {site.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/politica-de-privacidade"
              className="text-xs text-white/50 transition-colors hover:text-white"
            >
              Privacidade e LGPD
            </Link>
            <Link
              href="/termos-de-uso"
              className="text-xs text-white/50 transition-colors hover:text-white"
            >
              Termos de uso
            </Link>
            <a
              href="https://www.linkedin.com/company/flash-beneficios"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/50 transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/flashbeneficios"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/50 transition-colors hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 py-5">
          <p className="text-[11px] leading-relaxed text-white/35">
            Flash Benefícios é uma plataforma de benefícios corporativos. O cartão é emitido
            por instituição financeira parceira, com bandeira Visa. Benefícios com
            natureza PAT seguem a Lei 6.321/76, a Lei 14.442/22 e o Decreto 10.854/21. Os
            resultados apresentados em cases são estimativas das empresas citadas e podem
            variar conforme o contexto de cada operação.
          </p>
        </div>
      </div>
    </footer>
  );
}
