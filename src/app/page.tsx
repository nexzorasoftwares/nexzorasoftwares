import type { Metadata } from 'next';
import { HeroSectorsStage } from '@/components/HeroSectorsStage';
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
      <div className="relative">
        <HeroSectorsStage />
        <div className="relative z-20">
          <CraftSection />
        </div>
      </div>
      <div className="relative z-20">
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
