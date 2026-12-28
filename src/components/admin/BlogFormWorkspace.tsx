'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  ImageIcon,
  Pencil,
  Plus,
  Upload,
} from 'lucide-react';
import type { BlogCategory, BlogPost } from '@/data/blogs';

const BLOG_CATEGORY_OPTIONS: Exclude<BlogCategory, 'All'>[] = [
  'AI Engineering',
  'Cloud & DevOps',
  'SaaS Architecture',
  'Product Craft',
];

interface BlogFormWorkspaceProps {
  mode: 'create' | 'edit';
  blogId?: string;
}

export const BlogFormWorkspace: React.FC<BlogFormWorkspaceProps> = ({
  mode,
  blogId = '',
}) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [previewMode, setPreviewMode] = useState<'client' | 'admin'>('client');

  const [form, setForm] = useState({
    title: '',
    category: 'AI Engineering' as Exclude<BlogCategory, 'All'>,
    author: 'Nexzora Softwares Editorial',
    role: 'Engineering Team',
    readTime: '4 min read',
    date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    image: '',
    excerpt: '',
    content: '',
    tags: 'AI Engineering, Architecture',
  });

  useEffect(() => {
    let active = true;

    async function init() {
      try {
        const authRes = await fetch('/api/admin/auth', { cache: 'no-store' });
        const authData = await authRes.json();
        if (!active) return;

        if (!authData?.authenticated) {
          router.replace('/admin');
          return;
        }

        if (mode === 'edit' && blogId) {
          const res = await fetch('/api/blogs', { cache: 'no-store' });
          const data = await res.json();
          if (!active) return;

          const list = Array.isArray(data?.blogs) ? (data.blogs as BlogPost[]) : [];
          const target = list.find((b) => b.id === blogId);

          if (!target) {
            setErrorMsg('Blog article not found.');
            setLoading(false);
            return;
          }

          setForm({
            title: target.titleEn,
            category: target.category,
            author: target.author,
            role: target.role,
            readTime: target.readTime,
            date: target.dateEn,
            image: target.image,
            excerpt: target.excerptEn,
            content: (target.bodyEn || []).join('\n\n'),
            tags: (target.tags || []).join(', '),
          });
        }

        setLoading(false);
      } catch {
        if (active) {
          setErrorMsg('Unable to load blog workspace.');
          setLoading(false);
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, [blogId, mode, router]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setUploadingImage(true);
    try {
      const body = new FormData();
      body.append('file', file);
      if (form.image.trim()) {
        body.append('previousUrl', form.image.trim());
      }
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body,
      });
      if (res.status === 401) {
        router.replace('/admin');
        return;
      }
      const data = await res.json();
      if (!res.ok || !data?.url) {
        setErrorMsg(data?.error || 'Unable to upload image.');
        return;
      }
      setForm((prev) => ({ ...prev, image: String(data.url) }));
    } catch {
      setErrorMsg('Image upload failed. Please try again or paste an image URL.');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSaving(true);
    try {
      const res = await fetch('/api/blogs', {
        method: mode === 'edit' ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mode === 'edit' ? { id: blogId, ...form } : form),
      });
      if (res.status === 401) {
        router.replace('/admin');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Unable to save blog article.');
        return;
      }
      router.push('/admin?tab=blogs');
    } catch {
      setErrorMsg('Failed to save article. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121315] text-white flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-[15px] font-medium text-white/80">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] animate-pulse" />
          <span>{mode === 'edit' ? 'Loading article editor...' : 'Loading Add Blog form...'}</span>
        </div>
      </div>
    );
  }

  const displayTitle =
    form.title.trim() || 'Designing Deterministic Guardrails for Production Systems';
  const displayExcerpt =
    form.excerpt.trim() ||
    'Practical architecture notes on reliability, latency budgets, and production-grade digital engineering.';
  const displayAuthor = form.author.trim() || 'Nexzora Softwares Editorial';
  const displayReadTime = form.readTime.trim() || '4 min read';
  const displayDate = form.date.trim() || 'Dec 2026';
  const tagList = form.tags
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0B0A]">
      {/* Top Studio Header */}
      <header className="bg-[#121315] text-white border-b border-white/10 px-5 sm:px-8 py-4">
        <div className="mx-auto max-w-[1320px] flex items-center justify-between gap-4">
          <Link href="/admin?tab=blogs" className="flex items-center gap-3">
            <img
              src="/images/nexzora-logo.png"
              alt="Nexzora"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined' && window.history.length > 1) {
                router.back();
              } else {
                router.push('/admin?tab=blogs');
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-white hover:text-[#0B0B0A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blogs</span>
          </button>
        </div>
      </header>

      {/* Split Workspace: Left Form | Right Instant Live Preview */}
      <main className="mx-auto max-w-[1320px] px-5 sm:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* LEFT COLUMN: FORM */}
          <div className="lg:col-span-7 rounded-3xl border border-[#0B0B0A]/10 bg-white p-6 sm:p-8 shadow-[0_14px_40px_rgba(11,11,10,0.05)]">
            <div className="border-b border-[#0B0B0A]/10 pb-5">
              <h1 className="font-sans text-[26px] sm:text-[32px] font-bold tracking-[-0.02em] text-[#0B0B0A]">
                {mode === 'edit' ? 'Edit Blog Article' : 'Add New Blog'}
              </h1>
              <p className="mt-1.5 text-[15px] text-[#5A5D62]">
                {mode === 'edit'
                  ? 'Edit article details and view live updates instantly on the right.'
                  : 'Write an engineering article and preview the card live on the right.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                  {errorMsg}
                </div>
              )}

              <div>
                <label
                  htmlFor="blog-title"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Article Title *
                </label>
                <input
                  id="blog-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Scaling Multi-Tenant SaaS on Edge Infrastructure"
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2">
                  Category *
                </span>
                <div className="flex flex-wrap gap-2">
                  {BLOG_CATEGORY_OPTIONS.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setForm({ ...form, category: cat })}
                      className={`rounded-xl border px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                        form.category === cat
                          ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                          : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#3B3E42] hover:bg-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="blog-author"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                  >
                    Author Name
                  </label>
                  <input
                    id="blog-author"
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    placeholder="MD Irshad"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="blog-role"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                  >
                    Author Role
                  </label>
                  <input
                    id="blog-role"
                    type="text"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="Principal Architect"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="blog-date"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                  >
                    Publish Date
                  </label>
                  <input
                    id="blog-date"
                    type="text"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    placeholder="Dec 2026"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="blog-readtime"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                  >
                    Read Time
                  </label>
                  <input
                    id="blog-readtime"
                    type="text"
                    value={form.readTime}
                    onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                    placeholder="4 min read"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="blog-image"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62]"
                  >
                    Cover Image (Upload or URL) *
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 py-1 text-[12.5px] font-semibold text-[#0B0B0A] hover:bg-white transition-colors">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingImage}
                      onChange={handleImageUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
                <input
                  id="blog-image"
                  type="text"
                  inputMode="url"
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://ik.imagekit.io/9nkmdolzh/..."
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-excerpt"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Short Summary / Excerpt *
                </label>
                <textarea
                  id="blog-excerpt"
                  rows={2}
                  required
                  value={form.excerpt}
                  onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                  placeholder="Concise summary shown on /blogs cards..."
                  className="w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] p-3.5 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-content"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Article Content (separate paragraphs with blank line)
                </label>
                <textarea
                  id="blog-content"
                  rows={5}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  placeholder="Write the full article body here..."
                  className="w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] p-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none resize-y"
                />
              </div>

              <div>
                <label
                  htmlFor="blog-tags"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Tags (comma-separated)
                </label>
                <input
                  id="blog-tags"
                  type="text"
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  placeholder="Next.js, AI Agents, Cloud"
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-[#0B0B0A]/10 flex flex-wrap items-center justify-end gap-3">
                <Link
                  href="/admin?tab=blogs"
                  className="rounded-xl border border-[#0B0B0A]/15 px-5 py-2.5 text-[14.5px] font-semibold text-[#0B0B0A] hover:bg-[#FAFAFA] transition-colors"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={saving || uploadingImage}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B0B0A] px-6 py-2.5 text-[14.5px] font-semibold text-white hover:bg-[#1E1C18] disabled:opacity-65 transition-colors"
                >
                  {mode === 'edit' ? (
                    <CheckCircle2 className="h-4 w-4 text-[#00D4FF]" />
                  ) : (
                    <Plus className="h-4 w-4 text-[#00D4FF]" />
                  )}
                  <span>
                    {saving
                      ? 'Saving...'
                      : mode === 'edit'
                      ? 'Save Changes'
                      : 'Publish Blog'}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: INSTANT LIVE PREVIEW */}
          <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-4">
            <div className="rounded-3xl border border-[#0B0B0A]/10 bg-white p-5 sm:p-6 shadow-[0_14px_40px_rgba(11,11,10,0.05)]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0B0B0A]/10">
                <div className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0B0B0A]">
                    Live Preview
                  </span>
                </div>

                <div className="inline-flex rounded-full border border-[#0B0B0A]/12 bg-[#F5F6F8] p-1 text-[12px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setPreviewMode('client')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      previewMode === 'client'
                        ? 'bg-[#0B0B0A] text-white'
                        : 'text-[#5A5D62] hover:text-[#0B0B0A]'
                    }`}
                  >
                    Website View
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode('admin')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      previewMode === 'admin'
                        ? 'bg-[#0B0B0A] text-white'
                        : 'text-[#5A5D62] hover:text-[#0B0B0A]'
                    }`}
                  >
                    Admin Card
                  </button>
                </div>
              </div>

              <div className="mt-5">
                {previewMode === 'client' ? (
                  <div className="rounded-2xl border border-[#0B0B0A]/10 bg-white overflow-hidden">
                    <div className="aspect-[16/10] bg-[#ECEEF2] flex items-center justify-center overflow-hidden">
                      {form.image ? (
                        <img
                          src={form.image}
                          alt={displayTitle}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-[#5A5D62]/60">
                          <ImageIcon className="h-8 w-8" />
                          <span className="text-[13px]">Cover Image Preview</span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5D62]">
                        <span>{form.category}</span>
                        <span>{displayReadTime}</span>
                      </div>
                      <h3 className="mt-2.5 text-[18px] font-bold leading-snug text-[#0B0B0A]">
                        {displayTitle}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#4B4E52] line-clamp-3">
                        {displayExcerpt}
                      </p>
                      <div className="mt-4 pt-3 border-t border-[#0B0B0A]/10 flex items-center justify-between text-[12.5px] text-[#5A5D62]">
                        <span className="font-medium text-[#0B0B0A]">{displayAuthor}</span>
                        <span>{displayDate}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#0B0B0A]/10 bg-white p-5">
                    <div className="overflow-hidden rounded-xl aspect-[16/10] bg-[#ECEEF2] mb-3.5 flex items-center justify-center">
                      {form.image ? (
                        <img
                          src={form.image}
                          alt={displayTitle}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-[#5A5D62]/60">
                          <ImageIcon className="h-8 w-8" />
                          <span className="text-[13px]">Cover image</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5A5D62]">
                      <span>{form.category}</span>
                      <span>{displayReadTime}</span>
                    </div>
                    <h3 className="mt-2 text-[18px] font-bold leading-snug text-[#0B0B0A]">
                      {displayTitle}
                    </h3>
                    <div className="mt-4 pt-3 border-t border-[#0B0B0A]/10 flex items-center justify-between gap-3 text-[13.5px]">
                      <span className="font-medium text-[#3B3E42] truncate">
                        {displayAuthor}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 py-1 text-[12.5px] font-semibold text-[#0B0B0A]">
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </span>
                        <span className="inline-flex items-center rounded-lg bg-[#0B0B0A] px-3 py-1 text-[12.5px] font-semibold text-white">
                          Read Page
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {tagList.length > 0 && (
                <div className="mt-5 rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] p-4">
                  <span className="block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62] mb-2">
                    Article Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {tagList.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#0B0B0A]/10 bg-white px-2.5 py-1 text-[12px] font-medium text-[#3B3E42]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
