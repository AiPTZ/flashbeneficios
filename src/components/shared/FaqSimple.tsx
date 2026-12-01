import { ChevronDown } from 'lucide-react';

import type { FaqItem } from '@/data/types';

export function FaqSimple({ items, title }: { items: FaqItem[]; title?: string }) {
  return (
    <div>
      {title ? (
        <h3 className="mb-3 font-display text-lg font-semibold tracking-tight text-ink">{title}</h3>
      ) : null}
      <div className="space-y-2">
        {items.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-surface-line bg-white px-5 py-4 open:border-brand/25 open:shadow-float"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
