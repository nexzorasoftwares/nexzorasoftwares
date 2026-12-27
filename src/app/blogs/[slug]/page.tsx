import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/data/blogs';
import { readAllBlogs } from '@/lib/blogs-store';
import { BlogDetailClient } from '@/components/blogs/BlogDetailClient';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.id,
  }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allBlogs = await readAllBlogs();
  const matched = allBlogs.find((p) => p.id === slug);
  if (!matched) {
    notFound();
  }

  return <BlogDetailClient slug={matched.id} initialPosts={allBlogs} />;
}
