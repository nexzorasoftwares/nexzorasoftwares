import fs from 'node:fs/promises';
import path from 'node:path';
import { getSupabaseServerClient } from '@/lib/supabase';
import { assertVercelSupabaseWrite, getLocalDataDir } from '@/lib/local-json-store';
import {
  DEFAULT_SOCIAL_LINKS,
  normalizeSocialLinks,
  SocialLinkItem,
} from '@/lib/social-links';

const SOCIAL_LINKS_KEY = 'social_links';
const SOCIAL_LINKS_FILE = path.join(getLocalDataDir(), 'social-links.json');

async function readLocalSocialLinks(): Promise<SocialLinkItem[] | null> {
  try {
    const raw = await fs.readFile(SOCIAL_LINKS_FILE, 'utf8');
    return normalizeSocialLinks(JSON.parse(raw));
  } catch {
    return null;
  }
}

async function writeLocalSocialLinks(links: SocialLinkItem[]): Promise<void> {
  await fs.mkdir(getLocalDataDir(), { recursive: true });
  await fs.writeFile(SOCIAL_LINKS_FILE, JSON.stringify(links, null, 2), 'utf8');
}

export async function readSocialLinks(): Promise<SocialLinkItem[]> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', SOCIAL_LINKS_KEY)
        .maybeSingle();

      if (!error && Array.isArray(data?.value)) {
        return normalizeSocialLinks(data.value);
      }
    } catch {
      // Fall through to local fallback
    }
  }

  const local = await readLocalSocialLinks();
  return local ?? DEFAULT_SOCIAL_LINKS.map((item) => ({ ...item }));
}

export async function saveSocialLinks(
  rawLinks: unknown
): Promise<{ links: SocialLinkItem[]; storage: 'supabase' | 'local-fallback' }> {
  const normalized = normalizeSocialLinks(rawLinks);
  const supabase = getSupabaseServerClient();
  let lastError: { message?: string; code?: string } | null = null;

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .upsert(
          {
            key: SOCIAL_LINKS_KEY,
            value: normalized,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'key' }
        )
        .select('key');

      if (!error && Array.isArray(data) && data.length > 0) {
        if (!process.env.VERCEL) {
          await writeLocalSocialLinks(normalized).catch(() => {});
        }
        return { links: normalized, storage: 'supabase' };
      }
      lastError = error;
    } catch (err) {
      lastError = {
        message: err instanceof Error ? err.message : 'Supabase save failed',
      };
    }
  }

  if (process.env.VERCEL) {
    assertVercelSupabaseWrite('site_settings', Boolean(supabase), lastError);
  }

  await writeLocalSocialLinks(normalized);
  return { links: normalized, storage: 'local-fallback' };
}
