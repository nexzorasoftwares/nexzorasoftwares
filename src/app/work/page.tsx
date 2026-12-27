import { Suspense } from 'react';
import { ProjectsArchiveClient } from '@/components/work/ProjectsArchiveClient';

export default function WorkPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ProjectsArchiveClient basePath="/work" />
    </Suspense>
  );
}
