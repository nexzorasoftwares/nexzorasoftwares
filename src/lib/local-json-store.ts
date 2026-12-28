import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

export function getLocalDataDir(): string {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), 'nexzora-softwares-data');
  }
  return path.join(process.cwd(), '.data');
}

export function assertVercelSupabaseWrite(
  table: string,
  supabaseConfigured: boolean,
  supabaseError?: { message?: string; code?: string } | null
): void {
  if (!process.env.VERCEL) return;
  if (!supabaseConfigured) {
    throw new Error(
      `Supabase is not configured in Vercel Environment Variables (cannot save ${table}).`
    );
  }
  const detail = supabaseError?.message || 'Unknown Supabase error';
  const hint =
    supabaseError?.code === '42501'
      ? ` Run supabase/schema.sql in Supabase SQL Editor to grant table permissions on "${table}".`
      : '';
  throw new Error(`Database error saving ${table}: ${detail}.${hint}`);
}

export async function readDeletedKeys(fileName: string): Promise<Set<string>> {
  try {
    const raw = await fs.readFile(path.join(getLocalDataDir(), fileName), 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

export async function addDeletedKey(fileName: string, key: string): Promise<void> {
  const current = await readDeletedKeys(fileName);
  current.add(key);
  const dir = getLocalDataDir();
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(
    path.join(dir, fileName),
    JSON.stringify(Array.from(current), null, 2),
    'utf8'
  );
}

export async function removeDeletedKey(fileName: string, key: string): Promise<void> {
  const current = await readDeletedKeys(fileName);
  if (!current.has(key)) return;
  current.delete(key);
  const dir = getLocalDataDir();
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(
    path.join(dir, fileName),
    JSON.stringify(Array.from(current), null, 2),
    'utf8'
  );
}
