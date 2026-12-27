import { notFound } from 'next/navigation';
import { SERVICES_DATA, ServiceSlug } from '@/data/services';
import { ServiceDetailClient } from '@/components/services/ServiceDetailClient';

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }));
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

  return <ServiceDetailClient slug={matched.slug as ServiceSlug} />;
}
