'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  ImageIcon,
  Pencil,
  Plus,
  Upload,
} from 'lucide-react';
import type { ProjectItem } from '@/data/projects';

const APP_SLUGS = new Set([
  'n-flowers-app',
  'seerat-cloths-app',
  'night-pub-app',
  'drink-store-app',
  'bag-store-app',
  'photo-shop-app',
]);

interface ProjectFormWorkspaceProps {
  mode: 'create' | 'edit';
  slug?: string;
}

export const ProjectFormWorkspace: React.FC<ProjectFormWorkspaceProps> = ({
  mode,
  slug = '',
}) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [previewMode, setPreviewMode] = useState<'client' | 'admin'>('client');

  const [defaultBadgeTexts, setDefaultBadgeTexts] = useState({
    web: 'SAAS & WEB',
    app: 'MOBILE APP',
    showGlobal: true,
  });

  const [form, setForm] = useState({
    name: '',
    category: 'web' as 'web' | 'app',
    projectUrl: '',
    tagline: '',
    image: '',
    materials: 'Next.js, TypeScript, Tailwind CSS',
    location: 'India & Global',
    year: String(new Date().getFullYear()),
    summary: '',
    badgeLabel: '',
    badgeHidden: false,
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

        const filtersRes = await fetch('/api/projects/filters', { cache: 'no-store' }).catch(() => null);
        const filtersData = filtersRes && filtersRes.ok ? await filtersRes.json() : null;
        if (!active) return;

        const filterSettings = filtersData?.settings;
        if (filterSettings) {
          setDefaultBadgeTexts({
            web: filterSettings.defaultWebBadge || 'SAAS & WEB',
            app: filterSettings.defaultAppBadge || 'MOBILE APP',
            showGlobal:
              typeof filterSettings.showCardBadges === 'boolean'
                ? filterSettings.showCardBadges
                : true,
          });
        }

        if (mode === 'edit' && slug) {
          const projRes = await fetch('/api/projects', { cache: 'no-store' });
          const projData = await projRes.json();
          if (!active) return;

          const list = Array.isArray(projData?.projects)
            ? (projData.projects as ProjectItem[])
            : [];
          const target = list.find((p) => p.slug === slug);

          if (!target) {
            setErrorMsg('Project not found.');
            setLoading(false);
            return;
          }

          const isApp =
            APP_SLUGS.has(target.slug) ||
            target.code === 'APP' ||
            target.sector === 'Marine' ||
            target.slug.endsWith('-app');

          const savedBadge = String(filterSettings?.projectBadges?.[target.slug] ?? '');
          const isHidden = savedBadge === '__hidden__';

          setForm({
            name: target.name,
            category: isApp ? 'app' : 'web',
            projectUrl: target.projectUrl || '',
            tagline: target.taglineEn,
            image: target.image,
            materials: target.materials.join(', '),
            location: target.location,
            year: target.year,
            summary: target.summaryEn,
            badgeLabel: isHidden ? '' : savedBadge,
            badgeHidden: isHidden,
          });
        }

        setLoading(false);
      } catch {
        if (active) {
          setErrorMsg('Unable to load project workspace.');
          setLoading(false);
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, [mode, router, slug]);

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

  const normalizeProjectUrl = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    return /^https?:\/\//i.test(trimmed) || trimmed.startsWith('/')
      ? trimmed
      : `https://${trimmed}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const normalizedUrl = normalizeProjectUrl(form.projectUrl);
    if (normalizedUrl && !normalizedUrl.startsWith('/')) {
      try {
        new URL(normalizedUrl);
      } catch {
        setErrorMsg('Please enter a valid project URL (e.g. mdsoftware-companey.vercel.app).');
        return;
      }
    }

    setSaving(true);
    try {
      const payload = { ...form, projectUrl: normalizedUrl };
      const res = await fetch('/api/projects', {
        method: mode === 'edit' ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mode === 'edit' ? { slug, ...payload } : payload),
      });
      if (res.status === 401) {
        router.replace('/admin');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Unable to save project.');
        return;
      }
      router.push('/admin?tab=projects');
    } catch {
      setErrorMsg('Failed to save project. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121315] text-white flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-[15px] font-medium text-white/80">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] animate-pulse" />
          <span>{mode === 'edit' ? 'Loading project editor...' : 'Loading Add Project form...'}</span>
        </div>
      </div>
    );
  }

  const displayTitle = form.name.trim() || 'Your Project Name';
  const displayTagline =
    form.tagline.trim() || 'High-converting storefront & booking experience';
  const displayLocation = form.location.trim() || 'India & Global';
  const displayYear = form.year.trim() || String(new Date().getFullYear());
  const isMobileApp = form.category === 'app';
  const normalizedPreviewUrl = form.projectUrl.trim()
    ? /^https?:\/\//i.test(form.projectUrl.trim()) || form.projectUrl.trim().startsWith('/')
      ? form.projectUrl.trim()
      : `https://${form.projectUrl.trim()}`
    : '';
  const techTags = form.materials
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0B0A]">
      {/* Top Studio Header */}
      <header className="bg-[#121315] text-white border-b border-white/10 px-5 sm:px-8 py-4">
        <div className="mx-auto max-w-[1320px] flex items-center justify-between gap-4">
          <Link href="/admin?tab=projects" className="flex items-center gap-3">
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
                router.push('/admin?tab=projects');
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-white hover:text-[#0B0B0A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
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
                {mode === 'edit' ? 'Edit Project' : 'Add New Project'}
              </h1>
              <p className="mt-1.5 text-[15px] text-[#5A5D62]">
                {mode === 'edit'
                  ? 'Changes appear instantly in the live preview on the right.'
                  : 'Fill the fields below and preview your changes instantly on the right.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="project-name"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                  >
                    Project Name *
                  </label>
                  <input
                    id="project-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Nova Commerce"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2">
                    Category *
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { id: 'web', label: 'Web' },
                      { id: 'app', label: 'Mobile App' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            category: opt.id as 'web' | 'app',
                            materials:
                              mode === 'create'
                                ? opt.id === 'app'
                                  ? 'React Native, TypeScript, iOS & Android'
                                  : 'Next.js, TypeScript, Tailwind CSS'
                                : form.materials,
                          })
                        }
                        className={`h-11 rounded-xl border text-[14px] font-semibold transition-colors ${
                          form.category === opt.id
                            ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                            : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#3B3E42] hover:bg-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="project-url"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Project URL {mode === 'create' ? '*' : ''}
                </label>
                <div className="relative">
                  <Globe className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0B0B0A]/45" />
                  <input
                    id="project-url"
                    type="text"
                    inputMode="url"
                    required={mode === 'create'}
                    value={form.projectUrl}
                    onChange={(e) => setForm({ ...form, projectUrl: e.target.value })}
                    onBlur={(e) => {
                      const normalized = normalizeProjectUrl(e.target.value);
                      if (normalized !== form.projectUrl) {
                        setForm((prev) => ({ ...prev, projectUrl: normalized }));
                      }
                    }}
                    placeholder="https://mdsoftware-companey.vercel.app"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] pl-11 pr-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>
                <p className="mt-1.5 text-[12.5px] text-[#5A5D62]">
                  When a client clicks this project on the website, this URL opens directly.
                </p>
              </div>

              <div>
                <label
                  htmlFor="project-tagline"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Short Tagline *
                </label>
                <input
                  id="project-tagline"
                  type="text"
                  required
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  placeholder="High-converting storefront & booking experience"
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="project-image"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62]"
                  >
                    Project Image (Upload or URL) *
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
                  id="project-image"
                  type="text"
                  inputMode="url"
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://ik.imagekit.io/9nkmdolzh/..."
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="project-location"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                  >
                    Location
                  </label>
                  <input
                    id="project-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="India & Global"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-year"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                  >
                    Year
                  </label>
                  <input
                    id="project-year"
                    type="text"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    placeholder="2026"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="project-badge"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62]"
                  >
                    Card Badge Tag (Under Project Card)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, badgeHidden: !prev.badgeHidden }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[12px] font-semibold transition-colors ${
                      form.badgeHidden
                        ? 'border-red-200 bg-red-50 text-red-700'
                        : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#0B0B0A] hover:bg-white'
                    }`}
                  >
                    {form.badgeHidden ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Badge Hidden</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Badge Shown</span>
                      </>
                    )}
                  </button>
                </div>
                <input
                  id="project-badge"
                  type="text"
                  disabled={form.badgeHidden}
                  value={form.badgeLabel}
                  onChange={(e) => setForm({ ...form, badgeLabel: e.target.value })}
                  placeholder={`Default: ${
                    form.category === 'app'
                      ? defaultBadgeTexts.app
                      : defaultBadgeTexts.web
                  } (e.g. E-COMMERCE, PHARMA, FINTECH)`}
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] uppercase placeholder:normal-case focus:border-[#0B0B0A] focus:bg-white focus:outline-none disabled:opacity-50"
                />
              </div>

              <div>
                <label
                  htmlFor="project-materials"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Tech Stack (comma-separated)
                </label>
                <input
                  id="project-materials"
                  type="text"
                  value={form.materials}
                  onChange={(e) => setForm({ ...form, materials: e.target.value })}
                  placeholder="Next.js, TypeScript, Supabase"
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="project-summary"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Project Overview
                </label>
                <textarea
                  id="project-summary"
                  rows={3}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  placeholder="Describe the project scope, features, and business impact..."
                  className="w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] p-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none resize-none"
                />
              </div>

              <div className="pt-4 border-t border-[#0B0B0A]/10 flex flex-wrap items-center justify-end gap-3">
                <Link
                  href="/admin?tab=projects"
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
                      : 'Publish Project'}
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

              {/* Instant Preview Canvas */}
              <div className="mt-5">
                {previewMode === 'client' ? (
                  <div className="rounded-2xl border border-[#0B0B0A]/8 bg-white p-4">
                    {isMobileApp ? (
                      <div className="mx-auto w-full max-w-[230px] aspect-[9/16.5] flex items-center justify-center overflow-hidden rounded-2xl bg-[#F5F6F8]">
                        {form.image ? (
                          <img
                            src={form.image}
                            alt={displayTitle}
                            className="h-full w-full object-contain drop-shadow-[0_20px_32px_rgba(11,11,10,0.16)]"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-[#5A5D62]/60 p-4 text-center">
                            <ImageIcon className="h-8 w-8" />
                            <span className="text-[12.5px]">Mobile App Preview</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#0B0B0A]/8 bg-[#F3F4F6] flex items-center justify-center">
                        {form.image ? (
                          <img
                            src={form.image}
                            alt={displayTitle}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-[#5A5D62]/60 p-4 text-center">
                            <ImageIcon className="h-8 w-8" />
                            <span className="text-[13px]">Website Card Preview</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className={isMobileApp ? 'mt-4 text-center' : 'mt-3.5'}>
                      <p className="text-[15.5px] leading-[1.45]">
                        <span className="font-semibold text-[#0B0B0A] mr-2">
                          {displayTitle}
                        </span>
                        <span className="text-[#4B4E52] font-normal">
                          {displayTagline}
                        </span>
                      </p>

                      {defaultBadgeTexts.showGlobal && !form.badgeHidden && (
                        <span className="mt-2.5 inline-block rounded-[4px] border border-[#0B0B0A]/12 bg-[#FAFAFA] px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#3B3E42]">
                          {form.badgeLabel.trim() ||
                            (isMobileApp ? defaultBadgeTexts.app : defaultBadgeTexts.web)}
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#0B0B0A]/10 bg-white p-5">
                    <div className="overflow-hidden rounded-xl aspect-[16/10] bg-[#F3F4F6] mb-3.5 border border-[#0B0B0A]/5 flex items-center justify-center">
                      {form.image ? (
                        <img
                          src={form.image}
                          alt={displayTitle}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-[#5A5D62]/60">
                          <ImageIcon className="h-8 w-8" />
                          <span className="text-[13px]">Image preview</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5A5D62]">
                      <span>{isMobileApp ? 'Mobile App' : 'Web'}</span>
                      <span>{displayYear}</span>
                    </div>
                    <h3 className="mt-2 text-[18px] font-bold text-[#0B0B0A]">
                      {displayTitle}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] text-[#5A5D62] line-clamp-2">
                      {displayTagline}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#0B0B0A]/10 flex items-center justify-between gap-2">
                      <span className="text-[13px] text-[#5A5D62] truncate">
                        {displayLocation}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 py-1 text-[12.5px] font-semibold text-[#0B0B0A]">
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </span>
                        <span className="inline-flex items-center rounded-lg bg-[#0B0B0A] px-3 py-1 text-[12.5px] font-semibold text-white">
                          Open
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Instant Target URL & Tech Stack Summary */}
              <div className="mt-5 rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                    Click Destination
                  </span>
                  {normalizedPreviewUrl ? (
                    <a
                      href={normalizedPreviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0B0B0A] hover:underline truncate max-w-[230px]"
                    >
                      <span className="truncate">{normalizedPreviewUrl}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <span className="text-[12.5px] text-[#5A5D62]">
                      Case study page
                    </span>
                  )}
                </div>

                {techTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#0B0B0A]/10">
                    {techTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#0B0B0A]/10 bg-white px-2.5 py-1 text-[12px] font-medium text-[#3B3E42]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
