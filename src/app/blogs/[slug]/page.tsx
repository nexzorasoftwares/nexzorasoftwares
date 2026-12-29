import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/data/blogs';
import { readAllBlogs } from '@/lib/blogs-store';
import { BlogDetailClient } from '@/components/blogs/BlogDetailClient';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const allBlogs = await readAllBlogs();
  const post = allBlogs.find((p) => p.id === slug);
  if (!post) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'Requested engineering article could not be found.',
      path: `/blogs/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: post.titleEn,
    description: post.excerptEn,
    path: `/blogs/${post.id}`,
    keywords: [post.category, ...post.tags],
    type: 'article',
    image: post.image,
  });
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

  const siteUrl = getSiteUrl();
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: matched.titleEn,
    description: matched.excerptEn,
    image: matched.image,
    url: `${siteUrl}/blogs/${matched.id}`,
    author: {
      '@type': 'Person',
      name: matched.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/icon.png`,
      },
    },
    keywords: matched.tags.join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BlogDetailClient slug={matched.id} initialPosts={allBlogs} />
    </>
  );
}
