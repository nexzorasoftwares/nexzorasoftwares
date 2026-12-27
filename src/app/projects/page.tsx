import { Suspense } from 'react';
import { ProjectsArchiveClient } from '@/components/work/ProjectsArchiveClient';

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ProjectsArchiveClient basePath="/projects" />
    </Suspense>
  );
}
