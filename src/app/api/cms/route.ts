import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase';
import {
  fetchBlogsFromSupabase,
  fetchProjectsFromSupabase,
  fetchServicesFromSupabase,
  fetchTeamFromSupabase,
} from '@/lib/cms';

export async function GET() {
  const supabase = getSupabaseServerClient();
  const status = {
    supabaseConnected: false,
    tables: {
      leads: false,
      projects: false,
      blogs: false,
      services: false,
      team_members: false,
    },
  };

  if (supabase) {
    const checks = await Promise.all(
      (['leads', 'projects', 'blogs', 'services', 'team_members'] as const).map(
        async (tbl) => {
          const { error } = await supabase.from(tbl).select('*', { count: 'exact', head: true });
          return [tbl, !error] as const;
        }
      )
    );
    for (const [tbl, ok] of checks) {
      status.tables[tbl] = ok;
    }
    status.supabaseConnected = Object.values(status.tables).every(Boolean);
  }

  const [projects, blogs, services, team] = await Promise.all([
    fetchProjectsFromSupabase(),
    fetchBlogsFromSupabase(),
    fetchServicesFromSupabase(),
    fetchTeamFromSupabase(),
  ]);

  return NextResponse.json({
    status,
    counts: {
      projects: projects.length,
      blogs: blogs.length,
      services: services.length,
      team: team.length,
    },
  });
}
