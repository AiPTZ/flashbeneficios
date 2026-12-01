'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { EASE_OUT } from '../motion/MotionPrimitives';
import { ProposalForm, type ProposalSeed } from './ProposalForm';

interface ProposalContextValue {
  openProposal: (seed?: ProposalSeed) => void;
  closeProposal: () => void;
  isOpen: boolean;
}

const ProposalContext = createContext<ProposalContextValue | null>(null);

export function useProposal(): ProposalContextValue {
  const context = useContext(ProposalContext);
  if (!context) {
    throw new Error('useProposal precisa estar dentro de ProposalProvider');
  }
  return context;
}

export function ProposalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [seed, setSeed] = useState<ProposalSeed>({});
  const [nonce, setNonce] = useState(0);
  const pathname = usePathname();

  const openProposal = useCallback((nextSeed?: ProposalSeed) => {
    setSeed(nextSeed ?? {});
    setNonce((current) => current + 1);
    setIsOpen(true);
  }, []);

  const closeProposal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const value = useMemo(
    () => ({ openProposal, closeProposal, isOpen }),
    [openProposal, closeProposal, isOpen],
  );

  return (
    <ProposalContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {isOpen ? (
          <ProposalModal
            key={nonce}
            seed={seed}
            onClose={closeProposal}
          />
        ) : null}
      </AnimatePresence>
    </ProposalContext.Provider>
  );
}

function ProposalModal({
  seed,
  onClose,
}: {
  seed: ProposalSeed;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const node = dialogRef.current;
      if (!node) return;
      const focusables = Array.from(
        node.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="proposal-modal-title"
        initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="relative z-10 max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-surface-line bg-white p-6 shadow-lift sm:rounded-3xl sm:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-brand">Peça uma proposta</p>
            <h2
              id="proposal-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tighter text-ink"
            >
              Vamos desenhar a operação da sua empresa.
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-ink-muted">
              Duas etapas rápidas. Você recebe um estudo com valores, cronograma e
              enquadramento PAT.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário de proposta"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-surface-line text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ProposalForm variant="modal" seed={seed} onDone={onClose} />
      </motion.div>
    </div>
  );
}
