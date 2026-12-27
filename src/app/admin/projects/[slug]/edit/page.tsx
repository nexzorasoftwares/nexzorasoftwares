'use client';

import { useParams } from 'next/navigation';
import { ProjectFormWorkspace } from '@/components/admin/ProjectFormWorkspace';

export default function EditProjectPage() {
  const params = useParams<{ slug: string }>();
  const slug = decodeURIComponent(params?.slug || '');
  return <ProjectFormWorkspace mode="edit" slug={slug} />;
}
