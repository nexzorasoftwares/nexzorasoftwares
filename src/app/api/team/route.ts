import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { cleanupUnusedCmsImage } from '@/lib/cms-media-cleanup';
import {
  createTeamMember,
  deleteTeamMember,
  readAllTeamMembers,
  reorderTeamMembers,
  updateTeamMember,
} from '@/lib/team-store';
import type { TeamMemberRecord } from '@/lib/cms';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const dynamic = 'force-dynamic';

export async function GET() {
  const team = await readAllTeamMembers();
  return NextResponse.json({ team }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const role = String(body?.role ?? '').trim();
    const image = String(body?.image ?? '').trim();
    const groupName = body?.groupName === 'Co-Founder' ? 'Co-Founder' : 'Team';

    if (!name || !role || !image) {
      return NextResponse.json(
        { error: 'Member name, role, and portrait image are required.' },
        { status: 400 }
      );
    }

    const existing = await readAllTeamMembers();
    const prefix = groupName === 'Co-Founder' ? 'cofounder' : 'team';
    const baseId = `${prefix}-${slugify(name) || Date.now()}`;
    let id = baseId;
    if (existing.some((m) => m.id === id)) {
      id = `${baseId}-${String(Date.now()).slice(-4)}`;
    }

    const maxSort = existing.reduce((acc, m) => Math.max(acc, m.sortOrder), 0);

    const newMember: TeamMemberRecord = {
      id,
      name: groupName === 'Co-Founder' ? name.toUpperCase() : name,
      roleEn: role,
      roleIt: role,
      groupName,
      image,
      sortOrder: maxSort + 1,
    };

    const result = await createTeamMember(newMember);
    return NextResponse.json(
      {
        member: newMember,
        team: result.team,
        storage: result.storage,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to add team member.' },
      { status: 400 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = String(body?.id ?? '').trim();
    if (!id) {
      return NextResponse.json({ error: 'Member id is required.' }, { status: 400 });
    }

    const allTeam = await readAllTeamMembers();
    const existing = allTeam.find((m) => m.id === id);
    if (!existing) {
      return NextResponse.json({ error: 'Team member not found.' }, { status: 404 });
    }

    const name = String(body?.name ?? existing.name).trim();
    const role = String(body?.role ?? existing.roleEn).trim();
    const image = String(body?.image ?? existing.image).trim();
    const groupName = body?.groupName === 'Co-Founder' ? 'Co-Founder' : 'Team';

    if (!name || !role || !image) {
      return NextResponse.json(
        { error: 'Member name, role, and portrait image are required.' },
        { status: 400 }
      );
    }

    const updatedMember: TeamMemberRecord = {
      ...existing,
      name,
      roleEn: role,
      roleIt: role,
      groupName,
      image,
    };

    const result = await updateTeamMember(updatedMember);
    if (existing.image && existing.image !== updatedMember.image) {
      await cleanupUnusedCmsImage(existing.image);
    }
    return NextResponse.json(
      {
        member: updatedMember,
        team: result.team,
        storage: result.storage,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update team member.' },
      { status: 400 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const orderedIds = Array.isArray(body?.orderedIds)
      ? body.orderedIds.map((id: unknown) => String(id).trim()).filter(Boolean)
      : [];

    if (orderedIds.length === 0) {
      return NextResponse.json(
        { error: 'orderedIds array is required.' },
        { status: 400 }
      );
    }

    const result = await reorderTeamMembers(orderedIds);
    return NextResponse.json(
      { team: result.team, storage: result.storage },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Failed to reorder team roster.' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get('id')?.trim();
  if (!id) {
    return NextResponse.json({ error: 'Member id is required.' }, { status: 400 });
  }

  const allTeam = await readAllTeamMembers();
  const existing = allTeam.find((m) => m.id === id);

  const result = await deleteTeamMember(id);
  if (existing?.image) {
    await cleanupUnusedCmsImage(existing.image);
  }
  return NextResponse.json(
    { team: result.team, storage: result.storage },
    { status: 200 }
  );
}
