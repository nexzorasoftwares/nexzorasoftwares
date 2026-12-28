import fs from 'node:fs/promises';
import path from 'node:path';
import { FALLBACK_TEAM, TeamMemberRecord } from '@/lib/cms';
import { getSupabaseServerClient } from '@/lib/supabase';
import {
  addDeletedKey,
  assertVercelSupabaseWrite,
  getLocalDataDir,
  readDeletedKeys,
  removeDeletedKey,
} from '@/lib/local-json-store';

const TEAM_FILE = path.join(getLocalDataDir(), 'team.json');
const DELETED_TEAM_FILE = 'deleted-team.json';

interface SupabaseTeamRow {
  id: string;
  name: string;
  role_en: string;
  role_it: string;
  group_name: string;
  image: string;
  sort_order?: number | null;
}

function mapRowToTeamMember(row: SupabaseTeamRow): TeamMemberRecord {
  return {
    id: row.id,
    name: row.name,
    roleEn: row.role_en,
    roleIt: row.role_it,
    groupName: row.group_name === 'Co-Founder' ? 'Co-Founder' : 'Team',
    image: row.image,
    sortOrder: typeof row.sort_order === 'number' ? row.sort_order : 0,
  };
}

async function readLocalCustomTeam(): Promise<TeamMemberRecord[]> {
  try {
    const raw = await fs.readFile(TEAM_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TeamMemberRecord[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalCustomTeam(list: TeamMemberRecord[]): Promise<void> {
  await fs.mkdir(getLocalDataDir(), { recursive: true });
  await fs.writeFile(TEAM_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function mergeTeam(
  primary: TeamMemberRecord[],
  secondary: TeamMemberRecord[],
  deletedIds: Set<string>
): TeamMemberRecord[] {
  const seen = new Set<string>();
  const merged: TeamMemberRecord[] = [];
  for (const item of [...primary, ...secondary]) {
    if (!item?.id || deletedIds.has(item.id) || seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push(item);
  }
  return merged.sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function readAllTeamMembers(): Promise<TeamMemberRecord[]> {
  const [localCustom, deletedIds] = await Promise.all([
    readLocalCustomTeam(),
    readDeletedKeys(DELETED_TEAM_FILE),
  ]);

  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!error && Array.isArray(data) && data.length > 0) {
        const dbTeam = (data as SupabaseTeamRow[]).map(mapRowToTeamMember);
        return mergeTeam(localCustom, dbTeam, deletedIds);
      }
    } catch {
      // Fall back below
    }
  }

  return mergeTeam(localCustom, FALLBACK_TEAM, deletedIds);
}

export async function createTeamMember(
  member: TeamMemberRecord
): Promise<{ team: TeamMemberRecord[]; storage: 'supabase' | 'local-fallback' }> {
  await removeDeletedKey(DELETED_TEAM_FILE, member.id);
  const supabase = getSupabaseServerClient();
  let lastError: { message?: string; code?: string } | null = null;
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .insert({
          id: member.id,
          name: member.name,
          role_en: member.roleEn,
          role_it: member.roleIt,
          group_name: member.groupName,
          image: member.image,
          sort_order: member.sortOrder,
        })
        .select();

      if (!error && Array.isArray(data) && data.length > 0) {
        const all = await readAllTeamMembers();
        return { team: all, storage: 'supabase' };
      }
      lastError = error;
    } catch (err) {
      lastError = { message: err instanceof Error ? err.message : 'Supabase insert failed' };
    }
  }

  assertVercelSupabaseWrite('team_members', Boolean(supabase), lastError);

  const localCustom = await readLocalCustomTeam();
  const updatedCustom = [member, ...localCustom.filter((m) => m.id !== member.id)];
  await writeLocalCustomTeam(updatedCustom);
  const all = await readAllTeamMembers();
  return { team: all, storage: 'local-fallback' };
}

export async function updateTeamMember(
  member: TeamMemberRecord
): Promise<{ team: TeamMemberRecord[]; storage: 'supabase' | 'local-fallback' }> {
  const supabase = getSupabaseServerClient();
  let lastError: { message?: string; code?: string } | null = null;
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .upsert(
          {
            id: member.id,
            name: member.name,
            role_en: member.roleEn,
            role_it: member.roleIt,
            group_name: member.groupName,
            image: member.image,
            sort_order: member.sortOrder,
          },
          { onConflict: 'id' }
        )
        .select();

      if (!error && Array.isArray(data) && data.length > 0) {
        const localCustom = await readLocalCustomTeam();
        if (localCustom.some((m) => m.id === member.id)) {
          await writeLocalCustomTeam(
            localCustom.map((m) => (m.id === member.id ? member : m))
          );
        }
        const all = await readAllTeamMembers();
        return { team: all, storage: 'supabase' };
      }
      lastError = error;
    } catch (err) {
      lastError = { message: err instanceof Error ? err.message : 'Supabase update failed' };
    }
  }

  assertVercelSupabaseWrite('team_members', Boolean(supabase), lastError);

  const localCustom = await readLocalCustomTeam();
  const updatedCustom = [member, ...localCustom.filter((m) => m.id !== member.id)];
  await writeLocalCustomTeam(updatedCustom);
  const all = await readAllTeamMembers();
  return { team: all, storage: 'local-fallback' };
}

export async function deleteTeamMember(
  id: string
): Promise<{ team: TeamMemberRecord[]; storage: 'supabase' | 'local-fallback' }> {
  let deletedInSupabase = false;
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id)
        .select();
      if (!error && Array.isArray(data) && data.length > 0) {
        deletedInSupabase = true;
      }
    } catch {
      // Ignore and handle locally
    }
  }

  const localCustom = await readLocalCustomTeam();
  if (localCustom.some((m) => m.id === id)) {
    await writeLocalCustomTeam(localCustom.filter((m) => m.id !== id));
  }

  if (!deletedInSupabase) {
    await addDeletedKey(DELETED_TEAM_FILE, id);
  }

  const all = await readAllTeamMembers();
  return {
    team: all,
    storage: deletedInSupabase ? 'supabase' : 'local-fallback',
  };
}

export async function reorderTeamMembers(
  orderedIds: string[]
): Promise<{ team: TeamMemberRecord[]; storage: 'supabase' | 'local-fallback' }> {
  const current = await readAllTeamMembers();
  const byId = new Map(current.map((member) => [member.id, member]));
  const seen = new Set<string>();
  const reordered: TeamMemberRecord[] = [];

  for (const id of orderedIds) {
    if (!id || seen.has(id)) continue;
    const match = byId.get(id);
    if (match) {
      seen.add(id);
      reordered.push(match);
    }
  }

  for (const member of current) {
    if (!seen.has(member.id)) {
      seen.add(member.id);
      reordered.push(member);
    }
  }

  const normalized = reordered.map((member, index) => ({
    ...member,
    sortOrder: index + 1,
  }));

  let savedInSupabase = false;
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const results = await Promise.all(
        normalized.map((member) =>
          supabase
            .from('team_members')
            .update({ sort_order: member.sortOrder })
            .eq('id', member.id)
            .select('id')
        )
      );
      savedInSupabase = results.every(
        (res) => !res.error && Array.isArray(res.data) && res.data.length > 0
      );
    } catch {
      savedInSupabase = false;
    }
  }

  const localCustom = await readLocalCustomTeam();
  if (!savedInSupabase) {
    await writeLocalCustomTeam(normalized);
  } else if (localCustom.length > 0) {
    const orderById = new Map(normalized.map((m) => [m.id, m.sortOrder]));
    await writeLocalCustomTeam(
      localCustom.map((m) => ({
        ...m,
        sortOrder: orderById.get(m.id) ?? m.sortOrder,
      }))
    );
  }

  const all = await readAllTeamMembers();
  return {
    team: all,
    storage: savedInSupabase ? 'supabase' : 'local-fallback',
  };
}
