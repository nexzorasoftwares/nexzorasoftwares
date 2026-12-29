import type { Metadata } from 'next';
import { ServicesHeroReveal } from '@/components/services/ServicesHeroReveal';
import { CategoriesGrid } from '@/components/services/CategoriesGrid';
import { ContextsShowcase } from '@/components/services/ContextsShowcase';
import { CtaSection } from '@/components/CtaSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services — Web, Mobile Apps, AI & Custom Software',
  description:
    'End-to-end engineering services: high-converting websites, iOS & Android apps, AI workflow automation, and scalable SaaS software.',
  path: '/services',
  keywords: ['web development', 'mobile app development', 'AI automation', 'custom software'],
});

export default function ServicesPage() {
  return (
    <main>
      <ServicesHeroReveal />
      <CategoriesGrid />
      <ContextsShowcase />
      <CtaSection />
    </main>
  );
}
