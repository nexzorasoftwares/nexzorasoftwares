import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Engineering Blog & Insights',
  description:
    'Technical guides on Next.js, scalable SaaS architecture, mobile engineering, cloud infrastructure, and production AI workflows.',
  path: '/blogs',
  keywords: ['software engineering blog', 'AI engineering', 'SaaS architecture', 'Cloud DevOps'],
});

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
