'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, MessageCircle, Search } from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';

import { faqItems, site } from '@/data/flash-content';
import { cn } from '@/lib/utils';

import { EASE_OUT } from '../motion/MotionPrimitives';
import { useProposal } from '../shared/ProposalProvider';
import { SectionHeading } from '../shared/Section';

export function Faq() {
  const { openProposal } = useProposal();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    if (!term) return faqItems;
    return faqItems.filter((item) => {
      const haystack = `${item.question} ${item.answer} ${item.category}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [deferredQuery]);

  const isStale = query !== deferredQuery;

  function toggle(question: string) {
    setOpenItems((current) =>
      current.includes(question)
        ? current.filter((item) => item !== question)
        : [...current, question],
    );
  }

  return (
    <section id="faq" className="scroll-mt-28 border-y border-surface-line bg-surface-subtle">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Perguntas frequentes"
              title="Respostas diretas antes da proposta."
              highlight="antes da proposta"
              description="Cartão, PAT, custos e implantação: respostas diretas."
            />

            <div className="mt-6 rounded-2xl border border-surface-line bg-white p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-tint text-brand">
                <MessageCircle className="h-4 w-4" />
              </span>
              <p className="mt-3 text-sm font-semibold text-ink">
                Ficou uma dúvida específica?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Fale com um especialista. Respondemos em até 1 dia útil, sem compromisso.
              </p>
              <button
                type="button"
                onClick={() => openProposal()}
                className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-full bg-ink text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Falar com especialista
              </button>
              <p className="mt-3 text-center text-[10px] text-ink-faint">
                {site.email}
              </p>
            </div>
          </div>

          <div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar por PAT, cartão, custo, prazo..."
                aria-label="Buscar nas perguntas frequentes"
                className="h-12 w-full rounded-full border border-surface-line bg-white pl-11 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
              />
            </div>

            <p className="mt-2.5 px-1 text-[11px] text-ink-faint" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'pergunta' : 'perguntas'}
              {deferredQuery ? ` para “${deferredQuery}”` : ''}
            </p>

            <div
              className={cn(
                'mt-3 space-y-2 transition-opacity duration-200',
                isStale ? 'opacity-60' : 'opacity-100',
              )}
            >
              {filtered.map((item, index) => {
                const isOpen = openItems.includes(item.question);
                return (
                  <div
                    key={item.question}
                    className={cn(
                      'overflow-hidden rounded-2xl border bg-white transition-colors',
                      isOpen ? 'border-brand/25 shadow-float' : 'border-surface-line',
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggle(item.question)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span>
                          <span className="block text-sm font-semibold leading-snug text-ink">
                            {item.question}
                          </span>
                          <span className="mt-1 inline-flex rounded-full bg-surface-subtle px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-ink-faint">
                            {item.category}
                          </span>
                        </span>
                        <span
                          className={cn(
                            'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200',
                            isOpen
                              ? 'rotate-180 border-brand bg-brand text-white'
                              : 'border-surface-line text-ink-muted',
                          )}
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={`faq-answer-${index}`}
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduce ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm leading-relaxed text-ink-muted">
                            {item.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}

              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-surface-line bg-white p-8 text-center">
                  <p className="text-sm font-semibold text-ink">Nenhuma pergunta encontrada.</p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Tente outro termo ou fale direto com o time comercial.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      openProposal();
                    }}
                    className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-brand px-5 text-xs font-semibold text-white"
                  >
                    Falar com especialista
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
