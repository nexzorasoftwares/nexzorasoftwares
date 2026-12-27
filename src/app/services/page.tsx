import { ServicesHeroReveal } from '@/components/services/ServicesHeroReveal';
import { CategoriesGrid } from '@/components/services/CategoriesGrid';
import { ContextsShowcase } from '@/components/services/ContextsShowcase';
import { CtaSection } from '@/components/CtaSection';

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
