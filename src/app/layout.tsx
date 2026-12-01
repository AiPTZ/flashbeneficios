import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgressBar } from '@/components/motion/MotionPrimitives';
import { ProposalProvider } from '@/components/shared/ProposalProvider';
import { site } from '@/data/flash-content';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Flash Benefícios | Benefícios, despesas e pessoas em uma plataforma',
    template: '%s | Flash Benefícios',
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  keywords: [
    'benefícios flexíveis',
    'cartão de benefícios',
    'vale refeição',
    'vale alimentação',
    'PAT',
    'gestão de despesas corporativas',
    'cartão corporativo',
    'RH',
    'Flash Benefícios',
    'Visa',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: site.url,
    siteName: site.name,
    title: 'Flash Benefícios | Benefícios, despesas e pessoas em uma plataforma',
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Flash Benefícios',
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FF2E7E',
  colorScheme: 'light',
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  description: site.description,
  email: site.email,
  areaServed: 'BR',
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: site.commercialEmail,
      availableLanguage: ['pt-BR'],
    },
  ],
  sameAs: site.socials.map((social) => social.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">
        <ProposalProvider>
          <ScrollProgressBar />
          <a
            href="#conteudo"
            className="sr-only z-[80] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Pular para o conteúdo
          </a>
          <Navbar />
          <main id="conteudo" className="pt-[72px]">
            {children}
          </main>
          <Footer />
        </ProposalProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
