'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { loginLinks, megaMenus } from '@/data/flash-content';
import { cn } from '@/lib/utils';

import { EASE_OUT, MagneticButton } from '../motion/MotionPrimitives';
import { Icon } from '../shared/Icon';
import { Logo } from '../shared/Logo';
import { useProposal } from '../shared/ProposalProvider';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const { openProposal } = useProposal();
  const headerRef = useRef<HTMLElement>(null);
  const loginRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      const next = window.scrollY > 12;
      setScrolled((current) => (current === next ? current : next));
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setLoginOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveMenu(null);
        setLoginOpen(false);
      }
    }
    function onClickOutside(event: MouseEvent) {
      if (loginRef.current && !loginRef.current.contains(event.target as Node)) {
        setLoginOpen(false);
      }
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const openMenu = megaMenus.find((menu) => menu.id === activeMenu) ?? null;

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => {
        setActiveMenu(null);
        setLoginOpen(false);
      }}
      className={cn(
        'fixed inset-x-0 top-0 z-[60] transition-shadow duration-300',
        scrolled
          ? 'glass border-b border-surface-line/80 shadow-[0_8px_30px_-20px_rgba(15,23,42,0.35)]'
          : 'bg-white/70 backdrop-blur-sm',
      )}
    >
      <div className="container-page">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Logo />
            <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
              {megaMenus.map((menu) => {
                const isActive = activeMenu === menu.id;
                return (
                  <div
                    key={menu.id}
                    className="relative"
                    onMouseEnter={() => {
                      setActiveMenu(menu.id);
                      setLoginOpen(false);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`mega-${menu.id}`}
                      onClick={() => setActiveMenu(isActive ? null : menu.id)}
                      onFocus={() => setActiveMenu(menu.id)}
                      className={cn(
                        'relative flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-surface-subtle text-ink'
                          : 'text-ink-soft hover:text-ink',
                      )}
                    >
                      {menu.label}
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-200',
                          isActive ? 'rotate-180' : '',
                        )}
                      />
                      {isActive ? (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-brand"
                          transition={{ duration: 0.3, ease: EASE_OUT }}
                        />
                      ) : null}
                    </button>
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <div ref={loginRef} className="relative">
              <button
                type="button"
                aria-expanded={loginOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setLoginOpen((current) => !current);
                  setActiveMenu(null);
                }}
                className={cn(
                  'flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium transition-colors',
                  loginOpen ? 'bg-surface-subtle text-ink' : 'text-ink-soft hover:text-ink',
                )}
              >
                Entrar
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-200',
                    loginOpen ? 'rotate-180' : '',
                  )}
                />
              </button>

              <AnimatePresence>
                {loginOpen ? (
                  <motion.div
                    role="menu"
                    aria-label="Acessos"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="absolute right-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-surface-line bg-white p-2 shadow-lift"
                  >
                    {loginLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface-subtle"
                      >
                        <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-tint text-brand">
                          <Icon name="arrow-up-right" className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-ink">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">
                            {link.description}
                          </span>
                        </span>
                      </a>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <MagneticButton onClick={() => openProposal()} className="px-5 py-3">
              Contrate grátis
            </MagneticButton>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileOpen((current) => !current)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-line text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {openMenu ? (
          <motion.div
            id={`mega-${openMenu.id}`}
            key={openMenu.id}
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="absolute inset-x-0 top-[72px] hidden border-b border-neutral-200 bg-white shadow-2xl lg:block"
            onMouseEnter={() => setActiveMenu(openMenu.id)}
          >
            <div className="container-page py-7">
              <div className="grid gap-10 lg:grid-cols-[1fr_1fr_0.9fr]">
                {openMenu.columns.map((column) => (
                  <div key={column.title}>
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                      {column.title}
                    </p>
                    <div className="grid gap-1">
                      {column.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-neutral-50 focus-visible:bg-neutral-50"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF0F6] text-[#FF2279] transition-colors group-hover:bg-[#FFE3EF]">
                            <Icon name={item.icon} className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-[#FF2279]">
                              {item.label}
                              {item.badge ? (
                                <span className="rounded-full bg-[#FFF0F6] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#FF2279]">
                                  {item.badge}
                                </span>
                              ) : null}
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-ink-muted">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FF2279] to-[#D91663] p-5 text-white">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      Atendimento consultivo
                    </span>
                    <p className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                      Um especialista desenha a sua proposta.
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/90">
                      {openMenu.footnote ??
                        'Um especialista desenha a proposta com o seu contexto.'}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMenu(null);
                        openProposal();
                      }}
                      className="inline-flex h-10 items-center justify-between rounded-full bg-white px-4 text-sm font-semibold text-[#FF2279] transition-colors hover:bg-neutral-100"
                    >
                      Falar com especialista
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <Link
                      href={openMenu.href}
                      className="inline-flex h-10 items-center justify-between rounded-full border border-white/30 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
                    >
                      Conhecer a solução
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-[59] overflow-y-auto border-t border-surface-line bg-white px-5 pb-10 pt-4 lg:hidden"
          >
            <div className="space-y-2">
              {megaMenus.map((menu) => (
                <details key={menu.id} className="group rounded-2xl border border-surface-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {menu.label}
                    <ChevronDown className="h-4 w-4 text-ink-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="space-y-1 border-t border-surface-line px-2 py-2">
                    {menu.columns.flatMap((column) =>
                      column.items.map((item) => (
                        <Link
                          key={`${column.title}-${item.label}`}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink-soft hover:bg-surface-subtle"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-ink-faint" />
                        </Link>
                      )),
                    )}
                  </div>
                </details>
              ))}

              <div className="rounded-2xl border border-surface-line p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-faint">
                  Acessos
                </p>
                <div className="mt-2 grid gap-1">
                  {loginLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg px-2 py-2 text-sm text-ink-soft hover:bg-surface-subtle"
                    >
                      {link.label}
                      <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openProposal();
                }}
                className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white shadow-brand"
              >
                Contrate grátis
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
