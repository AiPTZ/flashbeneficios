import { Activity, Search, Settings2, UserPlus } from 'lucide-react';

const stepIcons = [Search, Settings2, UserPlus, Activity];

export function ProcessSteps({
  steps,
}: {
  steps: { title: string; description: string }[];
}) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => {
        const StepIcon = stepIcons[index] ?? Activity;
        return (
          <li
            key={step.title}
            className="group relative overflow-hidden rounded-2xl border border-surface-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_22px_45px_-24px_rgba(255,46,126,0.4)]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand/60 via-brand/25 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand">
                <StepIcon className="h-5 w-5" />
              </span>
              <span className="font-display text-sm font-extrabold tracking-tight text-brand/70">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-ink">
              {step.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{step.description}</p>
          </li>
        );
      })}
    </ol>
  );
}
