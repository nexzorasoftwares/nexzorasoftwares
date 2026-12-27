import mediaManifest from '@/data/media-manifest.json';

const MANIFEST = mediaManifest as Record<string, string>;
const IMAGEKIT_ENDPOINT = (
  process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/9nkmdolzh'
).replace(/\/$/, '');

/**
 * Resolves a local /images/... or /videos/... asset path to its uploaded ImageKit CDN URL.
 * Falls back gracefully to the local asset path if an entry is missing from the manifest.
 */
export function resolveMediaUrl(localPath: string): string {
  if (!localPath) return localPath;
  if (localPath.startsWith('http://') || localPath.startsWith('https://')) {
    return localPath;
  }
  const normalized = localPath.startsWith('/') ? localPath : `/${localPath}`;
  if (MANIFEST[normalized]) {
    return MANIFEST[normalized];
  }
  if (normalized.startsWith('/images/')) {
    return `${IMAGEKIT_ENDPOINT}/md-softwares${normalized}`;
  }
  return normalized;
}
