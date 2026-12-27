import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.join(process.cwd(), '.data');

export async function readDeletedKeys(fileName: string): Promise<Set<string>> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, fileName), 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

export async function addDeletedKey(fileName: string, key: string): Promise<void> {
  const current = await readDeletedKeys(fileName);
  current.add(key);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(
    path.join(DATA_DIR, fileName),
    JSON.stringify(Array.from(current), null, 2),
    'utf8'
  );
}

export async function removeDeletedKey(fileName: string, key: string): Promise<void> {
  const current = await readDeletedKeys(fileName);
  if (!current.has(key)) return;
  current.delete(key);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(
    path.join(DATA_DIR, fileName),
    JSON.stringify(Array.from(current), null, 2),
    'utf8'
  );
}
