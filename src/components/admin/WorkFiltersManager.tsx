'use client';

import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Code,
  Cpu,
  Eye,
  EyeOff,
  Globe,
  Layers,
  Pencil,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  BUTTON_ICON_OPTIONS,
  ButtonIconName,
  DEFAULT_WORK_FILTER_SETTINGS,
  parseKeywordsInput,
  slugifyFilterId,
  WorkCategoryPill,
  WorkFilterSettings,
  WorkPrimaryButton,
} from '@/lib/work-filters';

interface WorkFiltersManagerProps {
  onUnauthorized?: () => void;
}

const ICONS_MAP: Record<ButtonIconName, React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  cpu: Cpu,
  sparkles: Sparkles,
  code: Code,
  briefcase: Briefcase,
};

export const WorkFiltersManager: React.FC<WorkFiltersManagerProps> = ({
  onUnauthorized,
}) => {
  const [settings, setSettings] = useState<WorkFilterSettings>(
    DEFAULT_WORK_FILTER_SETTINGS
  );
  const [expanded, setExpanded] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Add Button state
  const [addingButton, setAddingButton] = useState(false);
  const [newBtnLabel, setNewBtnLabel] = useState('');
  const [newBtnIcon, setNewBtnIcon] = useState<ButtonIconName>('layers');
  const [newBtnKeywords, setNewBtnKeywords] = useState('');

  // Edit Button state
  const [editingBtnId, setEditingBtnId] = useState<string | null>(null);
  const [editBtnLabel, setEditBtnLabel] = useState('');
  const [editBtnIcon, setEditBtnIcon] = useState<ButtonIconName>('globe');
  const [editBtnKeywords, setEditBtnKeywords] = useState('');

  // Add Category state (keyed by buttonId)
  const [addingCatForBtn, setAddingCatForBtn] = useState<string | null>(null);
  const [newCatLabel, setNewCatLabel] = useState('');
  const [newCatKeywords, setNewCatKeywords] = useState('');

  // Edit Category state (keyed by `${buttonId}:${id}`)
  const [editingCatKey, setEditingCatKey] = useState<string | null>(null);
  const [editCatLabel, setEditCatLabel] = useState('');
  const [editCatKeywords, setEditCatKeywords] = useState('');

  // Global Card Badge defaults draft state
  const [webBadgeDraft, setWebBadgeDraft] = useState(
    DEFAULT_WORK_FILTER_SETTINGS.defaultWebBadge
  );
  const [appBadgeDraft, setAppBadgeDraft] = useState(
    DEFAULT_WORK_FILTER_SETTINGS.defaultAppBadge
  );

  useEffect(() => {
    let active = true;
    fetch('/api/projects/filters', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.settings?.buttons) {
          setSettings(data.settings);
          setWebBadgeDraft(data.settings.defaultWebBadge || 'SAAS & WEB');
          setAppBadgeDraft(data.settings.defaultAppBadge || 'MOBILE APP');
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const persistSettings = async (
    next: WorkFilterSettings,
    previous: WorkFilterSettings
  ): Promise<boolean> => {
    setSettings(next);
    setSaving(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      const res = await fetch('/api/projects/filters', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: next }),
      });
      if (res.status === 401) {
        onUnauthorized?.();
        return false;
      }
      const data = await res.json();
      if (!res.ok) {
        setSettings(previous);
        setErrorMsg(data?.error || 'Failed to save filter settings.');
        return false;
      }
      if (data?.settings?.buttons) {
        setSettings(data.settings);
      }
      setStatusMsg('Saved');
      return true;
    } catch {
      setSettings(previous);
      setErrorMsg('Unable to save filter settings right now.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  // --- Primary Button handlers ---
  const toggleButtonVisibility = (id: string) => {
    const next: WorkFilterSettings = {
      ...settings,
      buttons: settings.buttons.map((b) =>
        b.id === id ? { ...b, visible: !b.visible } : b
      ),
    };
    persistSettings(next, settings);
  };

  const startEditButton = (btn: WorkPrimaryButton) => {
    setEditingBtnId(btn.id);
    setEditBtnLabel(btn.labelEn);
    setEditBtnIcon(btn.icon);
    setEditBtnKeywords(btn.keywords.join(', '));
  };

  const saveEditButton = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBtnId || !editBtnLabel.trim()) return;
    const label = editBtnLabel.trim();
    const next: WorkFilterSettings = {
      ...settings,
      buttons: settings.buttons.map((b) =>
        b.id === editingBtnId
          ? {
              ...b,
              labelEn: label,
              labelIt: label,
              icon: editBtnIcon,
              keywords: parseKeywordsInput(editBtnKeywords),
            }
          : b
      ),
    };
    const ok = await persistSettings(next, settings);
    if (ok) setEditingBtnId(null);
  };

  const handleAddButton = async (e: React.FormEvent) => {
    e.preventDefault();
    const label = newBtnLabel.trim();
    if (!label) return;
    let id = slugifyFilterId(label, 'btn');
    if (settings.buttons.some((b) => b.id === id)) {
      id = `${id}-${String(Date.now()).slice(-4)}`;
    }
    const keywords = parseKeywordsInput(newBtnKeywords);
    const created: WorkPrimaryButton = {
      id,
      labelEn: label,
      labelIt: label,
      icon: newBtnIcon,
      visible: true,
      keywords: keywords.length > 0 ? keywords : [label.toLowerCase()],
    };
    const next: WorkFilterSettings = {
      ...settings,
      buttons: [...settings.buttons, created],
    };
    const ok = await persistSettings(next, settings);
    if (ok) {
      setNewBtnLabel('');
      setNewBtnKeywords('');
      setAddingButton(false);
    }
  };

  const handleDeleteButton = (btn: WorkPrimaryButton) => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm(`Delete "${btn.labelEn}" button and its categories?`)
    ) {
      return;
    }
    const next: WorkFilterSettings = {
      ...settings,
      buttons: settings.buttons.filter((b) => b.id !== btn.id),
      categories: settings.categories.filter((c) => c.buttonId !== btn.id),
    };
    if (editingBtnId === btn.id) setEditingBtnId(null);
    persistSettings(next, settings);
  };

  // --- Category Pill handlers ---
  const toggleCategoryVisibility = (buttonId: string, id: string) => {
    const next: WorkFilterSettings = {
      ...settings,
      categories: settings.categories.map((c) =>
        c.buttonId === buttonId && c.id === id ? { ...c, visible: !c.visible } : c
      ),
    };
    persistSettings(next, settings);
  };

  const setGroupVisibility = (buttonId: string, visible: boolean) => {
    const next: WorkFilterSettings = {
      ...settings,
      categories: settings.categories.map((c) =>
        c.buttonId === buttonId ? { ...c, visible } : c
      ),
    };
    persistSettings(next, settings);
  };

  const startEditCategory = (cat: WorkCategoryPill) => {
    setEditingCatKey(`${cat.buttonId}:${cat.id}`);
    setEditCatLabel(cat.labelEn);
    setEditCatKeywords(cat.keywords.join(', '));
  };

  const saveEditCategory = async (
    e: React.FormEvent,
    buttonId: string,
    id: string
  ) => {
    e.preventDefault();
    const label = editCatLabel.trim();
    if (!label) return;
    const parsedKw = parseKeywordsInput(editCatKeywords);
    const next: WorkFilterSettings = {
      ...settings,
      categories: settings.categories.map((c) =>
        c.buttonId === buttonId && c.id === id
          ? {
              ...c,
              labelEn: label,
              labelIt: label,
              keywords: parsedKw.length > 0 ? parsedKw : [label.toLowerCase()],
            }
          : c
      ),
    };
    const ok = await persistSettings(next, settings);
    if (ok) setEditingCatKey(null);
  };

  const handleAddCategory = async (e: React.FormEvent, buttonId: string) => {
    e.preventDefault();
    const label = newCatLabel.trim();
    if (!label) return;
    let id = slugifyFilterId(label, 'cat');
    const existingForBtn = settings.categories.filter((c) => c.buttonId === buttonId);
    if (existingForBtn.some((c) => c.id === id)) {
      id = `${id}-${String(Date.now()).slice(-4)}`;
    }
    const parsedKw = parseKeywordsInput(newCatKeywords);
    const created: WorkCategoryPill = {
      id,
      buttonId,
      labelEn: label,
      labelIt: label,
      keywords: parsedKw.length > 0 ? parsedKw : [label.toLowerCase()],
      visible: true,
    };
    const next: WorkFilterSettings = {
      ...settings,
      categories: [...settings.categories, created],
    };
    const ok = await persistSettings(next, settings);
    if (ok) {
      setNewCatLabel('');
      setNewCatKeywords('');
      setAddingCatForBtn(null);
    }
  };

  const handleDeleteCategory = (cat: WorkCategoryPill) => {
    const next: WorkFilterSettings = {
      ...settings,
      categories: settings.categories.filter(
        (c) => !(c.buttonId === cat.buttonId && c.id === cat.id)
      ),
    };
    if (editingCatKey === `${cat.buttonId}:${cat.id}`) {
      setEditingCatKey(null);
    }
    persistSettings(next, settings);
  };

  const handleResetDefaults = () => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm('Reset all filter buttons and categories to their original defaults?')
    ) {
      return;
    }
    setEditingBtnId(null);
    setEditingCatKey(null);
    setAddingButton(false);
    setAddingCatForBtn(null);
    setWebBadgeDraft(DEFAULT_WORK_FILTER_SETTINGS.defaultWebBadge);
    setAppBadgeDraft(DEFAULT_WORK_FILTER_SETTINGS.defaultAppBadge);
    persistSettings(DEFAULT_WORK_FILTER_SETTINGS, settings);
  };

  const toggleCardBadges = () => {
    persistSettings(
      { ...settings, showCardBadges: !settings.showCardBadges },
      settings
    );
  };

  const saveBadgeDefaults = (e: React.FormEvent) => {
    e.preventDefault();
    const nextWeb = webBadgeDraft.trim() || 'SAAS & WEB';
    const nextApp = appBadgeDraft.trim() || 'MOBILE APP';
    setWebBadgeDraft(nextWeb);
    setAppBadgeDraft(nextApp);
    persistSettings(
      { ...settings, defaultWebBadge: nextWeb, defaultAppBadge: nextApp },
      settings
    );
  };

  const visibleButtonsCount = settings.buttons.filter((b) => b.visible).length;
  const visibleCategoriesCount = settings.categories.filter((c) => c.visible).length;

  return (
    <div className="rounded-2xl border border-[#0B0B0A]/10 bg-white overflow-hidden">
      <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex flex-1 min-w-[240px] items-center gap-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#121315] text-white shrink-0">
            <SlidersHorizontal className="h-4 w-4 text-[#00D4FF]" />
          </span>
          <div>
            <h3 className="font-sans text-[16px] font-bold text-[#0B0B0A]">
              Our Work Filter Buttons & Categories
            </h3>
            <p className="text-[13px] text-[#5A5D62]">
              Edit labels, add new buttons or categories, and toggle visibility ({visibleButtonsCount}/{settings.buttons.length} buttons · {visibleCategoriesCount}/{settings.categories.length} categories visible).
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          {saving && (
            <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[12px] font-semibold text-amber-700">
              Saving...
            </span>
          )}
          {!saving && statusMsg && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[12px] font-semibold text-emerald-700">
              <Check className="h-3.5 w-3.5" />
              <span>{statusMsg}</span>
            </span>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={handleResetDefaults}
            title="Reset buttons and categories to defaults"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#0B0B0A]/12 bg-[#FAFAFA] px-2.5 text-[12px] font-semibold text-[#5A5D62] hover:border-[#0B0B0A]/35 hover:text-[#0B0B0A] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Collapse filter manager' : 'Expand filter manager'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/12 text-[#0B0B0A] hover:bg-[#FAFAFA]"
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-[#0B0B0A]/10 px-5 py-5 space-y-6 bg-[#FAFAFA]/60">
          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <p className="text-[13.5px] text-[#5A5D62]">Loading filter settings...</p>
          ) : (
            <>
              {/* 1. MAIN SWITCH BUTTONS */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                    Main Switch Buttons
                  </p>
                  <button
                    type="button"
                    onClick={() => setAddingButton((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B0B0A]/15 bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0B0B0A] hover:border-[#0B0B0A] transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Button</span>
                  </button>
                </div>

                {addingButton && (
                  <form
                    onSubmit={handleAddButton}
                    className="mb-3 rounded-xl border border-[#0B0B0A]/15 bg-white p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
                  >
                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                        Button Text *
                      </label>
                      <input
                        type="text"
                        required
                        value={newBtnLabel}
                        onChange={(e) => setNewBtnLabel(e.target.value)}
                        placeholder="e.g. AI & SaaS"
                        className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[13px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                        Icon
                      </label>
                      <select
                        value={newBtnIcon}
                        onChange={(e) => setNewBtnIcon(e.target.value as ButtonIconName)}
                        className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 text-[13px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                      >
                        {BUTTON_ICON_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                        Match Keywords (comma)
                      </label>
                      <input
                        type="text"
                        value={newBtnKeywords}
                        onChange={(e) => setNewBtnKeywords(e.target.value)}
                        placeholder="ai, saas, cloud"
                        className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[13px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2 flex items-center gap-1.5">
                      <button
                        type="submit"
                        disabled={saving}
                        className="h-9 flex-1 rounded-lg bg-[#0B0B0A] px-3 text-[12.5px] font-semibold text-white hover:bg-[#1E1C18]"
                      >
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddingButton(false)}
                        className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#0B0B0A]/15 text-[#5A5D62] hover:text-[#0B0B0A]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}

                <div className="flex flex-wrap gap-3">
                  {settings.buttons.map((btn) => {
                    const Icon = ICONS_MAP[btn.icon] || Globe;
                    const isEditing = editingBtnId === btn.id;

                    if (isEditing) {
                      return (
                        <form
                          key={btn.id}
                          onSubmit={saveEditButton}
                          className="w-full rounded-xl border border-[#0B0B0A]/25 bg-white p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end shadow-sm"
                        >
                          <div className="sm:col-span-4">
                            <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                              Button Text *
                            </label>
                            <input
                              type="text"
                              required
                              value={editBtnLabel}
                              onChange={(e) => setEditBtnLabel(e.target.value)}
                              className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[13px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                              Icon
                            </label>
                            <select
                              value={editBtnIcon}
                              onChange={(e) =>
                                setEditBtnIcon(e.target.value as ButtonIconName)
                              }
                              className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 text-[13px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                            >
                              {BUTTON_ICON_OPTIONS.map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-3">
                            <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                              Extra Keywords (optional)
                            </label>
                            <input
                              type="text"
                              value={editBtnKeywords}
                              onChange={(e) => setEditBtnKeywords(e.target.value)}
                              placeholder={
                                btn.id === 'web' || btn.id === 'app'
                                  ? 'auto-matches built-in + keywords'
                                  : 'ai, saas, cloud'
                              }
                              className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[13px] focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2 flex items-center gap-1.5">
                            <button
                              type="submit"
                              disabled={saving}
                              className="h-9 flex-1 rounded-lg bg-[#0B0B0A] px-3 text-[12.5px] font-semibold text-white hover:bg-[#1E1C18]"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingBtnId(null)}
                              className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#0B0B0A]/15 text-[#5A5D62] hover:text-[#0B0B0A]"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </form>
                      );
                    }

                    return (
                      <div
                        key={btn.id}
                        className={`inline-flex items-center gap-1.5 rounded-xl border p-1.5 transition-all ${
                          btn.visible
                            ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white shadow-sm'
                            : 'border-[#0B0B0A]/15 bg-white text-[#5A5D62]'
                        }`}
                      >
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => toggleButtonVisibility(btn.id)}
                          className="inline-flex items-center gap-2 px-2.5 py-1 text-[13px] font-semibold"
                        >
                          <Icon
                            className={`h-4 w-4 ${
                              btn.visible ? 'text-[#00D4FF]' : 'text-[#7D8085]'
                            }`}
                          />
                          <span>{btn.labelEn}</span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                              btn.visible
                                ? 'bg-white/15 text-white'
                                : 'bg-[#F3F4F6] text-[#5A5D62]'
                            }`}
                          >
                            {btn.visible ? (
                              <>
                                <Eye className="h-3 w-3" />
                                <span>Shown</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="h-3 w-3" />
                                <span>Hidden</span>
                              </>
                            )}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => startEditButton(btn)}
                          title={`Edit "${btn.labelEn}"`}
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                            btn.visible
                              ? 'text-white/75 hover:bg-white/15 hover:text-white'
                              : 'text-[#5A5D62] hover:bg-[#F3F4F6] hover:text-[#0B0B0A]'
                          }`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>

                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => handleDeleteButton(btn)}
                          title={`Delete "${btn.labelEn}"`}
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                            btn.visible
                              ? 'text-white/65 hover:bg-red-500/20 hover:text-red-300'
                              : 'text-[#7D8085] hover:bg-red-50 hover:text-red-600'
                          }`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. CATEGORY PILLS PER BUTTON */}
              {settings.buttons.map((btn) => {
                const cats = settings.categories.filter((c) => c.buttonId === btn.id);
                const isAddingHere = addingCatForBtn === btn.id;

                return (
                  <div
                    key={btn.id}
                    className="rounded-xl border border-[#0B0B0A]/8 bg-white p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                        {btn.labelEn} Categories ({cats.filter((c) => c.visible).length}/{cats.length})
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-semibold">
                        <button
                          type="button"
                          onClick={() => {
                            setAddingCatForBtn(isAddingHere ? null : btn.id);
                            setNewCatLabel('');
                            setNewCatKeywords('');
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 py-1 text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Category</span>
                        </button>
                        {cats.length > 0 && (
                          <>
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => setGroupVisibility(btn.id, true)}
                              className="text-[#0B0B0A] hover:underline"
                            >
                              Show All
                            </button>
                            <span className="text-[#0B0B0A]/25">·</span>
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => setGroupVisibility(btn.id, false)}
                              className="text-[#5A5D62] hover:text-[#0B0B0A] hover:underline"
                            >
                              Hide All
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {isAddingHere && (
                      <form
                        onSubmit={(e) => handleAddCategory(e, btn.id)}
                        className="rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] p-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
                      >
                        <div className="sm:col-span-5">
                          <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                            Category Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={newCatLabel}
                            onChange={(e) => setNewCatLabel(e.target.value)}
                            placeholder="e.g. Healthcare & FinTech"
                            className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-white px-3 text-[13px] focus:border-[#0B0B0A] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-5">
                          <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                            Match Keywords (comma separated)
                          </label>
                          <input
                            type="text"
                            value={newCatKeywords}
                            onChange={(e) => setNewCatKeywords(e.target.value)}
                            placeholder="health, medical, fintech (optional)"
                            className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-white px-3 text-[13px] focus:border-[#0B0B0A] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-2 flex items-center gap-1.5">
                          <button
                            type="submit"
                            disabled={saving}
                            className="h-9 flex-1 rounded-lg bg-[#0B0B0A] px-3 text-[12.5px] font-semibold text-white hover:bg-[#1E1C18]"
                          >
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => setAddingCatForBtn(null)}
                            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#0B0B0A]/15 bg-white text-[#5A5D62] hover:text-[#0B0B0A]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </form>
                    )}

                    {cats.length === 0 ? (
                      <p className="text-[13px] text-[#7D8085]">
                        No categories under {btn.labelEn} yet. Click &ldquo;Add Category&rdquo; to create one.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {cats.map((sub) => {
                          const catKey = `${sub.buttonId}:${sub.id}`;
                          const isEditing = editingCatKey === catKey;

                          if (isEditing) {
                            return (
                              <form
                                key={catKey}
                                onSubmit={(e) => saveEditCategory(e, sub.buttonId, sub.id)}
                                className="w-full rounded-xl border border-[#014EFC]/35 bg-[#FAFAFA] p-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
                              >
                                <div className="sm:col-span-5">
                                  <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                                    Category Text *
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    value={editCatLabel}
                                    onChange={(e) => setEditCatLabel(e.target.value)}
                                    className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-white px-3 text-[13px] focus:border-[#0B0B0A] focus:outline-none"
                                  />
                                </div>
                                <div className="sm:col-span-5">
                                  <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                                    Match Keywords (comma separated)
                                  </label>
                                  <input
                                    type="text"
                                    value={editCatKeywords}
                                    onChange={(e) => setEditCatKeywords(e.target.value)}
                                    className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-white px-3 text-[13px] focus:border-[#0B0B0A] focus:outline-none"
                                  />
                                </div>
                                <div className="sm:col-span-2 flex items-center gap-1.5">
                                  <button
                                    type="submit"
                                    disabled={saving}
                                    className="h-9 flex-1 rounded-lg bg-[#0B0B0A] px-3 text-[12.5px] font-semibold text-white hover:bg-[#1E1C18]"
                                  >
                                    Save
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingCatKey(null)}
                                    className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#0B0B0A]/15 bg-white text-[#5A5D62] hover:text-[#0B0B0A]"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                              </form>
                            );
                          }

                          return (
                            <div
                              key={catKey}
                              className={`inline-flex items-center gap-1 rounded-lg border px-1.5 py-1 transition-all ${
                                sub.visible
                                  ? 'border-[#014EFC]/35 bg-[#014EFC]/10 text-[#014EFC]'
                                  : 'border-[#0B0B0A]/12 bg-white text-[#7D8085]'
                              }`}
                            >
                              <button
                                type="button"
                                disabled={saving}
                                onClick={() => toggleCategoryVisibility(sub.buttonId, sub.id)}
                                className={`inline-flex items-center gap-1.5 px-1.5 py-0.5 text-[12.5px] ${
                                  sub.visible ? 'font-semibold' : 'font-medium line-through'
                                }`}
                              >
                                {sub.visible ? (
                                  <Eye className="h-3.5 w-3.5 shrink-0" />
                                ) : (
                                  <EyeOff className="h-3.5 w-3.5 shrink-0" />
                                )}
                                <span>{sub.labelEn}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => startEditCategory(sub)}
                                title={`Edit "${sub.labelEn}"`}
                                className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-black/10 transition-colors"
                              >
                                <Pencil className="h-3 w-3" />
                              </button>

                              <button
                                type="button"
                                disabled={saving}
                                onClick={() => handleDeleteCategory(sub)}
                                title={`Delete "${sub.labelEn}"`}
                                className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-red-100 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
              {/* 3. PROJECT CARD BADGE CONTROLS */}
              <div className="rounded-xl border border-[#0B0B0A]/8 bg-white p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                      Project Card Badges (Tag Under Each Card)
                    </p>
                    <p className="text-[12.5px] text-[#5A5D62] mt-0.5">
                      Show or hide the tag pill under cards, edit default texts, or customize per project in Add/Edit Project.
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={toggleCardBadges}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[12.5px] font-semibold transition-all ${
                      settings.showCardBadges
                        ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                        : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#5A5D62]'
                    }`}
                  >
                    {settings.showCardBadges ? (
                      <>
                        <Eye className="h-3.5 w-3.5 text-[#00D4FF]" />
                        <span>Card Badges: Shown</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Card Badges: Hidden</span>
                      </>
                    )}
                  </button>
                </div>

                <form
                  onSubmit={saveBadgeDefaults}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end pt-2 border-t border-[#0B0B0A]/8"
                >
                  <div className="sm:col-span-5">
                    <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                      Default Web Card Badge
                    </label>
                    <input
                      type="text"
                      value={webBadgeDraft}
                      onChange={(e) => setWebBadgeDraft(e.target.value)}
                      placeholder="SAAS & WEB"
                      className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[13px] uppercase focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A5D62] mb-1">
                      Default App Card Badge
                    </label>
                    <input
                      type="text"
                      value={appBadgeDraft}
                      onChange={(e) => setAppBadgeDraft(e.target.value)}
                      placeholder="MOBILE APP"
                      className="h-9 w-full rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[13px] uppercase focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="h-9 w-full rounded-lg bg-[#0B0B0A] px-3 text-[12.5px] font-semibold text-white hover:bg-[#1E1C18]"
                    >
                      Save Text
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
