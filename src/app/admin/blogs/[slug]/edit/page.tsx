'use client';

import { useParams } from 'next/navigation';
import { BlogFormWorkspace } from '@/components/admin/BlogFormWorkspace';

export default function EditBlogPage() {
  const params = useParams<{ slug: string }>();
  const blogId = decodeURIComponent(params?.slug || '');
  return <BlogFormWorkspace mode="edit" blogId={blogId} />;
}
