import fs from 'node:fs/promises';
import path from 'node:path';
import { BLOG_POSTS as FALLBACK_BLOGS, BlogCategory, BlogListGroup, BlogPoint, BlogPost } from '@/data/blogs';
import { getSupabaseServerClient } from '@/lib/supabase';
import {
  addDeletedKey,
  assertVercelSupabaseWrite,
  getLocalDataDir,
  readDeletedKeys,
  removeDeletedKey,
} from '@/lib/local-json-store';

const BLOGS_FILE = path.join(getLocalDataDir(), 'blogs.json');
const DELETED_BLOGS_FILE = 'deleted-blogs.json';

interface SupabaseBlogRow {
  id: string;
  category: string;
  category_it: string;
  date_en: string;
  date_it: string;
  read_time: string;
  author: string;
  role: string;
  image: string;
  featured?: boolean | null;
  title_en: string;
  title_it: string;
  excerpt_en: string;
  excerpt_it: string;
  body_en?: unknown;
  body_it?: unknown;
  points_en?: unknown;
  points_it?: unknown;
  lists_en?: unknown;
  lists_it?: unknown;
  conclusion_en?: unknown;
  conclusion_it?: unknown;
  tags?: unknown;
}

function mapRowToBlog(row: SupabaseBlogRow): BlogPost {
  return {
    id: row.id,
    category: row.category as Exclude<BlogCategory, 'All'>,
    categoryIt: row.category_it,
    dateEn: row.date_en,
    dateIt: row.date_it,
    readTime: row.read_time,
    author: row.author,
    role: row.role,
    image: row.image,
    featured: Boolean(row.featured),
    titleEn: row.title_en,
    titleIt: row.title_it,
    excerptEn: row.excerpt_en,
    excerptIt: row.excerpt_it,
    bodyEn: Array.isArray(row.body_en) ? row.body_en.map(String) : [],
    bodyIt: Array.isArray(row.body_it) ? row.body_it.map(String) : [],
    pointsEn: Array.isArray(row.points_en) ? (row.points_en as BlogPoint[]) : [],
    pointsIt: Array.isArray(row.points_it) ? (row.points_it as BlogPoint[]) : [],
    listsEn: Array.isArray(row.lists_en) ? (row.lists_en as BlogListGroup[]) : [],
    listsIt: Array.isArray(row.lists_it) ? (row.lists_it as BlogListGroup[]) : [],
    conclusionEn: Array.isArray(row.conclusion_en) ? row.conclusion_en.map(String) : [],
    conclusionIt: Array.isArray(row.conclusion_it) ? row.conclusion_it.map(String) : [],
    tags: Array.isArray(row.tags) ? row.tags.map(String) : [],
  };
}

async function readLocalCustomBlogs(): Promise<BlogPost[]> {
  try {
    const raw = await fs.readFile(BLOGS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BlogPost[]) : [];
  } catch {
    return [];
  }
}

async function writeLocalCustomBlogs(list: BlogPost[]): Promise<void> {
  await fs.mkdir(getLocalDataDir(), { recursive: true });
  await fs.writeFile(BLOGS_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function mergeBlogs(
  primary: BlogPost[],
  secondary: BlogPost[],
  deletedIds: Set<string>
): BlogPost[] {
  const seen = new Set<string>();
  const result: BlogPost[] = [];
  for (const item of [...primary, ...secondary]) {
    if (!item?.id || deletedIds.has(item.id) || seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
  }
  return result;
}

export async function readAllBlogs(): Promise<BlogPost[]> {
  const [localCustom, deletedIds] = await Promise.all([
    readLocalCustomBlogs(),
    readDeletedKeys(DELETED_BLOGS_FILE),
  ]);

  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!error && Array.isArray(data) && data.length > 0) {
        const dbBlogs = (data as SupabaseBlogRow[]).map(mapRowToBlog);
        return mergeBlogs(localCustom, dbBlogs, deletedIds);
      }
    } catch {
      // Fall back below
    }
  }

  return mergeBlogs(localCustom, FALLBACK_BLOGS, deletedIds);
}

export async function createBlog(
  post: BlogPost
): Promise<{ blogs: BlogPost[]; storage: 'supabase' | 'local-fallback' }> {
  await removeDeletedKey(DELETED_BLOGS_FILE, post.id);
  const supabase = getSupabaseServerClient();
  let lastError: { message?: string; code?: string } | null = null;
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .insert({
          id: post.id,
          category: post.category,
          category_it: post.categoryIt,
          date_en: post.dateEn,
          date_it: post.dateIt,
          read_time: post.readTime,
          author: post.author,
          role: post.role,
          image: post.image,
          featured: Boolean(post.featured),
          title_en: post.titleEn,
          title_it: post.titleIt,
          excerpt_en: post.excerptEn,
          excerpt_it: post.excerptIt,
          body_en: post.bodyEn,
          body_it: post.bodyIt,
          points_en: post.pointsEn,
          points_it: post.pointsIt,
          lists_en: post.listsEn,
          lists_it: post.listsIt,
          conclusion_en: post.conclusionEn,
          conclusion_it: post.conclusionIt,
          tags: post.tags,
          sort_order: -Math.floor(Date.now() / 1000),
        })
        .select();

      if (!error && Array.isArray(data) && data.length > 0) {
        const all = await readAllBlogs();
        return { blogs: all, storage: 'supabase' };
      }
      lastError = error;
    } catch (err) {
      lastError = { message: err instanceof Error ? err.message : 'Supabase insert failed' };
    }
  }

  assertVercelSupabaseWrite('blogs', Boolean(supabase), lastError);

  const localCustom = await readLocalCustomBlogs();
  const updatedCustom = [post, ...localCustom.filter((b) => b.id !== post.id)];
  await writeLocalCustomBlogs(updatedCustom);
  const all = await readAllBlogs();
  return { blogs: all, storage: 'local-fallback' };
}

export async function updateBlog(
  post: BlogPost
): Promise<{ blogs: BlogPost[]; storage: 'supabase' | 'local-fallback' }> {
  const supabase = getSupabaseServerClient();
  let lastError: { message?: string; code?: string } | null = null;
  if (supabase) {
    try {
      const rowFields = {
        category: post.category,
        category_it: post.categoryIt,
        date_en: post.dateEn,
        date_it: post.dateIt,
        read_time: post.readTime,
        author: post.author,
        role: post.role,
        image: post.image,
        featured: Boolean(post.featured),
        title_en: post.titleEn,
        title_it: post.titleIt,
        excerpt_en: post.excerptEn,
        excerpt_it: post.excerptIt,
        body_en: post.bodyEn,
        body_it: post.bodyIt,
        tags: post.tags,
      };

      const { data: updated, error: updateError } = await supabase
        .from('blogs')
        .update(rowFields)
        .eq('id', post.id)
        .select();

      let saved = !updateError && Array.isArray(updated) && updated.length > 0;
      lastError = updateError;

      if (!updateError && !saved) {
        const { data: upserted, error: upsertError } = await supabase
          .from('blogs')
          .upsert(
            {
              id: post.id,
              ...rowFields,
              points_en: post.pointsEn,
              points_it: post.pointsIt,
              lists_en: post.listsEn,
              lists_it: post.listsIt,
              conclusion_en: post.conclusionEn,
              conclusion_it: post.conclusionIt,
              sort_order: 0,
            },
            { onConflict: 'id' }
          )
          .select();
        saved = !upsertError && Array.isArray(upserted) && upserted.length > 0;
        lastError = upsertError;
      }

      if (saved) {
        const localCustom = await readLocalCustomBlogs();
        if (localCustom.some((b) => b.id === post.id)) {
          await writeLocalCustomBlogs(
            localCustom.map((b) => (b.id === post.id ? post : b))
          );
        }
        const all = await readAllBlogs();
        return { blogs: all, storage: 'supabase' };
      }
    } catch (err) {
      lastError = { message: err instanceof Error ? err.message : 'Supabase update failed' };
    }
  }

  assertVercelSupabaseWrite('blogs', Boolean(supabase), lastError);

  const localCustom = await readLocalCustomBlogs();
  const updatedCustom = [post, ...localCustom.filter((b) => b.id !== post.id)];
  await writeLocalCustomBlogs(updatedCustom);
  const all = await readAllBlogs();
  return { blogs: all, storage: 'local-fallback' };
}

export async function deleteBlog(
  id: string
): Promise<{ blogs: BlogPost[]; storage: 'supabase' | 'local-fallback' }> {
  let deletedInSupabase = false;
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('blogs')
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

  const localCustom = await readLocalCustomBlogs();
  if (localCustom.some((b) => b.id === id)) {
    await writeLocalCustomBlogs(localCustom.filter((b) => b.id !== id));
  }

  if (!deletedInSupabase) {
    await addDeletedKey(DELETED_BLOGS_FILE, id);
  }

  const all = await readAllBlogs();
  return {
    blogs: all,
    storage: deletedInSupabase ? 'supabase' : 'local-fallback',
  };
}
