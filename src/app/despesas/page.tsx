import type { Metadata } from 'next';
import { Check, X } from 'lucide-react';

import { MagneticButton } from '@/components/motion/MotionPrimitives';
import { CtaBand } from '@/components/shared/CtaBand';
import { FaqSimple } from '@/components/shared/FaqSimple';
import { FeatureGrid } from '@/components/shared/FeatureGrid';
import { PageHero } from '@/components/shared/PageHero';
import { ExpenseMockup } from '@/components/shared/PillarMockups';
import { ProcessSteps } from '@/components/shared/ProcessSteps';
import { ProposalCta } from '@/components/shared/ProposalCta';
import { SectionHeading } from '@/components/shared/Section';
import { expenseFaq, expenseFeatures, expenseSteps, pageCopy } from '@/data/flash-content';

const copy = pageCopy.despesas;

const before = [
  'Recibo por WhatsApp, e-mail e papel.',
  'Aprovação depende de quem está online.',
  'Planilha desatualizada no fechamento.',
  'Financeiro caça comprovante e classificação.',
];

const after = [
  'Política aplicada no cartão.',
  'Alçada por valor, área e projeto.',
  'Transação conciliada em tempo real.',
  'Relatório classificado para o ERP.',
];

export const metadata: Metadata = {
  title: 'Gestão de Despesas',
  description: copy.description,
  alternates: { canonical: '/despesas' },
};

export default function DespesasPage() {
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        highlight="mesmo fluxo"
        description={copy.description}
        path="/despesas"
        breadcrumb="Gestão de Despesas"
        stats={copy.stats}
        actions={
          <>
            <ProposalCta label="Pedir proposta" seed={{ solution: 'Gestão de Despesas (Flash Expense)' }} />
            <MagneticButton href="/calculadora-pat" variant="secondary">
              Calcular economia
            </MagneticButton>
          </>
        }
      />

      <section className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Flash Expense"
              title="A política de despesas sai do documento e entra no fluxo."
              highlight="entra no fluxo"
              description="A regra vive no cartão. O financeiro revisa exceções, não a base."
            />
            <div className="mt-8">
              <FeatureGrid features={expenseFeatures} columns={2} />
            </div>
          </div>
          <div className="lg:sticky lg:top-28">
            <div className="rounded-3xl border border-surface-line bg-surface-subtle p-5 sm:p-8">
              <ExpenseMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-surface-line bg-surface-subtle">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Antes e depois"
            title="O mesmo gasto, dois níveis de controle."
            highlight="dois níveis de controle"
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border border-surface-line bg-white p-6 md:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-semibold text-rose-700">
                <X className="h-3 w-3" />
                Operação manual
              </span>
              <ul className="mt-5 space-y-3">
                {before.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                      <X className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-brand/20 bg-white p-6 shadow-float md:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/10 blur-3xl"
              />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-brand-tint px-3 py-1 text-[11px] font-semibold text-brand">
                <Check className="h-3 w-3" strokeWidth={3} />
                Com Flash Expense
              </span>
              <ul className="relative mt-5 space-y-3">
                {after.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Como funciona"
          title="Quatro etapas, nenhuma planilha paralela."
          highlight="nenhuma planilha"
          description="A política é desenhada uma vez e vale em cada compra."
        />
        <div className="mt-10">
          <ProcessSteps steps={expenseSteps} />
        </div>
      </section>

      <section className="container-page pb-16 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Perguntas frequentes"
              title="Do cartão ao ERP, sem zona cinzenta."
              highlight="sem zona cinzenta"
              description="Integrações, alçadas e comprovação antes de migrar."
            />
            <div className="mt-7">
              <ProposalCta label="Falar com especialista" variant="secondary" />
            </div>
          </div>
          <FaqSimple items={expenseFaq} />
        </div>
      </section>

      <CtaBand
        title="Troque o reembolso manual por uma política que se aplica sozinha."
        titleHighlight="política que se aplica sozinha"
        seed={{ solution: 'Gestão de Despesas (Flash Expense)' }}
      />
    </>
  );
}
