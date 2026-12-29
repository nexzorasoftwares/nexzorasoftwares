import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import {
  readWorkFilterSettings,
  saveWorkFilterSettings,
} from '@/lib/work-filters-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const settings = await readWorkFilterSettings();
  return NextResponse.json({ settings }, { status: 200 });
}

export async function PUT(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const result = await saveWorkFilterSettings(body?.settings ?? body);
    return NextResponse.json(
      {
        settings: result.settings,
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
            : 'Failed to save work filter visibility settings.',
      },
      { status: 400 }
    );
  }
}
