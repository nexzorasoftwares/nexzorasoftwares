import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us — Start Your Software Project',
  description:
    'Book a discovery call with Nexzora Softwares to plan your website, mobile app, SaaS product, or AI automation system.',
  path: '/contact',
  keywords: ['contact software agency', 'hire Next.js developers', 'start software project'],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
