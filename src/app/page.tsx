import type { Metadata } from 'next';

import { Calculator } from '@/components/home/Calculator';
import { Cases } from '@/components/home/Cases';
import { Comparison } from '@/components/home/Comparison';
import { Faq } from '@/components/home/Faq';
import { Hero } from '@/components/home/Hero';
import { InteractiveProductTour } from '@/components/home/InteractiveProductTour';
import { ProductPillars } from '@/components/home/ProductPillars';
import { SecurityPat } from '@/components/home/SecurityPat';
import { SocialProof } from '@/components/home/SocialProof';
import { ProposalSection } from '@/components/shared/ProposalSection';
import { JsonLd } from '@/components/shared/Section';
import { faqItems, site } from '@/data/flash-content';

export const metadata: Metadata = {
  title: 'Flash Benefícios | Benefícios, despesas e pessoas em uma plataforma',
  description: site.description,
  alternates: { canonical: '/' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <ProductPillars />
      <InteractiveProductTour />
      <SecurityPat />
      <Calculator />
      <Comparison />
      <Cases />
      <Faq />
      <ProposalSection />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
