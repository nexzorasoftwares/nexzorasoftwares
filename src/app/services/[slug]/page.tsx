import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICES_DATA, ServiceSlug } from '@/data/services';
import { ServiceDetailClient } from '@/components/services/ServiceDetailClient';
import { buildPageMetadata, getSiteUrl, SITE_NAME } from '@/lib/seo';

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found',
      description: 'Requested engineering service could not be found.',
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${service.titleEn} — ${service.taglineEn}`,
    description: service.descriptionEn,
    path: `/services/${service.slug}`,
    keywords: [service.titleEn, ...service.techStack],
    image: service.heroImage,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const matched = SERVICES_DATA.find((s) => s.slug === slug);
  if (!matched) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: matched.titleEn,
    description: matched.descriptionEn,
    url: `${siteUrl}/services/${matched.slug}`,
    image: matched.heroImage,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <ServiceDetailClient slug={matched.slug as ServiceSlug} />
    </>
  );
}
