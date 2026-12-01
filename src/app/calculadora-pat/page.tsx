import type { Metadata } from 'next';
import { Clock, Info, Percent, Wallet } from 'lucide-react';

import { Calculator } from '@/components/home/Calculator';
import { MagneticButton } from '@/components/motion/MotionPrimitives';
import { CtaBand } from '@/components/shared/CtaBand';
import { FaqSimple } from '@/components/shared/FaqSimple';
import { PageHero } from '@/components/shared/PageHero';
import { ProposalCta } from '@/components/shared/ProposalCta';
import { SectionHeading } from '@/components/shared/Section';
import { calculatorFaq, pageCopy } from '@/data/flash-content';

const copy = pageCopy.calculadora;

const methodology = [
  {
    icon: Clock,
    title: 'Horas de gestão',
    description: '0,4h por colaborador/mês em conferência e suporte.',
  },
  {
    icon: Percent,
    title: 'Incentivo PAT',
    description: '15% de referência fiscal para empresas elegíveis.',
  },
  {
    icon: Wallet,
    title: 'Retrabalho administrativo',
    description: 'R$ 18 por colaborador/mês em conciliação evitada.',
  },
];

export const metadata: Metadata = {
  title: 'Calculadora PAT',
  description: copy.description,
  alternates: { canonical: '/calculadora-pat' },
};

export default function CalculadoraPage() {
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        highlight="processo manual"
        description={copy.description}
        path="/calculadora-pat"
        breadcrumb="Calculadora PAT"
        stats={copy.stats}
        actions={
          <>
            <ProposalCta
              label="Validar com especialista"
              seed={{ solution: 'Benefícios Flexíveis' }}
            />
            <MagneticButton href="/seguranca-juridica" variant="secondary">
              Entender o PAT
            </MagneticButton>
          </>
        }
      />

      <Calculator hideHeading />

      <section className="border-y border-surface-line bg-surface-subtle">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Metodologia"
            title="O cálculo é uma referência, não um substituto do estudo."
            highlight="uma referência"
            description="Três componentes dão ordem de grandeza. A proposta cruza a operação real."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {methodology.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-surface-line bg-white p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <item.icon className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p className="text-xs leading-relaxed text-amber-900">
              A simulação é estimativa e não constitui consultoria tributária. A economia fiscal
              depende do regime tributário, do enquadramento no PAT e da política de benefícios da
              empresa. O estudo da Flash considera esses fatores antes de qualquer proposta.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Perguntas frequentes"
              title="Premissas claras antes de levar o número para a diretoria."
              highlight="Premissas claras"
              description="O que entra, o que não entra e como validar a estimativa."
            />
            <div className="mt-7">
              <ProposalCta label="Pedir estudo detalhado" variant="secondary" />
            </div>
          </div>
          <FaqSimple items={calculatorFaq} />
        </div>
      </section>

      <CtaBand
        title="Transforme a estimativa em um plano de implantação."
        titleHighlight="plano de implantação"
        primaryLabel="Pedir estudo detalhado"
        seed={{ solution: 'Benefícios Flexíveis' }}
      />
    </>
  );
}
