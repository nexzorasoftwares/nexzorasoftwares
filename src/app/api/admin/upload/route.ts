import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { cleanupUnusedCmsImage } from '@/lib/cms-media-cleanup';
import { getImageKitConfig } from '@/lib/imagekit';

export async function POST(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { authHeader } = getImageKitConfig();
  if (!authHeader) {
    return NextResponse.json(
      { error: 'ImageKit credentials are not configured on the server.' },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const previousUrl = String(formData.get('previousUrl') ?? '').trim();

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
    }

    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Only image files are supported.' }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'Image size must be under 10 MB.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const base64 = Buffer.from(bytes).toString('base64');
    const dataUri = `data:${file.type};base64,${base64}`;

    const safeFileName =
      file.name.replace(/[^a-zA-Z0-9._-]+/g, '-').toLowerCase() ||
      `project-${Date.now()}.jpg`;

    const ikBody = new FormData();
    ikBody.append('file', dataUri);
    ikBody.append('fileName', `${Date.now()}-${safeFileName}`);
    ikBody.append('folder', '/md-softwares/images/projects');
    ikBody.append('useUniqueFileName', 'false');

    const res = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
      },
      body: ikBody,
    });

    const payload = await res.json();
    if (!res.ok || !payload?.url) {
      return NextResponse.json(
        { error: payload?.message || 'ImageKit upload failed.' },
        { status: 502 }
      );
    }

    const uploadedUrl = String(payload.url);
    if (previousUrl && previousUrl !== uploadedUrl) {
      await cleanupUnusedCmsImage(previousUrl);
    }

    return NextResponse.json(
      {
        url: uploadedUrl,
        fileId: String(payload.fileId ?? ''),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to upload image right now.' },
      { status: 500 }
    );
  }
}
