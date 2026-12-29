import type { Metadata } from 'next';
import { AboutMetricsAndMap } from '@/components/about/AboutMetricsAndMap';
import { DeeplyItalianBanner } from '@/components/about/DeeplyItalianBanner';
import { CofoundersSection } from '@/components/about/CofoundersSection';
import { TeamGridSection } from '@/components/about/TeamGridSection';
import { AtelierMarqueeGallery } from '@/components/about/AtelierMarqueeGallery';
import { CtaSection } from '@/components/CtaSection';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us — Engineering Team & Studio',
  description:
    'Meet the co-founders and senior full-stack, mobile, and AI engineers behind Nexzora Softwares.',
  path: '/about',
  keywords: ['Nexzora Softwares team', 'software engineering studio', 'MD Irshad'],
});

export default function AboutPage() {
  return (
    <main>
      <AboutMetricsAndMap />
      <DeeplyItalianBanner />
      <CofoundersSection />
      <TeamGridSection />
      <AtelierMarqueeGallery />
      <CtaSection />
    </main>
  );
}
