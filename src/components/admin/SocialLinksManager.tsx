'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { SocialIcon } from '@/components/SocialIcon';
import {
  DEFAULT_SOCIAL_LINKS,
  normalizeSocialUrl,
  slugifySocialId,
  SOCIAL_ICON_OPTIONS,
  SocialLinkItem,
  SocialPlatformIcon,
} from '@/lib/social-links';

interface SocialLinksManagerProps {
  onUnauthorized?: () => void;
  onLinksChange?: (links: SocialLinkItem[]) => void;
}

export const SocialLinksManager: React.FC<SocialLinksManagerProps> = ({
  onUnauthorized,
  onLinksChange,
}) => {
  const [links, setLinks] = useState<SocialLinkItem[]>(DEFAULT_SOCIAL_LINKS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Add Social Link state
  const [adding, setAdding] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newIcon, setNewIcon] = useState<SocialPlatformIcon>('instagram');

  // Edit Social Link state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editIcon, setEditIcon] = useState<SocialPlatformIcon>('globe');

  useEffect(() => {
    let active = true;
    fetch('/api/social-links', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.links)) {
          setLinks(data.links);
          onLinksChange?.(data.links);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onLinksChange]);

  const persistLinks = async (
    next: SocialLinkItem[],
    previous: SocialLinkItem[]
  ): Promise<boolean> => {
    setLinks(next);
    onLinksChange?.(next);
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      const res = await fetch('/api/social-links', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ links: next }),
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return false;
      }
      const data = await res.json();
      if (!res.ok) {
        setLinks(previous);
        onLinksChange?.(previous);
        setErrorMsg(data?.error || 'Failed to save social links.');
        return false;
      }
      if (Array.isArray(data?.links)) {
        setLinks(data.links);
        onLinksChange?.(data.links);
      }
      setStatusMsg('Saved');
      return true;
    } catch {
      setLinks(previous);
      onLinksChange?.(previous);
      setErrorMsg('Unable to save social links right now.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const toggleVisibility = (id: string) => {
    const next = links.map((item) =>
      item.id === id ? { ...item, visible: !item.visible } : item
    );
    persistLinks(next, links);
  };

  const moveLink = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= links.length) return;
    const next = [...links];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    persistLinks(next, links);
  };

  const startEdit = (item: SocialLinkItem) => {
    setEditingId(item.id);
    setEditLabel(item.label);
    setEditUrl(item.url);
    setEditIcon(item.icon);
  };

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId) return;
    const label = editLabel.trim();
    const url = normalizeSocialUrl(editUrl);
    if (!label || !url) return;

    const next = links.map((item) =>
      item.id === editingId
        ? { ...item, label, url, icon: editIcon }
        : item
    );
    const ok = await persistLinks(next, links);
    if (ok) setEditingId(null);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const label = newLabel.trim();
    const url = normalizeSocialUrl(newUrl);
    if (!label || !url) return;

    let id = slugifySocialId(label);
    if (links.some((item) => item.id === id)) {
      id = `${id}-${String(Date.now()).slice(-4)}`;
    }

    const next: SocialLinkItem[] = [
      ...links,
      { id, label, url, icon: newIcon, visible: true },
    ];
    const ok = await persistLinks(next, links);
    if (ok) {
      setNewLabel('');
      setNewUrl('');
      setAdding(false);
    }
  };

  const handleDelete = (item: SocialLinkItem) => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm(`Delete "${item.label}" social link?`)
    ) {
      return;
    }
    const next = links.filter((l) => l.id !== item.id);
    if (editingId === item.id) setEditingId(null);
    persistLinks(next, links);
  };

  const handleReset = () => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm('Reset footer social links to defaults?')
    ) {
      return;
    }
    setEditingId(null);
    setAdding(false);
    persistLinks(DEFAULT_SOCIAL_LINKS, links);
  };

  const visibleCount = links.filter((l) => l.visible).length;

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-[#0B0B0A]/12 bg-white px-4 py-1.5 text-[13px] font-semibold text-[#0B0B0A]">
            {visibleCount}/{links.length} Visible in Footer
          </span>
          {saving && (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[12px] font-semibold text-amber-700">
              Saving...
            </span>
          )}
          {!saving && statusMsg && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[12px] font-semibold text-emerald-700">
              <Check className="h-3.5 w-3.5" />
              <span>{statusMsg}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={handleReset}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#0B0B0A]/15 bg-white px-4 text-[13px] font-semibold text-[#5A5D62] hover:border-[#0B0B0A] hover:text-[#0B0B0A] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={() => setAdding((prev) => !prev)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0B0B0A] px-5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#1E1C18] transition-colors"
          >
            <Plus className="h-4 w-4 text-[#00D4FF]" />
            <span>Add Social Link</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
          {errorMsg}
        </div>
      )}

      {adding && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-[#0B0B0A]/15 bg-white p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end shadow-sm"
        >
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-1.5">
              Platform Label *
            </label>
            <input
              type="text"
              required
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="e.g. X / Twitter"
              className="h-10 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[14px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-1.5">
              Icon
            </label>
            <select
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value as SocialPlatformIcon)}
              className="h-10 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[14px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
            >
              {SOCIAL_ICON_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-4">
            <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-1.5">
              Profile URL *
            </label>
            <input
              type="text"
              required
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="https://instagram.com/..."
              className="h-10 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[14px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2 flex items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="h-10 flex-1 rounded-xl bg-[#0B0B0A] px-3 text-[13px] font-semibold text-white hover:bg-[#1E1C18]"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="h-10 w-10 inline-flex items-center justify-center rounded-xl border border-[#0B0B0A]/15 text-[#5A5D62] hover:text-[#0B0B0A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </form>
      )}

      {/* List of Social Links */}
      <div className="rounded-2xl border border-[#0B0B0A]/10 bg-white divide-y divide-[#0B0B0A]/10 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-[14px] text-[#5A5D62]">
            Loading footer social links...
          </div>
        ) : links.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-[16px] font-medium text-[#0B0B0A]">
              No social links configured.
            </p>
            <p className="mt-1 text-[14px] text-[#5A5D62]">
              Click &ldquo;Add Social Link&rdquo; or &ldquo;Reset Defaults&rdquo; to display links in the footer.
            </p>
          </div>
        ) : (
          links.map((item, idx) => {
            const isEditing = editingId === item.id;

            if (isEditing) {
              return (
                <form
                  key={item.id}
                  onSubmit={saveEdit}
                  className="p-4 sm:p-5 bg-[#FAFAFA] grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                >
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-1.5">
                      Label *
                    </label>
                    <input
                      type="text"
                      required
                      value={editLabel}
                      onChange={(e) => setEditLabel(e.target.value)}
                      className="h-10 w-full rounded-xl border border-[#0B0B0A]/15 bg-white px-3 text-[14px] focus:border-[#0B0B0A] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-1.5">
                      Icon
                    </label>
                    <select
                      value={editIcon}
                      onChange={(e) => setEditIcon(e.target.value as SocialPlatformIcon)}
                      className="h-10 w-full rounded-xl border border-[#0B0B0A]/15 bg-white px-3 text-[14px] focus:border-[#0B0B0A] focus:outline-none"
                    >
                      {SOCIAL_ICON_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A5D62] mb-1.5">
                      Profile URL *
                    </label>
                    <input
                      type="text"
                      required
                      value={editUrl}
                      onChange={(e) => setEditUrl(e.target.value)}
                      className="h-10 w-full rounded-xl border border-[#0B0B0A]/15 bg-white px-3 text-[14px] focus:border-[#0B0B0A] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="h-10 flex-1 rounded-xl bg-[#0B0B0A] px-3 text-[13px] font-semibold text-white hover:bg-[#1E1C18]"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="h-10 w-10 inline-flex items-center justify-center rounded-xl border border-[#0B0B0A]/15 bg-white text-[#5A5D62] hover:text-[#0B0B0A]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              );
            }

            return (
              <div
                key={item.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFAFA]/70 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      item.visible
                        ? 'border-[#0B0B0A]/15 bg-[#121315] text-[#00D4FF]'
                        : 'border-[#0B0B0A]/10 bg-[#F3F4F6] text-[#8A8E94]'
                    }`}
                  >
                    <SocialIcon icon={item.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p
                        className={`font-semibold text-[15.5px] ${
                          item.visible ? 'text-[#0B0B0A]' : 'text-[#7D8085] line-through'
                        }`}
                      >
                        {item.label}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          item.visible
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-[#F3F4F6] text-[#5A5D62] border border-[#0B0B0A]/10'
                        }`}
                      >
                        {item.visible ? 'Shown' : 'Hidden'}
                      </span>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-[13px] text-[#5A5D62] hover:text-[#0B0B0A] hover:underline truncate max-w-full"
                    >
                      <span className="truncate">{item.url}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={saving || idx === 0}
                    onClick={() => moveLink(idx, -1)}
                    title="Move up"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/12 bg-[#FAFAFA] text-[#0B0B0A] hover:border-[#0B0B0A] disabled:opacity-35 disabled:pointer-events-none"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={saving || idx === links.length - 1}
                    onClick={() => moveLink(idx, 1)}
                    title="Move down"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/12 bg-[#FAFAFA] text-[#0B0B0A] hover:border-[#0B0B0A] disabled:opacity-35 disabled:pointer-events-none"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => toggleVisibility(item.id)}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-semibold transition-colors ${
                      item.visible
                        ? 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#0B0B0A] hover:bg-white'
                        : 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                    }`}
                  >
                    {item.visible ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5 text-[#00D4FF]" />
                        <span>Show</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    title={`Edit ${item.label}`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 text-[12.5px] font-semibold text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white transition-colors"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleDelete(item)}
                    title={`Delete ${item.label}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#5A5D62] hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
