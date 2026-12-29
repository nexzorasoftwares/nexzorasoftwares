import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { cleanupUnusedCmsImage } from '@/lib/cms-media-cleanup';
import {
  createProject,
  deleteProject,
  readAllProjects,
  updateProject,
} from '@/lib/projects-store';
import {
  readWorkFilterSettings,
  saveWorkFilterSettings,
} from '@/lib/work-filters-store';
import type { ProjectItem } from '@/data/projects';

async function syncProjectCardBadge(
  slug: string,
  badgeLabel: unknown,
  badgeHidden: unknown
): Promise<void> {
  try {
    const settings = await readWorkFilterSettings();
    const nextBadges = { ...settings.projectBadges };
    if (badgeHidden === true) {
      nextBadges[slug] = '__hidden__';
    } else if (typeof badgeLabel === 'string' && badgeLabel.trim()) {
      nextBadges[slug] = badgeLabel.trim();
    } else {
      delete nextBadges[slug];
    }
    await saveWorkFilterSettings({ ...settings, projectBadges: nextBadges });
  } catch {
    // Do not block project save if site_settings isn't initialized yet
  }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const dynamic = 'force-dynamic';

export async function GET() {
  const projects = await readAllProjects();
  return NextResponse.json({ projects }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const tagline = String(body?.tagline ?? '').trim();
    const image = String(body?.image ?? '').trim();
    let projectUrl = String(body?.projectUrl ?? '').trim();
    const category = body?.category === 'app' ? 'app' : 'web';
    const location = String(body?.location ?? '').trim() || 'India & Global';
    const year = String(body?.year ?? '').trim() || String(new Date().getFullYear());
    const summary = String(body?.summary ?? '').trim() || tagline;
    const rawMaterials = String(body?.materials ?? '').trim();

    if (projectUrl && !/^https?:\/\//i.test(projectUrl) && !projectUrl.startsWith('/')) {
      projectUrl = `https://${projectUrl}`;
    }

    if (!name || !tagline || !image) {
      return NextResponse.json(
        { error: 'Project name, tagline, and image are required.' },
        { status: 400 }
      );
    }

    const baseSlug = slugify(name) || `project-${Date.now()}`;
    const existing = await readAllProjects();
    let slug = category === 'app' && !baseSlug.endsWith('-app') ? `${baseSlug}-app` : baseSlug;
    if (existing.some((p) => p.slug === slug)) {
      slug = `${slug}-${String(Date.now()).slice(-4)}`;
    }

    const materials = rawMaterials
      ? rawMaterials
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : category === 'app'
      ? ['React Native', 'TypeScript', 'iOS & Android']
      : ['Next.js', 'TypeScript', 'Tailwind CSS'];

    const newProject: ProjectItem = {
      slug,
      code: category === 'app' ? 'APP' : 'WEB',
      name,
      taglineEn: tagline,
      taglineIt: tagline,
      sector: category === 'app' ? 'Marine' : 'Residential',
      location,
      year,
      image,
      projectUrl: projectUrl || undefined,
      featuredHome: false,
      summaryEn: summary,
      summaryIt: summary,
      scopeEn:
        category === 'app'
          ? 'Native Mobile App, UI/UX, Cloud Backend'
          : 'Custom Web Platform, UI/UX, Cloud Deployment',
      scopeIt:
        category === 'app'
          ? 'App Mobile Native, UI/UX, Cloud Backend'
          : 'Piattaforma Web Su Misura, UI/UX, Deploy Cloud',
      materials,
      artisanRegions: ['Global Edge Network'],
    };

    const result = await createProject(newProject);
    if (body?.badgeHidden !== undefined || body?.badgeLabel !== undefined) {
      await syncProjectCardBadge(slug, body?.badgeLabel, body?.badgeHidden);
    }
    return NextResponse.json(
      {
        project: newProject,
        projects: result.projects,
        storage: result.storage,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save project.' },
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
    const slug = String(body?.slug ?? '').trim();
    if (!slug) {
      return NextResponse.json({ error: 'Project slug is required.' }, { status: 400 });
    }

    const allProjects = await readAllProjects();
    const existing = allProjects.find((p) => p.slug === slug);
    if (!existing) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }

    const name = String(body?.name ?? existing.name).trim();
    const tagline = String(body?.tagline ?? existing.taglineEn).trim();
    const image = String(body?.image ?? existing.image).trim();
    const category = body?.category === 'app' ? 'app' : 'web';
    const location = String(body?.location ?? existing.location).trim() || existing.location;
    const year = String(body?.year ?? existing.year).trim() || existing.year;
    const summary = String(body?.summary ?? existing.summaryEn).trim() || tagline;
    const rawMaterials = String(body?.materials ?? '').trim();

    let projectUrl = String(body?.projectUrl ?? '').trim();
    if (projectUrl && !/^https?:\/\//i.test(projectUrl) && !projectUrl.startsWith('/')) {
      projectUrl = `https://${projectUrl}`;
    }

    if (!name || !tagline || !image) {
      return NextResponse.json(
        { error: 'Project name, tagline, and image are required.' },
        { status: 400 }
      );
    }

    const materials = rawMaterials
      ? rawMaterials
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : existing.materials;

    const updatedProject: ProjectItem = {
      ...existing,
      code: category === 'app' ? 'APP' : existing.code === 'APP' ? 'WEB' : existing.code,
      name,
      taglineEn: tagline,
      taglineIt: tagline,
      sector:
        category === 'app'
          ? 'Marine'
          : existing.sector === 'Marine'
          ? 'Residential'
          : existing.sector,
      location,
      year,
      image,
      projectUrl: projectUrl || undefined,
      summaryEn: summary,
      summaryIt: summary,
      scopeEn:
        category === 'app'
          ? 'Native Mobile App, UI/UX, Cloud Backend'
          : existing.scopeEn,
      scopeIt:
        category === 'app'
          ? 'App Mobile Native, UI/UX, Cloud Backend'
          : existing.scopeIt,
      materials,
    };

    const result = await updateProject(updatedProject);
    if (body?.badgeHidden !== undefined || body?.badgeLabel !== undefined) {
      await syncProjectCardBadge(slug, body?.badgeLabel, body?.badgeHidden);
    }
    if (existing.image && existing.image !== updatedProject.image) {
      await cleanupUnusedCmsImage(existing.image);
    }
    return NextResponse.json(
      {
        project: updatedProject,
        projects: result.projects,
        storage: result.storage,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update project.' },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const slug = request.nextUrl.searchParams.get('slug')?.trim();
  if (!slug) {
    return NextResponse.json({ error: 'Project slug is required.' }, { status: 400 });
  }

  const allProjects = await readAllProjects();
  const existing = allProjects.find((p) => p.slug === slug);

  const result = await deleteProject(slug);
  await syncProjectCardBadge(slug, '', false);
  if (existing?.image) {
    await cleanupUnusedCmsImage(existing.image);
  }
  return NextResponse.json(
    { projects: result.projects, storage: result.storage },
    { status: 200 }
  );
}
