import fs from 'node:fs';
import path from 'node:path';
import mediaManifest from '@/data/media-manifest.json';

function readEnvLocalValue(key: string): string {
  try {
    const envPath = path.join(process.cwd(), '.env.local');
    const content = fs.readFileSync(envPath, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIndex = line.indexOf('=');
      if (eqIndex <= 0) continue;
      if (line.slice(0, eqIndex).trim() !== key) continue;
      let value = line.slice(eqIndex + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      return value;
    }
  } catch {
    // Ignore missing/unreadable .env.local
  }
  return '';
}

export function getImageKitConfig() {
  const endpoint = (
    readEnvLocalValue('NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT') ||
    process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT ||
    'https://ik.imagekit.io/9nkmdolzh'
  )
    .trim()
    .replace(/\/$/, '');

  const privateKey = (
    readEnvLocalValue('IMAGEKIT_PRIVATE_KEY') ||
    process.env.IMAGEKIT_PRIVATE_KEY ||
    ''
  ).trim();

  return {
    endpoint,
    privateKey,
    authHeader: privateKey
      ? `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}`
      : '',
  };
}

export function extractImageKitFilePath(rawUrl: string): string | null {
  const value = String(rawUrl ?? '').trim();
  if (!value) return null;

  const cleanUrl = value.split('#')[0].split('?')[0];
  const { endpoint } = getImageKitConfig();

  if (cleanUrl.startsWith(`${endpoint}/`)) {
    try {
      const parsed = new URL(cleanUrl);
      const endpointPath = new URL(endpoint).pathname.replace(/\/$/, '');
      let filePath = decodeURIComponent(parsed.pathname);
      if (endpointPath && filePath.startsWith(`${endpointPath}/`)) {
        filePath = filePath.slice(endpointPath.length);
      }
      return filePath.startsWith('/') ? filePath : `/${filePath}`;
    } catch {
      const suffix = cleanUrl.slice(endpoint.length);
      return suffix.startsWith('/') ? suffix : `/${suffix}`;
    }
  }

  return null;
}

const STATIC_MANIFEST_PATHS = new Set<string>(
  Object.values(mediaManifest as Record<string, string>)
    .map((url) => extractImageKitFilePath(url))
    .filter((p): p is string => Boolean(p))
);

export async function deleteImageKitAssetIfUnused(
  candidateUrl: string,
  stillReferencedUrls: Iterable<string>
): Promise<{
  deleted: boolean;
  reason?: 'not-imagekit' | 'missing-key' | 'static-asset' | 'still-referenced' | 'not-found' | 'api-error';
  filePath?: string;
}> {
  const filePath = extractImageKitFilePath(candidateUrl);
  if (!filePath) {
    return { deleted: false, reason: 'not-imagekit' };
  }

  if (STATIC_MANIFEST_PATHS.has(filePath)) {
    return { deleted: false, reason: 'static-asset', filePath };
  }

  for (const url of stillReferencedUrls) {
    if (extractImageKitFilePath(url) === filePath) {
      return { deleted: false, reason: 'still-referenced', filePath };
    }
  }

  const { authHeader } = getImageKitConfig();
  if (!authHeader) {
    return { deleted: false, reason: 'missing-key', filePath };
  }

  const lastSlash = filePath.lastIndexOf('/');
  const folder = lastSlash > 0 ? filePath.slice(0, lastSlash) : '/';
  const fileName = lastSlash >= 0 ? filePath.slice(lastSlash + 1) : filePath;
  if (!fileName) {
    return { deleted: false, reason: 'not-found', filePath };
  }

  try {
    const listUrl = `https://api.imagekit.io/v1/files?path=${encodeURIComponent(
      folder
    )}&name=${encodeURIComponent(fileName)}&limit=10`;
    const listRes = await fetch(listUrl, {
      headers: { Authorization: authHeader },
      cache: 'no-store',
    });

    if (!listRes.ok) {
      return { deleted: false, reason: 'api-error', filePath };
    }

    const files = (await listRes.json()) as Array<{
      fileId?: string;
      filePath?: string;
      name?: string;
    }>;
    if (!Array.isArray(files) || files.length === 0) {
      return { deleted: false, reason: 'not-found', filePath };
    }

    const target =
      files.find((f) => f.filePath === filePath) ??
      files.find((f) => f.name === fileName);

    if (!target?.fileId) {
      return { deleted: false, reason: 'not-found', filePath };
    }

    const delRes = await fetch(
      `https://api.imagekit.io/v1/files/${encodeURIComponent(target.fileId)}`,
      {
        method: 'DELETE',
        headers: { Authorization: authHeader },
        cache: 'no-store',
      }
    );

    if (!delRes.ok) {
      return { deleted: false, reason: 'api-error', filePath };
    }

    return { deleted: true, filePath };
  } catch {
    return { deleted: false, reason: 'api-error', filePath };
  }
}
