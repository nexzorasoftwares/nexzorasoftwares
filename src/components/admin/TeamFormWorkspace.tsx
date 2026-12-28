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
import type { TeamMemberRecord } from '@/lib/cms';

interface TeamFormWorkspaceProps {
  mode: 'create' | 'edit';
  memberId?: string;
}

export const TeamFormWorkspace: React.FC<TeamFormWorkspaceProps> = ({
  mode,
  memberId = '',
}) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [previewMode, setPreviewMode] = useState<'client' | 'admin'>('client');

  const [form, setForm] = useState({
    name: '',
    groupName: 'Team' as 'Co-Founder' | 'Team',
    role: '',
    image: '',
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

        if (mode === 'edit' && memberId) {
          const res = await fetch('/api/team', { cache: 'no-store' });
          const data = await res.json();
          if (!active) return;

          const list = Array.isArray(data?.team) ? (data.team as TeamMemberRecord[]) : [];
          const target = list.find((m) => m.id === memberId);

          if (!target) {
            setErrorMsg('Team member not found.');
            setLoading(false);
            return;
          }

          setForm({
            name: target.name,
            groupName: target.groupName,
            role: target.roleEn,
            image: target.image,
          });
        }

        setLoading(false);
      } catch {
        if (active) {
          setErrorMsg('Unable to load team workspace.');
          setLoading(false);
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, [memberId, mode, router]);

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
        setErrorMsg(data?.error || 'Unable to upload portrait.');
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
      const res = await fetch('/api/team', {
        method: mode === 'edit' ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mode === 'edit' ? { id: memberId, ...form } : form),
      });
      if (res.status === 401) {
        router.replace('/admin');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Unable to save team member.');
        return;
      }
      router.push('/admin?tab=team');
    } catch {
      setErrorMsg('Failed to save member. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121315] text-white flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-[15px] font-medium text-white/80">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] animate-pulse" />
          <span>{mode === 'edit' ? 'Loading member editor...' : 'Loading Add Member form...'}</span>
        </div>
      </div>
    );
  }

  const displayName = form.name.trim() || 'Member Name';
  const displayRole =
    form.role.trim() ||
    (form.groupName === 'Co-Founder' ? 'Co-Founder' : 'Senior Full Stack Developer');
  const groupLabel = form.groupName === 'Co-Founder' ? 'Leadership' : 'Engineering';

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0B0A]">
      {/* Top Studio Header */}
      <header className="bg-[#121315] text-white border-b border-white/10 px-5 sm:px-8 py-4">
        <div className="mx-auto max-w-[1320px] flex items-center justify-between gap-4">
          <Link href="/admin?tab=team" className="flex items-center gap-3">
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
                router.push('/admin?tab=team');
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-white hover:text-[#0B0B0A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Team</span>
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
                {mode === 'edit' ? 'Edit Team Member' : 'Add Team Member'}
              </h1>
              <p className="mt-1.5 text-[15px] text-[#5A5D62]">
                {mode === 'edit'
                  ? 'Update member details and preview the monochrome portrait live on the right.'
                  : 'Add a co-founder or engineer and see their portrait card live on the right.'}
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
                  htmlFor="member-name"
                  className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="member-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Aarav Verma"
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2">
                    Group *
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { id: 'Team', label: 'Engineering' },
                      { id: 'Co-Founder', label: 'Leadership' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            groupName: opt.id as 'Co-Founder' | 'Team',
                            role:
                              mode === 'create' && !form.role
                                ? opt.id === 'Co-Founder'
                                  ? 'Co-Founder'
                                  : 'Senior Full Stack Developer'
                                : form.role,
                          })
                        }
                        className={`h-11 rounded-xl border text-[14px] font-semibold transition-colors ${
                          form.groupName === opt.id
                            ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                            : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#3B3E42] hover:bg-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="member-role"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-2"
                  >
                    Role / Title *
                  </label>
                  <input
                    id="member-role"
                    type="text"
                    required
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="Senior Full Stack Developer"
                    className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="member-image"
                    className="block text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62]"
                  >
                    Portrait Image (Upload or URL) *
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 py-1 text-[12.5px] font-semibold text-[#0B0B0A] hover:bg-white transition-colors">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Portrait'}</span>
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
                  id="member-image"
                  type="text"
                  inputMode="url"
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://ik.imagekit.io/9nkmdolzh/..."
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-4 text-[15px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-[#0B0B0A]/10 flex flex-wrap items-center justify-end gap-3">
                <Link
                  href="/admin?tab=team"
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
                      : 'Add Member'}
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

              <div className="mt-5 max-w-[300px] mx-auto">
                {previewMode === 'client' ? (
                  <div>
                    <div className="overflow-hidden rounded-lg bg-[#F5F6F7] aspect-[1/1.06] border border-[#0B0B0A]/10 flex items-center justify-center">
                      {form.image ? (
                        <img
                          src={form.image}
                          alt={displayName}
                          className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-[#5A5D62]/60">
                          <ImageIcon className="h-8 w-8" />
                          <span className="text-[13px]">Portrait Preview</span>
                        </div>
                      )}
                    </div>
                    <p className="mt-3 text-[13.5px] leading-snug">
                      <span className="font-semibold text-[#0B0B0A]">{displayName}</span>{' '}
                      <span className="text-[#5A5D62]">• {displayRole}</span>
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#0B0B0A]/10 bg-white p-4">
                    <div className="overflow-hidden rounded-xl aspect-[1/1.05] bg-[#F3F4F6] mb-3.5 flex items-center justify-center">
                      {form.image ? (
                        <img
                          src={form.image}
                          alt={displayName}
                          className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-[#5A5D62]/60">
                          <ImageIcon className="h-8 w-8" />
                          <span className="text-[13px]">Portrait Preview</span>
                        </div>
                      )}
                    </div>
                    <span className="inline-block rounded-full bg-[#F5F6F8] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                      {groupLabel}
                    </span>
                    <h3 className="mt-2 text-[17.5px] font-bold text-[#0B0B0A]">
                      {displayName}
                    </h3>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="text-[14px] text-[#5A5D62] truncate">{displayRole}</p>
                      <span className="inline-flex items-center gap-1 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 py-1 text-[12px] font-semibold text-[#0B0B0A] shrink-0">
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </span>
                    </div>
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
