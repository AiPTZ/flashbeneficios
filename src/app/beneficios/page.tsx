import type { Metadata } from 'next';

import { MagneticButton } from '@/components/motion/MotionPrimitives';
import { CtaBand } from '@/components/shared/CtaBand';
import { FaqSimple } from '@/components/shared/FaqSimple';
import { FeatureGrid } from '@/components/shared/FeatureGrid';
import { PageHero } from '@/components/shared/PageHero';
import { BenefitsMockup } from '@/components/shared/PillarMockups';
import { ProcessSteps } from '@/components/shared/ProcessSteps';
import { ProposalCta } from '@/components/shared/ProposalCta';
import { SectionHeading } from '@/components/shared/Section';
import { benefitsDetail, benefitsFaq, benefitsSteps, pageCopy } from '@/data/flash-content';

const copy = pageCopy.beneficios;

export const metadata: Metadata = {
  title: 'Benefícios Flexíveis',
  description: copy.description,
  alternates: { canonical: '/beneficios' },
};

export default function BeneficiosPage() {
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        highlight="rotina real"
        description={copy.description}
        path="/beneficios"
        breadcrumb="Benefícios Flexíveis"
        stats={copy.stats}
        actions={
          <>
            <ProposalCta label="Pedir proposta" seed={{ solution: 'Benefícios Flexíveis' }} />
            <MagneticButton href="/calculadora-pat" variant="secondary">
              Simular economia
            </MagneticButton>
          </>
        }
      />

      <section className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Sete categorias"
              title="Um cartão. Sete saldos. A regra certa para cada uso."
              highlight="Sete saldos"
              description="Refeição e alimentação separadas. Cada uso tem limite e regra."
            />
            <div className="mt-8 rounded-3xl border border-surface-line bg-surface-subtle p-5 sm:p-8">
              <BenefitsMockup />
            </div>
          </div>

          <div>
            <FeatureGrid features={benefitsDetail} columns={2} />
            <div className="mt-6 rounded-2xl border border-surface-line bg-white p-5">
              <p className="text-sm leading-relaxed text-ink-muted">
                <span className="font-semibold text-ink">Rede aceita:</span> 12 milhões de locais
                Visa, com MCC validado na compra.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-surface-line bg-surface-subtle">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Implantação"
            title="Do diagnóstico ao primeiro uso em até 15 dias."
            highlight="15 dias"
            description="Configuração conduzida com RH e financeiro."
          />
          <div className="mt-10">
            <ProcessSteps steps={benefitsSteps} />
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Perguntas frequentes"
              title="O que o RH pergunta antes de decidir."
              highlight="antes de decidir"
              description="Se a dúvida não estiver aqui, o time comercial responde."
            />
            <div className="mt-7">
              <ProposalCta label="Falar com especialista" variant="secondary" />
            </div>
          </div>
          <FaqSimple items={benefitsFaq} />
        </div>
      </section>

      <CtaBand
        titleHighlight="da planilha"
        seed={{ solution: 'Benefícios Flexíveis' }}
      />
    </>
  );
}
