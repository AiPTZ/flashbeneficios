import type { MetadataRoute } from 'next';

import { blogPosts, site } from '@/data/flash-content';

const staticRoutes: { path: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/beneficios', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/despesas', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pessoas', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/seguranca-juridica', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/calculadora-pat', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/politica-de-privacidade', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/termos-de-uso', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = staticRoutes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const posts = blogPosts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T12:00:00-03:00`),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
