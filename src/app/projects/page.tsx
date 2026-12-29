import { Suspense } from 'react';
import { ProjectsArchiveClient } from '@/components/work/ProjectsArchiveClient';
import { readWorkFilterSettings } from '@/lib/work-filters-store';

export const dynamic = 'force-dynamic';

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
