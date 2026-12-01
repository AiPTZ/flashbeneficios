import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  action?: React.ReactNode;
}

export function HighlightedText({
  text,
  highlight,
  className,
}: {
  text: string;
  highlight?: string;
  className?: string;
}) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;

  const [before, ...rest] = text.split(highlight);

  return (
    <>
      {before}
      <span className={cn('text-gradient-brand', className)}>{highlight}</span>
      {rest.join(highlight)}
    </>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  className,
  action,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-2xl', centered ? 'mx-auto' : '')}>
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tighter text-ink sm:text-4xl md:text-[2.85rem]">
          <HighlightedText text={title} highlight={highlight} />
        </h2>
        {description ? (
          <p className="mt-4 text-base leading-relaxed text-ink-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className={cn(centered ? 'mt-2' : 'shrink-0')}>{action}</div> : null}
    </div>
  );
}

export function StatStrip({
  stats,
  className,
}: {
  stats: { value: string; label: string }[];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        'grid grid-cols-1 divide-y divide-surface-line rounded-2xl border border-surface-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0',
        className,
      )}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="px-6 py-5">
          <dt className="font-display text-2xl font-bold tracking-tighter text-ink">
            {stat.value}
          </dt>
          <dd className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-faint">
            {stat.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
