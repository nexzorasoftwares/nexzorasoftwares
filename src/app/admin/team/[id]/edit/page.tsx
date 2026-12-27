'use client';

import { useParams } from 'next/navigation';
import { TeamFormWorkspace } from '@/components/admin/TeamFormWorkspace';

export default function EditTeamMemberPage() {
  const params = useParams<{ id: string }>();
  const memberId = decodeURIComponent(params?.id || '');
  return <TeamFormWorkspace mode="edit" memberId={memberId} />;
}
