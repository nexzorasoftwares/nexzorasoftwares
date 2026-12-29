import fs from 'node:fs/promises';
import path from 'node:path';
import { getSupabaseServerClient } from '@/lib/supabase';
import { assertVercelSupabaseWrite, getLocalDataDir } from '@/lib/local-json-store';
import {
  DEFAULT_WORK_FILTER_SETTINGS,
  normalizeWorkFilterSettings,
  WorkFilterSettings,
} from '@/lib/work-filters';

const WORK_FILTERS_KEY = 'work_filters';
const WORK_FILTERS_FILE = path.join(getLocalDataDir(), 'work-filters.json');

async function readLocalWorkFilterSettings(): Promise<WorkFilterSettings | null> {
  try {
    const raw = await fs.readFile(WORK_FILTERS_FILE, 'utf8');
    return normalizeWorkFilterSettings(JSON.parse(raw));
  } catch {
    return null;
  }
}

async function writeLocalWorkFilterSettings(
  settings: WorkFilterSettings
): Promise<void> {
  await fs.mkdir(getLocalDataDir(), { recursive: true });
  await fs.writeFile(WORK_FILTERS_FILE, JSON.stringify(settings, null, 2), 'utf8');
}

export async function readWorkFilterSettings(): Promise<WorkFilterSettings> {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', WORK_FILTERS_KEY)
        .maybeSingle();

      if (!error && data?.value) {
        return normalizeWorkFilterSettings(data.value);
      }
    } catch {
      // Fall through to local fallback
    }
  }

  const local = await readLocalWorkFilterSettings();
  return local ?? normalizeWorkFilterSettings(DEFAULT_WORK_FILTER_SETTINGS);
}

export async function saveWorkFilterSettings(
  rawSettings: unknown
): Promise<{ settings: WorkFilterSettings; storage: 'supabase' | 'local-fallback' }> {
  const normalized = normalizeWorkFilterSettings(rawSettings);
  const supabase = getSupabaseServerClient();
  let lastError: { message?: string; code?: string } | null = null;

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .upsert(
          {
            key: WORK_FILTERS_KEY,
            value: normalized,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'key' }
        )
        .select('key');

      if (!error && Array.isArray(data) && data.length > 0) {
        if (!process.env.VERCEL) {
          await writeLocalWorkFilterSettings(normalized).catch(() => {});
        }
        return { settings: normalized, storage: 'supabase' };
      }
      lastError = error;
    } catch (err) {
      lastError = {
        message: err instanceof Error ? err.message : 'Supabase save failed',
      };
    }
  }

  if (process.env.VERCEL) {
    const missingTable =
      lastError?.code === '42P01' ||
      lastError?.code === 'PGRST205' ||
      Boolean(lastError?.message?.toLowerCase().includes('site_settings'));
    if (missingTable) {
      throw new Error(
        'Table "site_settings" is missing in Supabase. Run the updated supabase/schema.sql in Supabase SQL Editor first.'
      );
    }
    assertVercelSupabaseWrite('site_settings', Boolean(supabase), lastError);
  }

  await writeLocalWorkFilterSettings(normalized);
  return { settings: normalized, storage: 'local-fallback' };
}
