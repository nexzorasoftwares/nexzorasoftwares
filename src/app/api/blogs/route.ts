import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { createBlog, deleteBlog, readAllBlogs, updateBlog } from '@/lib/blogs-store';
import { cleanupUnusedCmsImage } from '@/lib/cms-media-cleanup';
import type { BlogCategory, BlogPost } from '@/data/blogs';

const VALID_CATEGORIES = new Set<Exclude<BlogCategory, 'All'>>([
  'AI Engineering',
  'Cloud & DevOps',
  'SaaS Architecture',
  'Product Craft',
]);

const CATEGORY_IT_MAP: Record<Exclude<BlogCategory, 'All'>, string> = {
  'AI Engineering': 'Ingegneria AI',
  'Cloud & DevOps': 'Cloud & DevOps',
  'SaaS Architecture': 'Architettura SaaS',
  'Product Craft': 'Design di Prodotto',
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const dynamic = 'force-dynamic';

export async function GET() {
  const blogs = await readAllBlogs();
  return NextResponse.json({ blogs }, { status: 200 });
}

export async function POST(request: NextRequest) {
  const session = await getAuthenticatedAdmin(request);
  if (!session.valid) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body?.title ?? '').trim();
    const excerpt = String(body?.excerpt ?? '').trim();
    const image = String(body?.image ?? '').trim();
    const author = String(body?.author ?? '').trim() || 'Nexzora Softwares Editorial';
    const role = String(body?.role ?? '').trim() || 'Engineering Team';
    const readTime = String(body?.readTime ?? '').trim() || '4 min read';
    const rawCategory = String(body?.category ?? 'AI Engineering').trim();
    const category = VALID_CATEGORIES.has(rawCategory as Exclude<BlogCategory, 'All'>)
      ? (rawCategory as Exclude<BlogCategory, 'All'>)
      : 'AI Engineering';
    const dateLabel =
      String(body?.date ?? '').trim() ||
      new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    const rawContent = String(body?.content ?? '').trim();
    const rawTags = String(body?.tags ?? '').trim();

    if (!title || !excerpt || !image) {
      return NextResponse.json(
        { error: 'Blog title, excerpt, and image are required.' },
        { status: 400 }
      );
    }

    const baseSlug = slugify(title) || `blog-${Date.now()}`;
    const existing = await readAllBlogs();
    let id = baseSlug;
    if (existing.some((b) => b.id === id)) {
      id = `${baseSlug}-${String(Date.now()).slice(-4)}`;
    }

    const bodyParagraphs = rawContent
      ? rawContent
          .split(/\r?\n\s*\r?\n/)
          .map((p) => p.trim())
          .filter(Boolean)
      : [excerpt];

    const tags = rawTags
      ? rawTags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [category];

    const newPost: BlogPost = {
      id,
      category,
      categoryIt: CATEGORY_IT_MAP[category],
      dateEn: dateLabel,
      dateIt: dateLabel,
      readTime,
      author,
      role,
      image,
      featured: false,
      titleEn: title,
      titleIt: title,
      excerptEn: excerpt,
      excerptIt: excerpt,
      bodyEn: bodyParagraphs,
      bodyIt: bodyParagraphs,
      pointsEn: [],
      pointsIt: [],
      listsEn: [],
      listsIt: [],
      conclusionEn: [],
      conclusionIt: [],
      tags,
    };

    const result = await createBlog(newPost);
    return NextResponse.json(
      {
        blog: newPost,
        blogs: result.blogs,
        storage: result.storage,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to publish blog.' },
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
      return NextResponse.json({ error: 'Blog id is required.' }, { status: 400 });
    }

    const allBlogs = await readAllBlogs();
    const existing = allBlogs.find((b) => b.id === id);
    if (!existing) {
      return NextResponse.json({ error: 'Blog not found.' }, { status: 404 });
    }

    const title = String(body?.title ?? existing.titleEn).trim();
    const excerpt = String(body?.excerpt ?? existing.excerptEn).trim();
    const image = String(body?.image ?? existing.image).trim();
    const author = String(body?.author ?? existing.author).trim() || existing.author;
    const role = String(body?.role ?? existing.role).trim() || existing.role;
    const readTime = String(body?.readTime ?? existing.readTime).trim() || existing.readTime;
    const rawCategory = String(body?.category ?? existing.category).trim();
    const category = VALID_CATEGORIES.has(rawCategory as Exclude<BlogCategory, 'All'>)
      ? (rawCategory as Exclude<BlogCategory, 'All'>)
      : existing.category;
    const dateLabel = String(body?.date ?? existing.dateEn).trim() || existing.dateEn;
    const rawContent = String(body?.content ?? '').trim();
    const rawTags = String(body?.tags ?? '').trim();

    if (!title || !excerpt || !image) {
      return NextResponse.json(
        { error: 'Blog title, excerpt, and image are required.' },
        { status: 400 }
      );
    }

    const bodyParagraphs = rawContent
      ? rawContent
          .split(/\r?\n\s*\r?\n/)
          .map((p) => p.trim())
          .filter(Boolean)
      : existing.bodyEn;

    const tags = rawTags
      ? rawTags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : existing.tags;

    const updatedPost: BlogPost = {
      ...existing,
      category,
      categoryIt: CATEGORY_IT_MAP[category],
      dateEn: dateLabel,
      dateIt: dateLabel,
      readTime,
      author,
      role,
      image,
      titleEn: title,
      titleIt: title,
      excerptEn: excerpt,
      excerptIt: excerpt,
      bodyEn: bodyParagraphs,
      bodyIt: bodyParagraphs,
      tags,
    };

    const result = await updateBlog(updatedPost);
    if (existing.image && existing.image !== updatedPost.image) {
      await cleanupUnusedCmsImage(existing.image);
    }
    return NextResponse.json(
      {
        blog: updatedPost,
        blogs: result.blogs,
        storage: result.storage,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update blog.' },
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
    return NextResponse.json({ error: 'Blog id is required.' }, { status: 400 });
  }

  const allBlogs = await readAllBlogs();
  const existing = allBlogs.find((b) => b.id === id);

  const result = await deleteBlog(id);
  if (existing?.image) {
    await cleanupUnusedCmsImage(existing.image);
  }
  return NextResponse.json(
    { blogs: result.blogs, storage: result.storage },
    { status: 200 }
  );
}
