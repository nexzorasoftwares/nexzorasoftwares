import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { readSocialLinks, saveSocialLinks } from '@/lib/social-links-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const links = await readSocialLinks();
  return NextResponse.json({ links }, { status: 200 });
}

export async function PUT(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const result = await saveSocialLinks(body?.links ?? body);
    return NextResponse.json(
      {
        links: result.links,
        storage: result.storage,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Failed to save social links.',
      },
      { status: 400 }
    );
  }
}
