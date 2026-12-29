import type { Metadata } from 'next';

export const SITE_NAME = 'Nexzora Softwares';
export const SITE_TITLE = 'Nexzora Softwares — Beyond The Code';
export const SITE_DESCRIPTION =
  'Custom websites, mobile apps, SaaS platforms, and AI automation engineered for speed, reliability, and measurable growth.';

export const DEFAULT_KEYWORDS = [
  'Nexzora Softwares',
  'custom software development',
  'web development agency',
  'Next.js development',
  'mobile app development',
  'React Native apps',
  'Flutter app development',
  'AI automation agency',
  'SaaS engineering',
  'e-commerce website development',
];

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://nexzorasoftwares.vercel.app')
  ).replace(/\/$/, '');
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  image?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
  image,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  return {
    title,
    description,
    keywords: keywords ? [...keywords, ...DEFAULT_KEYWORDS.slice(0, 4)] : DEFAULT_KEYWORDS,
    alternates: {
      canonical: canonicalPath,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalPath,
      ...(image
        ? {
            images: [
              {
                url: image,
                alt: title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
