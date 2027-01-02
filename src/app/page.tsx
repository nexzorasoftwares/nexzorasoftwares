import type { Metadata } from 'next';
import { Hero } from '@/components/hero/Hero';
import { CraftSection } from '@/components/CraftSection';
import { VideoShowcaseSection } from '@/components/VideoShowcaseSection';
import { FourPillarsSection } from '@/components/FourPillarsSection';
import { ComplexitySection } from '@/components/ComplexitySection';
import { TechTreeSection } from '@/components/TechTreeSection';
import { MilanHeritageSection } from '@/components/MilanHeritageSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { CtaSection } from '@/components/CtaSection';
import { buildPageMetadata, SITE_DESCRIPTION, SITE_TITLE } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: '/',
});

export default function HomePage() {
  return (
    <main className="relative">
      <Hero />
      <div className="relative z-20">
        <CraftSection />
        <VideoShowcaseSection />
        <FourPillarsSection />
        <ComplexitySection />
        <TechTreeSection />
        <MilanHeritageSection />
        <ReviewsSection />
        <CtaSection />
      </div>
    </main>
  );
}
