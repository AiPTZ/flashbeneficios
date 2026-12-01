import type { Metadata } from 'next';

import { BlogIndex } from '@/components/blog/BlogIndex';
import { CtaBand } from '@/components/shared/CtaBand';
import { PageHero } from '@/components/shared/PageHero';
import { blogPosts, site } from '@/data/flash-content';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Conteúdo sobre PAT, benefícios flexíveis, despesas corporativas e gestão de pessoas para o RH decidir com segurança.',
  alternates: { canonical: '/blog' },
};

const sortedPosts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: `Blog ${site.name}`,
  url: `${site.url}/blog`,
  description:
    'Conteúdo sobre PAT, benefícios flexíveis, despesas corporativas e gestão de pessoas.',
  blogPost: sortedPosts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    url: `${site.url}/blog/${post.slug}`,
  })),
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog Flash"
        title="Conteúdo para decidir benefícios com menos achismo."
        highlight="menos achismo"
        description="PAT, despesas e rotina de RH sem juridiquês. O que muda na prática."
        path="/blog"
        breadcrumb="Blog"
      />

      <section className="container-page py-12 md:py-16">
        <BlogIndex posts={sortedPosts} />
      </section>

      <CtaBand
        title="Quer aplicar isso na sua operação?"
        description="O time da Flash ajuda a traduzir o conteúdo em política, configuração e cronograma de implantação."
        secondaryLabel="Ver soluções"
        secondaryHref="/beneficios"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
    </>
  );
}
