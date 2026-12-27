import { AboutMetricsAndMap } from '@/components/about/AboutMetricsAndMap';
import { DeeplyItalianBanner } from '@/components/about/DeeplyItalianBanner';
import { CofoundersSection } from '@/components/about/CofoundersSection';
import { TeamGridSection } from '@/components/about/TeamGridSection';
import { AtelierMarqueeGallery } from '@/components/about/AtelierMarqueeGallery';
import { CtaSection } from '@/components/CtaSection';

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
