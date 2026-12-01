import type { Metadata } from 'next';

import { MagneticButton } from '@/components/motion/MotionPrimitives';
import { CtaBand } from '@/components/shared/CtaBand';
import { FaqSimple } from '@/components/shared/FaqSimple';
import { FeatureGrid } from '@/components/shared/FeatureGrid';
import { PageHero } from '@/components/shared/PageHero';
import { PeopleMockup } from '@/components/shared/PillarMockups';
import { ProcessSteps } from '@/components/shared/ProcessSteps';
import { ProposalCta } from '@/components/shared/ProposalCta';
import { SectionHeading } from '@/components/shared/Section';
import { pageCopy, peopleFaq, peopleFeatures, peopleSteps } from '@/data/flash-content';

const copy = pageCopy.pessoas;

const programs = [
  {
    title: 'Reconhecimento com saldo',
    description: 'Créditos flexíveis para celebrar entregas e tempo de casa.',
    items: ['Critério claro e comunicado', 'Saldo flexível no cartão', 'Histórico por área'],
  },
  {
    title: 'Clima em pulsos curtos',
    description: 'Pulsos curtos com leitura por time e evolução entre ciclos.',
    items: ['Pulsos de 2 minutos', 'Corte por time e unidade', 'Evolução entre ciclos'],
  },
  {
    title: 'Comunicação segmentada',
    description: 'Avisos e campanhas para quem importa, no app.',
    items: ['Segmentação por cargo', 'Campanhas sazonais', 'Aviso de benefício e saldo'],
  },
];

export const metadata: Metadata = {
  title: 'Pessoas & Engajamento',
  description: copy.description,
  alternates: { canonical: '/pessoas' },
};

export default function PessoasPage() {
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        highlight="mesmo lugar"
        description={copy.description}
        path="/pessoas"
        breadcrumb="Pessoas & Engajamento"
        stats={copy.stats}
        actions={
          <>
            <ProposalCta label="Pedir proposta" seed={{ solution: 'Pessoas & Engajamento' }} />
            <MagneticButton href="/beneficios" variant="secondary">
              Ver benefícios
            </MagneticButton>
          </>
        }
      />

      <section className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Pessoas"
              title="Engajamento não se resolve com um e-mail anual."
              highlight="não se resolve"
              description="Reconhecimento, clima e comunicação no app do colaborador."
            />
            <div className="mt-8 rounded-3xl border border-surface-line bg-surface-subtle p-5 sm:p-8">
              <PeopleMockup />
            </div>
          </div>
          <div>
            <FeatureGrid features={peopleFeatures} columns={2} />
          </div>
        </div>
      </section>

      <section className="border-y border-surface-line bg-surface-subtle">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Programas"
            title="Três frentes que o RH consegue rodar sem projeto paralelo."
            highlight="sem projeto paralelo"
            description="Cada programa tem escopo, critério e leitura de resultado."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {programs.map((program) => (
              <article
                key={program.title}
                className="flex h-full flex-col rounded-3xl border border-surface-line bg-white p-6"
              >
                <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {program.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-surface-line pt-4">
                  {program.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-ink-soft">
                      <span className="h-1 w-1 rounded-full bg-brand" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Implantação"
          title="A primeira campanha pode entrar no ar em duas semanas."
          highlight="duas semanas"
          description="Objetivo, critério, orçamento e comunicação. A Flash configura."
        />
        <div className="mt-10">
          <ProcessSteps steps={peopleSteps} />
        </div>
      </section>

      <section className="container-page pb-16 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Perguntas frequentes"
              title="Reconhecer sem criar expectativa errada."
              highlight="expectativa errada"
              description="Critério, tributação e comunicação sem ruído."
            />
            <div className="mt-7">
              <ProposalCta label="Falar com especialista" variant="secondary" />
            </div>
          </div>
          <FaqSimple items={peopleFaq} />
        </div>
      </section>

      <CtaBand
        title="Reconhecimento e clima no mesmo app em que o time já vive."
        titleHighlight="mesmo app"
        secondaryLabel="Conhecer benefícios"
        secondaryHref="/beneficios"
        seed={{ solution: 'Pessoas & Engajamento' }}
      />
    </>
  );
}
