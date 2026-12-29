'use client';

import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Eye, EyeOff, Globe, SlidersHorizontal, Smartphone } from 'lucide-react';
import {
  APP_SUBTYPES,
  DEFAULT_WORK_FILTER_SETTINGS,
  SubTypeOption,
  WEB_SUBTYPES,
  WorkFilterSettings,
} from '@/lib/work-filters';

interface WorkFiltersManagerProps {
  onUnauthorized?: () => void;
}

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

  useEffect(() => {
    let active = true;
    fetch('/api/projects/filters', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.settings) {
          setSettings(data.settings);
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
  ) => {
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
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setSettings(previous);
        setErrorMsg(data?.error || 'Failed to save filter visibility.');
        return;
      }
      if (data?.settings) {
        setSettings(data.settings);
      }
      setStatusMsg('Saved');
    } catch {
      setSettings(previous);
      setErrorMsg('Unable to save filter visibility right now.');
    } finally {
      setSaving(false);
    }
  };

  const togglePrimaryButton = (key: 'showWebButton' | 'showAppButton') => {
    persistSettings({ ...settings, [key]: !settings[key] }, settings);
  };

  const toggleCategory = (
    group: 'visibleWebCategories' | 'visibleAppCategories',
    id: string
  ) => {
    const current = settings[group];
    const nextList = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    persistSettings({ ...settings, [group]: nextList }, settings);
  };

  const setGroupAll = (
    group: 'visibleWebCategories' | 'visibleAppCategories',
    options: SubTypeOption[],
    showAll: boolean
  ) => {
    const nextList = showAll ? options.map((o) => o.id) : [];
    persistSettings({ ...settings, [group]: nextList }, settings);
  };

  const visibleButtonsCount =
    (settings.showWebButton ? 1 : 0) + (settings.showAppButton ? 1 : 0);
  const visibleCategoriesCount =
    settings.visibleWebCategories.length + settings.visibleAppCategories.length;
  const totalCategoriesCount = WEB_SUBTYPES.length + APP_SUBTYPES.length;

  return (
    <div className="rounded-2xl border border-[#0B0B0A]/10 bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-[#FAFAFA] transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#121315] text-white shrink-0">
            <SlidersHorizontal className="h-4 w-4 text-[#00D4FF]" />
          </span>
          <div>
            <h3 className="font-sans text-[16px] font-bold text-[#0B0B0A]">
              Our Work Filter Buttons & Categories
            </h3>
            <p className="text-[13px] text-[#5A5D62]">
              Choose which buttons and category pills appear on the public Our Work page ({visibleButtonsCount}/2 buttons · {visibleCategoriesCount}/{totalCategoriesCount} categories visible).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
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
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/12 text-[#0B0B0A]">
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </span>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-[#0B0B0A]/10 px-5 py-5 space-y-5 bg-[#FAFAFA]/60">
          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <p className="text-[13.5px] text-[#5A5D62]">Loading filter visibility...</p>
          ) : (
            <>
              {/* Top Primary Buttons */}
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62] mb-2.5">
                  Main Switch Buttons
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    {
                      key: 'showWebButton' as const,
                      label: 'Web Development',
                      visible: settings.showWebButton,
                      icon: Globe,
                    },
                    {
                      key: 'showAppButton' as const,
                      label: 'App Development',
                      visible: settings.showAppButton,
                      icon: Smartphone,
                    },
                  ].map((btn) => {
                    const Icon = btn.icon;
                    return (
                      <button
                        key={btn.key}
                        type="button"
                        disabled={saving}
                        onClick={() => togglePrimaryButton(btn.key)}
                        className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-[13px] font-semibold transition-all ${
                          btn.visible
                            ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white shadow-sm'
                            : 'border-[#0B0B0A]/15 bg-white text-[#5A5D62] hover:border-[#0B0B0A]/35'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${btn.visible ? 'text-[#00D4FF]' : 'text-[#7D8085]'}`}
                        />
                        <span>{btn.label}</span>
                        <span
                          className={`ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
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
                    );
                  })}
                </div>
              </div>

              {/* Web Categories */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                    Web Development Categories
                  </p>
                  <div className="flex items-center gap-2 text-[12px] font-semibold">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setGroupAll('visibleWebCategories', WEB_SUBTYPES, true)}
                      className="text-[#0B0B0A] hover:underline"
                    >
                      Show All
                    </button>
                    <span className="text-[#0B0B0A]/25">·</span>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setGroupAll('visibleWebCategories', WEB_SUBTYPES, false)}
                      className="text-[#5A5D62] hover:text-[#0B0B0A] hover:underline"
                    >
                      Hide All
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {WEB_SUBTYPES.map((sub) => {
                    const visible = settings.visibleWebCategories.includes(sub.id);
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        disabled={saving}
                        onClick={() => toggleCategory('visibleWebCategories', sub.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-all ${
                          visible
                            ? 'border-[#014EFC]/35 bg-[#014EFC]/10 text-[#014EFC] font-semibold'
                            : 'border-[#0B0B0A]/12 bg-white text-[#7D8085] line-through hover:border-[#0B0B0A]/30'
                        }`}
                      >
                        {visible ? (
                          <Eye className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>{sub.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* App Categories */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                    App Development Categories
                  </p>
                  <div className="flex items-center gap-2 text-[12px] font-semibold">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setGroupAll('visibleAppCategories', APP_SUBTYPES, true)}
                      className="text-[#0B0B0A] hover:underline"
                    >
                      Show All
                    </button>
                    <span className="text-[#0B0B0A]/25">·</span>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setGroupAll('visibleAppCategories', APP_SUBTYPES, false)}
                      className="text-[#5A5D62] hover:text-[#0B0B0A] hover:underline"
                    >
                      Hide All
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {APP_SUBTYPES.map((sub) => {
                    const visible = settings.visibleAppCategories.includes(sub.id);
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        disabled={saving}
                        onClick={() => toggleCategory('visibleAppCategories', sub.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-all ${
                          visible
                            ? 'border-[#014EFC]/35 bg-[#014EFC]/10 text-[#014EFC] font-semibold'
                            : 'border-[#0B0B0A]/12 bg-white text-[#7D8085] line-through hover:border-[#0B0B0A]/30'
                        }`}
                      >
                        {visible ? (
                          <Eye className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>{sub.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
