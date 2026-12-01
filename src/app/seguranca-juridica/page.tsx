import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check, FileCheck2, Lock, Mail } from 'lucide-react';

import { MagneticButton } from '@/components/motion/MotionPrimitives';
import { SpotlightCard } from '@/components/motion/MotionPrimitives';
import { CtaBand } from '@/components/shared/CtaBand';
import { FaqSimple } from '@/components/shared/FaqSimple';
import { Icon } from '@/components/shared/Icon';
import { PageHero } from '@/components/shared/PageHero';
import { ProposalCta } from '@/components/shared/ProposalCta';
import { SectionHeading } from '@/components/shared/Section';
import { complianceLaws, pageCopy, patRules, securityFaq, site } from '@/data/flash-content';

const copy = pageCopy.seguranca;

const providerChecklist = [
  'Inscrição ativa no PAT e enquadramento compatível.',
  'MCC validado na autorização da compra.',
  'Saldos segregados por natureza.',
  'Relatórios por categoria e centro de custo.',
  'Tratamento de dados conforme a LGPD.',
  'Suporte jurídico e operacional na implantação.',
];

const lgpdPrinciples = [
  {
    title: 'Finalidade',
    description: 'Dados usados apenas para operar o contrato.',
  },
  {
    title: 'Minimização',
    description: 'Coletamos o necessário para cadastro e suporte.',
  },
  {
    title: 'Segurança',
    description: 'Acesso por perfil e trilha de auditoria.',
  },
  {
    title: 'Transparência',
    description: 'Titular e empresa sabem o que é tratado.',
  },
];

export const metadata: Metadata = {
  title: 'Segurança Jurídica',
  description: copy.description,
  alternates: { canonical: '/seguranca-juridica' },
};

export default function SegurancaPage() {
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        highlight="protege a empresa"
        description={copy.description}
        path="/seguranca-juridica"
        breadcrumb="Segurança Jurídica"
        stats={copy.stats}
        actions={
          <>
            <ProposalCta
              label="Falar com especialista"
              seed={{ solution: 'Benefícios Flexíveis' }}
            />
            <MagneticButton href="/calculadora-pat" variant="secondary">
              Simular economia
            </MagneticButton>
          </>
        }
      />

      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Controles"
          title="Três camadas entre a política e a transação."
          highlight="Três camadas"
          description="Regra, tecnologia e documentação operando juntas."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {patRules.map((rule) => (
            <SpotlightCard
              key={rule.title}
              className="h-full rounded-3xl border border-surface-line bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  <Icon name={rule.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-surface-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-faint">
                  {rule.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">
                {rule.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{rule.description}</p>
              <p className="mt-4 rounded-xl bg-surface-subtle p-3 text-xs leading-relaxed text-ink-soft">
                {rule.detail}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="border-y border-surface-line bg-surface-subtle">
        <div className="container-page py-16 md:py-24">
          <SectionHeading
            eyebrow="Base legal"
            title="O que sustenta o benefício, na prática."
            highlight="na prática"
            description="Normas que o jurídico precisa mapear antes de mudar o modelo."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {complianceLaws.map((law) => (
              <article
                key={law.code}
                className="flex h-full flex-col rounded-2xl border border-surface-line bg-white p-6"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-brand">
                  {law.code}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-ink">
                  {law.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{law.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="lgpd" className="container-page scroll-mt-28 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="LGPD"
              title="Dados pessoais tratados com finalidade e rastro."
              highlight="finalidade e rastro"
              description="A Flash atua como operadora, com papéis e finalidades definidos."
            />
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href="/politica-de-privacidade" variant="secondary">
                Ler política de privacidade
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-surface-line bg-white p-4">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <div>
                <p className="text-xs font-semibold text-ink">Canal do titular e do DPO</p>
                <a
                  href={`mailto:privacidade@${site.domain}`}
                  className="mt-0.5 block text-sm text-ink-muted underline decoration-surface-line underline-offset-4 hover:text-ink"
                >
                  privacidade@{site.domain}
                </a>
              </div>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {lgpdPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-surface-line bg-white p-5"
              >
                <Lock className="h-4 w-4 text-brand" />
                <h3 className="mt-3 font-display text-sm font-semibold tracking-tight text-ink">
                  {principle.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-surface-line bg-surface-subtle">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Due diligence"
                title="Seis perguntas para qualquer fornecedor de benefícios."
                highlight="Seis perguntas"
                description="Use na próxima reunião comercial. A resposta mostra o controle real."
              />
            </div>
            <ul className="grid gap-3">
              {providerChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-surface-line bg-white p-4"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-ink-soft">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="termos" className="container-page scroll-mt-28 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Termos e política"
              title="Documentos públicos, sem letra miúda escondida."
              highlight="sem letra miúda"
              description="Termos, privacidade e canal do titular antes da contratação."
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                title: 'Termos de uso',
                description: 'Acesso, obrigações e limites de responsabilidade.',
                href: '/termos-de-uso',
              },
              {
                title: 'Política de privacidade',
                description: 'Dados, finalidades e direitos do titular.',
                href: '/politica-de-privacidade',
              },
            ].map((doc) => (
              <Link
                key={doc.href}
                href={doc.href}
                className="group flex h-full flex-col rounded-2xl border border-surface-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-float"
              >
                <FileCheck2 className="h-5 w-5 text-brand" />
                <h3 className="mt-3 font-display text-sm font-semibold text-ink">{doc.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-muted">
                  {doc.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                  Ler documento
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-16 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Perguntas frequentes"
              title="Conformidade sem resposta vaga."
              highlight="sem resposta vaga"
              description="PAT, encargos e comprovação: o que o jurídico leva à mesa."
            />
            <div className="mt-7">
              <ProposalCta label="Falar com especialista" variant="secondary" />
            </div>
          </div>
          <FaqSimple items={securityFaq} />
        </div>
      </section>

      <CtaBand
        title="Coloque o jurídico e o RH na mesma conversa, com a mesma base."
        titleHighlight="mesma base"
        secondaryLabel="Ver calculadora PAT"
        seed={{ solution: 'Plataforma completa' }}
      />
    </>
  );
}
