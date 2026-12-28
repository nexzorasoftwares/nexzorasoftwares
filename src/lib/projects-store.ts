import fs from 'node:fs/promises';
import path from 'node:path';
import { projects as FALLBACK_PROJECTS, ProjectItem, SectorType } from '@/data/projects';
import { getSupabaseServerClient } from '@/lib/supabase';
import {
  addDeletedKey,
  assertVercelSupabaseWrite,
  getLocalDataDir,
  readDeletedKeys,
  removeDeletedKey,
} from '@/lib/local-json-store';

const PROJECTS_FILE = path.join(getLocalDataDir(), 'projects.json');
const DELETED_PROJECTS_FILE = 'deleted-projects.json';

interface SupabaseProjectRow {
  slug: string;
  code: string;
  name: string;
  tagline_en: string;
  tagline_it: string;
  sector: string;
  location: string;
  year: string;
  image: string;
  project_url?: string | null;
  featured_home?: boolean | null;
  summary_en: string;
  summary_it: string;
  scope_en: string;
  scope_it: string;
  materials?: unknown;
  artisan_regions?: unknown;
}

function mapRowToProject(row: SupabaseProjectRow): ProjectItem {
  return {
    slug: row.slug,
    code: row.code,
    name: row.name,
    taglineEn: row.tagline_en,
    taglineIt: row.tagline_it,
    sector: (row.sector as SectorType) || 'Residential',
    location: row.location,
    year: row.year,
    image: row.image,
    projectUrl: row.project_url ? String(row.project_url) : undefined,
    featuredHome: Boolean(row.featured_home),
    summaryEn: row.summary_en,
    summaryIt: row.summary_it,
    scopeEn: row.scope_en,
    scopeIt: row.scope_it,
    materials: Array.isArray(row.materials) ? row.materials.map(String) : [],
    artisanRegions: Array.isArray(row.artisan_regions)
      ? row.artisan_regions.map(String)
      : [],
  };
}

async function readLocalCustomProjects(): Promise<ProjectItem[]> {
  try {
    const raw = await fs.readFile(PROJECTS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ProjectItem[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalCustomProjects(list: ProjectItem[]): Promise<void> {
  await fs.mkdir(getLocalDataDir(), { recursive: true });
  await fs.writeFile(PROJECTS_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function mergeProjects(
  primary: ProjectItem[],
  secondary: ProjectItem[],
  deletedSlugs: Set<string>
): ProjectItem[] {
  const seen = new Set<string>();
  const result: ProjectItem[] = [];
  for (const item of [...primary, ...secondary]) {
    if (!item?.slug || deletedSlugs.has(item.slug) || seen.has(item.slug)) continue;
    seen.add(item.slug);
    result.push(item);
  }
  return result;
}

export async function readAllProjects(): Promise<ProjectItem[]> {
  const [localCustom, deletedSlugs] = await Promise.all([
    readLocalCustomProjects(),
    readDeletedKeys(DELETED_PROJECTS_FILE),
  ]);

  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!error && Array.isArray(data) && data.length > 0) {
        const dbProjects = (data as SupabaseProjectRow[]).map(mapRowToProject);
        return mergeProjects(localCustom, dbProjects, deletedSlugs);
      }
    } catch {
      // Fall back below
    }
  }

  return mergeProjects(localCustom, FALLBACK_PROJECTS, deletedSlugs);
}

export async function createProject(
  project: ProjectItem
): Promise<{ projects: ProjectItem[]; storage: 'supabase' | 'local-fallback' }> {
  await removeDeletedKey(DELETED_PROJECTS_FILE, project.slug);
  const supabase = getSupabaseServerClient();
  let lastError: { message?: string; code?: string } | null = null;
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .insert({
          slug: project.slug,
          code: project.code,
          name: project.name,
          tagline_en: project.taglineEn,
          tagline_it: project.taglineIt,
          sector: project.sector,
          location: project.location,
          year: project.year,
          image: project.image,
          project_url: project.projectUrl ?? '',
          featured_home: Boolean(project.featuredHome),
          summary_en: project.summaryEn,
          summary_it: project.summaryIt,
          scope_en: project.scopeEn,
          scope_it: project.scopeIt,
          materials: project.materials,
          artisan_regions: project.artisanRegions,
          sort_order: -Math.floor(Date.now() / 1000),
        })
        .select();

      if (!error && Array.isArray(data) && data.length > 0) {
        const all = await readAllProjects();
        return { projects: all, storage: 'supabase' };
      }
      lastError = error;
    } catch (err) {
      lastError = { message: err instanceof Error ? err.message : 'Supabase insert failed' };
    }
  }

  assertVercelSupabaseWrite('projects', Boolean(supabase), lastError);

  const localCustom = await readLocalCustomProjects();
  const updatedCustom = [
    project,
    ...localCustom.filter((p) => p.slug !== project.slug),
  ];
  await writeLocalCustomProjects(updatedCustom);
  const all = await readAllProjects();
  return { projects: all, storage: 'local-fallback' };
}

export async function updateProject(
  project: ProjectItem
): Promise<{ projects: ProjectItem[]; storage: 'supabase' | 'local-fallback' }> {
  const supabase = getSupabaseServerClient();
  let lastError: { message?: string; code?: string } | null = null;
  if (supabase) {
    try {
      const rowFields = {
        code: project.code,
        name: project.name,
        tagline_en: project.taglineEn,
        tagline_it: project.taglineIt,
        sector: project.sector,
        location: project.location,
        year: project.year,
        image: project.image,
        project_url: project.projectUrl ?? '',
        summary_en: project.summaryEn,
        summary_it: project.summaryIt,
        scope_en: project.scopeEn,
        scope_it: project.scopeIt,
        materials: project.materials,
      };

      const { data: updated, error: updateError } = await supabase
        .from('projects')
        .update(rowFields)
        .eq('slug', project.slug)
        .select();

      let saved = !updateError && Array.isArray(updated) && updated.length > 0;
      lastError = updateError;

      // Fallback projects from src/data/projects.ts may not exist in DB yet; upsert them on edit.
      if (!updateError && !saved) {
        const { data: upserted, error: upsertError } = await supabase
          .from('projects')
          .upsert(
            {
              slug: project.slug,
              ...rowFields,
              featured_home: Boolean(project.featuredHome),
              artisan_regions: project.artisanRegions,
              sort_order: 0,
            },
            { onConflict: 'slug' }
          )
          .select();
        saved = !upsertError && Array.isArray(upserted) && upserted.length > 0;
        lastError = upsertError;
      }

      if (saved) {
        const localCustom = await readLocalCustomProjects();
        if (localCustom.some((p) => p.slug === project.slug)) {
          await writeLocalCustomProjects(
            localCustom.map((p) => (p.slug === project.slug ? project : p))
          );
        }
        const all = await readAllProjects();
        return { projects: all, storage: 'supabase' };
      }
    } catch (err) {
      lastError = { message: err instanceof Error ? err.message : 'Supabase update failed' };
    }
  }

  assertVercelSupabaseWrite('projects', Boolean(supabase), lastError);

  const localCustom = await readLocalCustomProjects();
  const updatedCustom = [
    project,
    ...localCustom.filter((p) => p.slug !== project.slug),
  ];
  await writeLocalCustomProjects(updatedCustom);
  const all = await readAllProjects();
  return { projects: all, storage: 'local-fallback' };
}

export async function deleteProject(
  slug: string
): Promise<{ projects: ProjectItem[]; storage: 'supabase' | 'local-fallback' }> {
  let deletedInSupabase = false;
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .delete()
        .eq('slug', slug)
        .select();
      if (!error && Array.isArray(data) && data.length > 0) {
        deletedInSupabase = true;
      }
    } catch {
      // Ignore and handle locally
    }
  }

  const localCustom = await readLocalCustomProjects();
  if (localCustom.some((p) => p.slug === slug)) {
    await writeLocalCustomProjects(localCustom.filter((p) => p.slug !== slug));
  }

  if (!deletedInSupabase) {
    await addDeletedKey(DELETED_PROJECTS_FILE, slug);
  }

  const all = await readAllProjects();
  return {
    projects: all,
    storage: deletedInSupabase ? 'supabase' : 'local-fallback',
  };
}
