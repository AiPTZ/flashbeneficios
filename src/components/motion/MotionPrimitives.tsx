'use client';

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import Link from 'next/link';
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}

export function FadeInUp({ children, className, delay = 0 }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial={reduce ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-70px' }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: RevealProps) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

export const StaggerReveal = StaggerContainer;

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}

const counterFormatters = new Map<number, Intl.NumberFormat>();

function getFormatter(decimals: number): Intl.NumberFormat {
  const cached = counterFormatters.get(decimals);
  if (cached) return cached;
  const formatter = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  counterFormatters.set(decimals, formatter);
  return formatter;
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
  duration = 1.6,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const displayRef = useRef(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      displayRef.current = value;
      setDisplay(value);
      return;
    }

    const controls = animate(displayRef.current, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        displayRef.current = latest;
        setDisplay(latest);
      },
    });

    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  const formatter = getFormatter(decimals);
  const formatted = `${prefix}${formatter.format(display)}${suffix}`;
  const finalLabel = `${prefix}${formatter.format(value)}${suffix}`;

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{formatted}</span>
      <span className="sr-only">{finalLabel}</span>
    </span>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark' | 'outlineLight';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white shadow-brand hover:bg-brand-hover focus-visible:bg-brand-hover',
  secondary:
    'bg-white text-ink border border-surface-line hover:border-ink/25 hover:bg-surface-subtle',
  ghost: 'bg-transparent text-ink hover:bg-surface-sunken',
  dark: 'bg-ink text-white hover:bg-slate-800',
  outlineLight:
    'border border-white/20 bg-white/[0.04] text-white hover:bg-white/10',
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  ariaLabel,
  type = 'button',
}: MagneticButtonProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== 'mouse') return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-9, Math.min(9, relX * 0.16)));
    y.set(Math.max(-6, Math.min(6, relY * 0.16)));
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const classes = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-200 ${buttonVariants[variant]} ${className ?? ''}`;

  const shimmer = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 blur-md transition-opacity duration-300 group-hover:animate-shimmer group-hover:opacity-100"
    />
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className="inline-flex"
    >
      {href ? (
        href.startsWith('http') ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={classes}
            aria-label={ariaLabel}
          >
            {shimmer}
            <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
          </a>
        ) : (
          <Link href={href} className={classes} aria-label={ariaLabel}>
            {shimmer}
            <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
          </Link>
        )
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={classes}
          aria-label={ariaLabel}
        >
          {shimmer}
          <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
        </button>
      )}
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const scaleX = useTransform(smooth, (latest) => latest);

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-brand-sweep"
    />
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotColor?: string;
}

export function SpotlightCard({
  children,
  className,
  spotColor = 'rgba(255, 46, 126, 0.16)',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  }

  const style = {
    '--spot-color': spotColor,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      style={style}
      className={`group relative overflow-hidden ${className ?? ''}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 0%), var(--spot-color), transparent 65%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function Parallax({
  children,
  offset = 28,
  className,
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}
