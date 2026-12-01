export type CategoryId =
  | 'refeicao'
  | 'alimentacao'
  | 'mobilidade'
  | 'cultura'
  | 'livre';

export interface BenefitTransaction {
  merchant: string;
  amount: number;
  when: string;
  kind: string;
}

export interface BenefitCategory {
  id: CategoryId;
  label: string;
  amount: number;
  color: string;
  tint: string;
  icon: string;
  description: string;
  merchants: string[];
  transactions: BenefitTransaction[];
}

export interface Metric {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  display?: string;
  label: string;
  detail: string;
}

export interface MegaMenuItem {
  label: string;
  description: string;
  href: string;
  icon: string;
  badge?: string;
}

export interface MegaMenuColumn {
  title: string;
  items: MegaMenuItem[];
}

export interface MegaMenu {
  id: string;
  label: string;
  href: string;
  columns: MegaMenuColumn[];
  footnote?: string;
}

export interface LoginLink {
  label: string;
  description: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Pillar {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: string;
  tint: string;
  bullets: Feature[];
  stats: { label: string; value: string }[];
}

export interface SpotlightRule {
  title: string;
  description: string;
  detail: string;
  icon: string;
  tag: string;
}

export interface ComplianceLaw {
  code: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  criterion: string;
  flash: string;
  traditional: string;
}

export interface CaseStudy {
  id: string;
  company: string;
  segment: 'Tecnologia' | 'Indústria' | 'Varejo & Serviços';
  monogram: string;
  accent: string;
  quote: string;
  author: string;
  role: string;
  employees: string;
  solution: string;
  metrics: { value: string; label: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'PAT' | 'Cartão' | 'Gestão' | 'Implantação';
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  quote?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: 'PAT' | 'Gestão de Pessoas' | 'Despesas' | 'Tendências';
  author: string;
  role: string;
  date: string;
  readingTime: string;
  accent: string;
  tags: string[];
  sections: BlogSection[];
  takeaways: string[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}
