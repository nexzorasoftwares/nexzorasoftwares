import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ProjectsArchiveClient } from '@/components/work/ProjectsArchiveClient';
import { readWorkFilterSettings } from '@/lib/work-filters-store';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Work — Portfolio & Case Studies',
  description:
    'Explore websites, e-commerce platforms, SaaS dashboards, and native mobile applications engineered by Nexzora Softwares.',
  path: '/projects',
  keywords: ['software portfolio', 'web development projects', 'mobile app case studies'],
});

export default async function ProjectsPage() {
  const initialFilterSettings = await readWorkFilterSettings();
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ProjectsArchiveClient
        basePath="/projects"
        initialFilterSettings={initialFilterSettings}
      />
    </Suspense>
  );
}
