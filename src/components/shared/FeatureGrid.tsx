import { cn } from '@/lib/utils';

import { StaggerContainer, StaggerItem } from '../motion/MotionPrimitives';
import { Icon } from './Icon';

interface FeatureGridProps {
  features: { title: string; description: string; icon: string }[];
  accent?: string;
  tint?: string;
  columns?: 2 | 3;
  className?: string;
}

export function FeatureGrid({
  features,
  accent = '#FF2E7E',
  tint = '#FFF0F6',
  columns = 3,
  className,
}: FeatureGridProps) {
  return (
    <StaggerContainer
      className={cn(
        'grid gap-4',
        columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3',
        className,
      )}
    >
      {features.map((feature) => (
        <StaggerItem key={feature.title}>
          <article className="group relative h-full overflow-hidden rounded-2xl border border-surface-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_22px_45px_-24px_rgba(255,46,126,0.45)]">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand/60 via-brand/25 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6"
              style={{ backgroundColor: tint, color: accent }}
            >
              <Icon name={feature.icon} className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-ink">
              {feature.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              {feature.description}
            </p>
          </article>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
