import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy',
  description: 'Cookie usage and preferences policy for Nexzora Softwares.',
  path: '/cookie-policy',
});

export default function CookiePolicyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
