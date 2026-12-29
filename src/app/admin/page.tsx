'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Eye,
  EyeOff,
  ExternalLink,
  FolderKanban,
  GripVertical,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Menu,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Share2,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { projects as staticProjects, ProjectItem } from '@/data/projects';
import { BLOG_CATEGORIES, BLOG_POSTS as staticBlogs, BlogPost } from '@/data/blogs';
import type { LeadRecord, LeadStatus } from '@/app/api/leads/route';
import {
  FALLBACK_TEAM,
  fetchBlogsFromSupabase,
  fetchProjectsFromSupabase,
  fetchTeamFromSupabase,
  TeamMemberRecord,
} from '@/lib/cms';
import { WorkFiltersManager } from '@/components/admin/WorkFiltersManager';
import { SocialLinksManager } from '@/components/admin/SocialLinksManager';
import { DEFAULT_SOCIAL_LINKS, SocialLinkItem } from '@/lib/social-links';

type AdminTab = 'overview' | 'leads' | 'projects' | 'blogs' | 'team' | 'social';

const APP_SLUGS = new Set([
  'n-flowers-app',
  'seerat-cloths-app',
  'night-pub-app',
  'drink-store-app',
  'bag-store-app',
  'photo-shop-app',
]);

const STATUS_BADGE_MAP: Record<LeadStatus, string> = {
  New: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In Review': 'bg-amber-50 text-amber-700 border-amber-200',
  Contacted: 'bg-sky-50 text-sky-700 border-sky-200',
  Converted: 'bg-[#0B0B0A] text-[#00D4FF] border-[#0B0B0A]',
};

const LEAD_STATUSES: LeadStatus[] = ['New', 'In Review', 'Contacted', 'Converted'];

function AdminDashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [authChecking, setAuthChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState('nexzorasoftwares@gmail.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const isAdminTab = (value: string | null): value is AdminTab =>
    value === 'overview' ||
    value === 'leads' ||
    value === 'projects' ||
    value === 'blogs' ||
    value === 'team' ||
    value === 'social';

  const urlTabParam = searchParams.get('tab');
  const initialTab: AdminTab = isAdminTab(urlTabParam) ? urlTabParam : 'overview';

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(staticProjects);
  const [blogsList, setBlogsList] = useState<BlogPost[]>(staticBlogs);
  const [teamRoster, setTeamRoster] = useState<TeamMemberRecord[]>(FALLBACK_TEAM);
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>(DEFAULT_SOCIAL_LINKS);
  const [loadingLeads, setLoadingLeads] = useState(true);
  const [leadStatusFilter, setLeadStatusFilter] = useState<'All' | LeadStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [projectFilter, setProjectFilter] = useState<'all' | 'web' | 'app'>('all');
  const [blogFilter, setBlogFilter] = useState<string>('All');
  const [teamFilter, setTeamFilter] = useState<'all' | 'Co-Founder' | 'Team'>('all');
  const [draggedTeamId, setDraggedTeamId] = useState<string | null>(null);
  const [dragOverTeamId, setDragOverTeamId] = useState<string | null>(null);
  const [savingTeamOrder, setSavingTeamOrder] = useState(false);

  const selectTab = (nextTab: AdminTab) => {
    setActiveTab(nextTab);
    try {
      sessionStorage.setItem('md_admin_active_tab', nextTab);
    } catch {
      // Ignore storage failures
    }
    const targetUrl = nextTab === 'overview' ? '/admin' : `/admin?tab=${nextTab}`;
    router.push(targetUrl, { scroll: false });
  };

  useEffect(() => {
    if (isAdminTab(urlTabParam)) {
      setActiveTab(urlTabParam);
      try {
        sessionStorage.setItem('md_admin_active_tab', urlTabParam);
      } catch {
        // Ignore storage errors
      }
      return;
    }

    setActiveTab('overview');
    try {
      sessionStorage.setItem('md_admin_active_tab', 'overview');
    } catch {
      // Ignore storage errors
    }
  }, [urlTabParam]);

  const fetchLeads = async () => {
    setLoadingLeads(true);
    try {
      const res = await fetch('/api/leads', { cache: 'no-store' });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data?.leads)) {
        setLeads(data.leads);
      }
    } catch {
      // Keep current list on transient error
    } finally {
      setLoadingLeads(false);
    }
  };

  const fetchCmsData = async () => {
    try {
      const [projData, blogData, teamData, socialRes] = await Promise.all([
        fetchProjectsFromSupabase(),
        fetchBlogsFromSupabase(),
        fetchTeamFromSupabase(),
        fetch('/api/social-links', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)),
      ]);
      if (projData.length > 0) setProjectsList(projData);
      if (blogData.length > 0) setBlogsList(blogData);
      if (teamData.length > 0) setTeamRoster(teamData);
      if (Array.isArray(socialRes?.links)) setSocialLinks(socialRes.links);
    } catch {
      // Retain local fallback data on transient errors
    }
  };

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.authenticated) {
          setIsAuthenticated(true);
          fetchLeads();
          fetchCmsData();
        } else {
          setIsAuthenticated(false);
        }
      })
      .catch(() => {
        if (active) setIsAuthenticated(false);
      })
      .finally(() => {
        if (active) setAuthChecking(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.authenticated) {
        setLoginError(data?.error || 'Invalid email or password.');
        return;
      }
      setIsAuthenticated(true);
      setLoginPassword('');
      fetchLeads();
      fetchCmsData();
    } catch {
      setLoginError('Unable to sign in right now. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
    } finally {
      setIsAuthenticated(false);
      setLeads([]);
      setMobileNavOpen(false);
    }
  };

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    try {
      const res = await fetch('/api/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data?.leads)) setLeads(data.leads);
    } catch {
      fetchLeads();
    }
  };

  const handleDeleteLead = async (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
    try {
      const res = await fetch(`/api/leads?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
      }
    } catch {
      fetchLeads();
    }
  };

  const handleDeleteProject = async (slug: string, name: string) => {
    if (!window.confirm(`Delete project "${name}"?`)) return;
    setProjectsList((prev) => prev.filter((p) => p.slug !== slug));
    try {
      const res = await fetch(`/api/projects?slug=${encodeURIComponent(slug)}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data?.projects)) {
        setProjectsList(data.projects);
      }
    } catch {
      fetchCmsData();
    }
  };

  const handleDeleteBlog = async (id: string, title: string) => {
    if (!window.confirm(`Delete blog "${title}"?`)) return;
    setBlogsList((prev) => prev.filter((b) => b.id !== id));
    try {
      const res = await fetch(`/api/blogs?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data?.blogs)) {
        setBlogsList(data.blogs);
      }
    } catch {
      fetchCmsData();
    }
  };

  const persistTeamOrder = async (nextFullList: TeamMemberRecord[]) => {
    const normalized = nextFullList.map((member, index) => ({
      ...member,
      sortOrder: index + 1,
    }));
    setTeamRoster(normalized);
    setSavingTeamOrder(true);
    try {
      const res = await fetch('/api/team', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderedIds: normalized.map((member) => member.id),
        }),
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data?.team)) {
        setTeamRoster(data.team);
      }
    } catch {
      fetchCmsData();
    } finally {
      setSavingTeamOrder(false);
    }
  };

  const handleMoveTeamMember = (memberId: string, targetFilteredIndex: number) => {
    if (searchQuery.trim()) return;
    const currentFiltered = teamRoster.filter((member) =>
      teamFilter === 'all' ? true : member.groupName === teamFilter
    );
    const fromIndex = currentFiltered.findIndex((m) => m.id === memberId);
    if (
      fromIndex === -1 ||
      targetFilteredIndex < 0 ||
      targetFilteredIndex >= currentFiltered.length ||
      fromIndex === targetFilteredIndex
    ) {
      return;
    }

    const reorderedFiltered = [...currentFiltered];
    const [moved] = reorderedFiltered.splice(fromIndex, 1);
    reorderedFiltered.splice(targetFilteredIndex, 0, moved);

    if (teamFilter === 'all') {
      persistTeamOrder(reorderedFiltered);
      return;
    }

    const filteredSlots: number[] = [];
    teamRoster.forEach((member, idx) => {
      if (member.groupName === teamFilter) {
        filteredSlots.push(idx);
      }
    });

    const nextFullList = [...teamRoster];
    filteredSlots.forEach((slotIndex, i) => {
      if (reorderedFiltered[i]) {
        nextFullList[slotIndex] = reorderedFiltered[i];
      }
    });
    persistTeamOrder(nextFullList);
  };

  const handleDeleteTeamMember = async (id: string, name: string) => {
    if (!window.confirm(`Delete team member "${name}"?`)) return;
    setTeamRoster((prev) => prev.filter((m) => m.id !== id));
    try {
      const res = await fetch(`/api/team?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (Array.isArray(data?.team)) {
        setTeamRoster(data.team);
      }
    } catch {
      fetchCmsData();
    }
  };

  const q = searchQuery.trim().toLowerCase();

  const isAppProjectItem = (proj: ProjectItem) =>
    APP_SLUGS.has(proj.slug) ||
    proj.code === 'APP' ||
    proj.sector === 'Marine' ||
    proj.slug.endsWith('-app');

  const filteredLeads = leads.filter((lead) => {
    if (leadStatusFilter !== 'All' && lead.status !== leadStatusFilter) return false;
    if (!q) return true;
    return `${lead.name} ${lead.email} ${lead.phone} ${lead.referenceId} ${lead.notes ?? ''}`
      .toLowerCase()
      .includes(q);
  });

  const filteredProjects = projectsList.filter((proj) => {
    const isApp = isAppProjectItem(proj);
    if (projectFilter === 'app' && !isApp) return false;
    if (projectFilter === 'web' && isApp) return false;
    if (!q) return true;
    return `${proj.name} ${proj.taglineEn} ${proj.location} ${proj.materials.join(' ')}`
      .toLowerCase()
      .includes(q);
  });

  const filteredBlogs = blogsList.filter((post) => {
    if (blogFilter !== 'All' && post.category !== blogFilter) return false;
    if (!q) return true;
    return `${post.titleEn} ${post.author} ${post.category} ${post.tags.join(' ')}`
      .toLowerCase()
      .includes(q);
  });

  const filteredTeam = teamRoster.filter((member) => {
    if (teamFilter !== 'all' && member.groupName !== teamFilter) return false;
    if (!q) return true;
    return `${member.name} ${member.roleEn} ${member.groupName}`.toLowerCase().includes(q);
  });

  const leadershipCount = teamRoster.filter((m) => m.groupName === 'Co-Founder').length;
  const engineeringCount = teamRoster.length - leadershipCount;

  const newLeadsCount = leads.filter((l) => l.status === 'New').length;
  const appProjectsCount = projectsList.filter(isAppProjectItem).length;
  const webProjectsCount = projectsList.length - appProjectsCount;

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'leads', label: 'Inquiries & Leads', icon: Inbox, badge: newLeadsCount },
    { id: 'projects', label: 'Projects Portfolio', icon: FolderKanban, badge: projectsList.length },
    { id: 'blogs', label: 'Blogs & Articles', icon: BookOpen, badge: blogsList.length },
    { id: 'team', label: 'Team Roster', icon: Users, badge: teamRoster.length },
    {
      id: 'social',
      label: 'Social Links',
      icon: Share2,
      badge: socialLinks.filter((l) => l.visible).length,
    },
  ];

  const tabHeadingMap: Record<AdminTab, { title: string; subtitle: string }> = {
    overview: {
      title: 'Studio Overview',
      subtitle: 'Live operations, incoming contact leads, portfolio assets, and editorial catalog.',
    },
    leads: {
      title: 'Inquiries & Leads',
      subtitle: 'Manage incoming submissions from /contact and track follow-up stages.',
    },
    projects: {
      title: 'Projects Portfolio',
      subtitle: 'Inspect live Web, SaaS, and Mobile App case studies published on /projects.',
    },
    blogs: {
      title: 'Blogs & Journal',
      subtitle: 'Review all published articles, authors, and categories across /blogs.',
    },
    team: {
      title: 'Leadership & Team',
      subtitle: 'Co-founders and core software engineering squad shown on /about.',
    },
    social: {
      title: 'Footer Social Links',
      subtitle: 'Edit URLs, labels, icons, order, and visibility for the website footer social links.',
    },
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#121315] text-white flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-[15px] font-medium text-white/80">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] animate-pulse" />
          <span>Verifying Admin Studio session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#121315] text-white flex flex-col items-center justify-center px-5 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[440px] rounded-3xl border border-white/12 bg-[#18191C] p-7 sm:p-9 shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
        >
          <div className="flex items-center">
            <img
              src="/images/nexzora-logo.png"
              alt="Nexzora"
              className="h-10 w-auto object-contain"
            />
          </div>

          <h1 className="mt-7 font-sans text-[28px] sm:text-[30px] font-bold tracking-[-0.02em] text-white">
            Sign in to Admin Studio
          </h1>

          <form onSubmit={handleLoginSubmit} className="mt-7 space-y-5">
            {loginError && (
              <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-[14px] text-red-200">
                {loginError}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-[12px] font-bold uppercase tracking-[0.16em] text-white/70 mb-2"
              >
                Admin Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/45" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@company.com"
                  className="h-12 w-full rounded-xl border border-white/15 bg-white/[0.04] pl-11 pr-4 text-[15px] text-white placeholder:text-white/35 focus:border-[#00D4FF] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[12px] font-bold uppercase tracking-[0.16em] text-white/70 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/45" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="h-12 w-full rounded-xl border border-white/15 bg-white/[0.04] pl-11 pr-11 text-[15px] text-white placeholder:text-white/35 focus:border-[#00D4FF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] text-[14.5px] font-bold uppercase tracking-[0.12em] text-white hover:opacity-95 transition-opacity disabled:opacity-65"
            >
              <span>{loggingIn ? 'Signing In...' : 'Access Admin Studio'}</span>
            </button>
          </form>

          <div className="mt-7 border-t border-white/10 pt-5 flex items-center text-[13.5px]">
            <Link href="/" className="text-white/70 hover:text-white transition-colors">
              Return to Live Website
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0B0A] flex flex-col lg:flex-row">
      {/* Desktop Dark Sidebar */}
      <aside className="hidden lg:flex lg:w-[290px] lg:shrink-0 lg:flex-col lg:justify-between bg-[#121315] text-white border-r border-white/10 p-5 xl:p-6 sticky top-0 h-screen">
        <div>
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/images/nexzora-logo.png"
              alt="Nexzora"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#00D4FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
            <span>Admin Studio</span>
          </div>

          <nav className="mt-8 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-3 text-[14.5px] font-medium whitespace-nowrap transition-all ${
                    active
                      ? 'bg-white text-[#0B0B0A] shadow-sm font-semibold'
                      : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 whitespace-nowrap">
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && (
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ${
                        active
                          ? 'bg-[#0B0B0A] text-[#00D4FF]'
                          : 'bg-white/10 text-white/85'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2.5 border-t border-white/10 pt-5">
          <Link
            href="/"
            className="flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white hover:text-[#0B0B0A] transition-colors"
          >
            <span>View Live Website</span>
            <ExternalLink className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-between rounded-xl border border-red-400/25 bg-red-500/10 px-4 py-2.5 text-[13.5px] font-semibold text-red-200 hover:bg-red-500 hover:text-white transition-colors"
          >
            <span>Sign Out</span>
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#121315] text-white border-b border-white/10 px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/images/nexzora-logo.png"
            alt="Nexzora"
            className="h-8 w-auto object-contain"
          />
          <span className="rounded-full bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-white">
            Admin
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white"
          >
            Site
          </Link>
          <button
            type="button"
            onClick={() => setMobileNavOpen((p) => !p)}
            aria-label="Toggle admin menu"
            className="rounded-lg border border-white/15 p-2 text-white"
          >
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-[#121315] text-white border-b border-white/10 px-4 py-3 space-y-1.5 overflow-hidden"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    selectTab(item.id);
                    setMobileNavOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-[14.5px] font-medium ${
                    active ? 'bg-white text-[#0B0B0A]' : 'text-white/80'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && (
                    <span className="text-[12px] font-bold">{item.badge}</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-2 flex w-full items-center justify-between rounded-lg border border-red-400/25 bg-red-500/10 px-3.5 py-2.5 text-[14.5px] font-semibold text-red-200"
            >
              <span>Sign Out</span>
              <LogOut className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Workspace */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-[1280px] space-y-7">
          {/* Top Action Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#0B0B0A]/10 pb-6">
            <div>
              <h1 className="font-sans font-bold text-[28px] sm:text-[36px] tracking-[-0.02em] text-[#0B0B0A]">
                {tabHeadingMap[activeTab].title}
              </h1>
              <p className="mt-1.5 text-[15.5px] sm:text-[17px] text-[#5A5D62]">
                {tabHeadingMap[activeTab].subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
              <div className="relative w-full sm:w-[250px]">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0B0B0A]/45" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search workspace..."
                  className="h-11 w-full rounded-xl border border-[#0B0B0A]/12 bg-white pl-10 pr-8 text-[14.5px] text-[#0B0B0A] placeholder:text-[#0B0B0A]/40 focus:border-[#0B0B0A] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#0B0B0A]/45 hover:text-[#0B0B0A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  fetchLeads();
                  fetchCmsData();
                }}
                title="Refresh workspace data"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#0B0B0A]/12 bg-white px-4 text-[14px] font-semibold text-[#0B0B0A] hover:border-[#0B0B0A]/30 transition-colors"
              >
                <RefreshCw className={`h-4 w-4 ${loadingLeads ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>

            </div>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  {
                    label: 'Total Inquiries',
                    value: String(leads.length),
                    hint: `${newLeadsCount} awaiting reply`,
                    icon: Inbox,
                    onClick: () => selectTab('leads'),
                  },
                  {
                    label: 'Published Projects',
                    value: String(projectsList.length),
                    hint: `${webProjectsCount} Web · ${appProjectsCount} Mobile Apps`,
                    icon: Briefcase,
                    onClick: () => selectTab('projects'),
                  },
                  {
                    label: 'Blog Articles',
                    value: String(blogsList.length),
                    hint: `${BLOG_CATEGORIES.length - 1} engineering categories`,
                    icon: BookOpen,
                    onClick: () => selectTab('blogs'),
                  },
                  {
                    label: 'Core Team',
                    value: String(teamRoster.length),
                    hint: '2 Co-Founders · 6 Senior Devs',
                    icon: Users,
                    onClick: () => selectTab('team'),
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <button
                      key={kpi.label}
                      type="button"
                      onClick={kpi.onClick}
                      className="text-left rounded-2xl border border-[#0B0B0A]/10 bg-white p-5 sm:p-6 hover:border-[#0B0B0A]/30 hover:shadow-[0_12px_28px_rgba(11,11,10,0.05)] transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                          {kpi.label}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F6F8] text-[#0B0B0A]">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                      </div>
                      <p className="mt-3 font-sans text-[36px] sm:text-[40px] font-bold leading-none tracking-tight text-[#0B0B0A]">
                        {kpi.value}
                      </p>
                      <p className="mt-2.5 text-[14.5px] text-[#5A5D62]">{kpi.hint}</p>
                    </button>
                  );
                })}
              </div>

              {/* Overview Split: Recent Leads + Quick Navigation */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-8 rounded-2xl border border-[#0B0B0A]/10 bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-sans text-[20px] font-bold text-[#0B0B0A]">
                      Recent Contact Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => selectTab('leads')}
                      className="text-[14px] font-semibold text-[#0B0B0A] hover:underline"
                    >
                      View All
                    </button>
                  </div>

                  <div className="divide-y divide-[#0B0B0A]/8">
                    {leads.slice(0, 5).map((lead) => (
                      <div
                        key={lead.id}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <p className="font-semibold text-[16.5px] text-[#0B0B0A] truncate">
                              {lead.name}
                            </p>
                            <span className="font-sans tabular-nums text-[12px] text-[#5A5D62]">
                              {lead.referenceId}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[14px] text-[#5A5D62] truncate">
                            {lead.email} · {lead.phone}
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <select
                            aria-label={`Update status for ${lead.name}`}
                            value={lead.status}
                            onChange={(e) =>
                              handleStatusChange(lead.id, e.target.value as LeadStatus)
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold focus:outline-none cursor-pointer ${
                              STATUS_BADGE_MAP[lead.status]
                            }`}
                          >
                            {LEAD_STATUSES.map((st) => (
                              <option key={st} value={st} className="bg-white text-[#0B0B0A]">
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="xl:col-span-4 space-y-4">
                  <div className="rounded-2xl border border-[#0B0B0A]/10 bg-white p-5 sm:p-6">
                    <h2 className="font-sans text-[20px] font-bold text-[#0B0B0A] mb-4">
                      Portfolio Breakdown
                    </h2>
                    <div className="space-y-4 text-[15px]">
                      <div>
                        <div className="flex justify-between mb-1.5">
                          <span className="font-medium text-[#3B3E42]">Web Projects</span>
                          <span className="font-bold text-[#0B0B0A]">{webProjectsCount}</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#ECEEF2] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#0B0B0A]"
                            style={{
                              width: `${
                                projectsList.length > 0
                                  ? Math.round((webProjectsCount / projectsList.length) * 100)
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-1.5">
                          <span className="font-medium text-[#3B3E42]">Mobile App Case Studies</span>
                          <span className="font-bold text-[#0B0B0A]">{appProjectsCount}</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#ECEEF2] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] via-[#014EFC] to-[#C602FC]"
                            style={{
                              width: `${
                                projectsList.length > 0
                                  ? Math.round((appProjectsCount / projectsList.length) * 100)
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#0B0B0A]/10 bg-[#121315] text-white p-5 sm:p-6">
                    <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#00D4FF]">
                      Live Public Pages
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2.5 text-[14px]">
                      {[
                        { label: 'Home Page', href: '/' },
                        { label: 'Our Work', href: '/projects' },
                        { label: 'Our Blogs', href: '/blogs' },
                        { label: 'About Us', href: '/about' },
                        { label: 'Contact', href: '/contact' },
                        { label: 'Services', href: '/services' },
                      ].map((lnk) => (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-center font-medium hover:bg-white hover:text-[#0B0B0A] transition-colors"
                        >
                          <span>{lnk.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INQUIRIES & LEADS */}
          {activeTab === 'leads' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {(['All', ...LEAD_STATUSES] as const).map((status) => {
                  const active = leadStatusFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setLeadStatusFilter(status)}
                      className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                        active
                          ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                          : 'border-[#0B0B0A]/12 bg-white text-[#3B3E42] hover:border-[#0B0B0A]/35'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#0B0B0A]/10 bg-white">
                {filteredLeads.length === 0 ? (
                  <div className="py-16 text-center px-6">
                    <p className="text-[16.5px] font-medium text-[#0B0B0A]">No matching inquiries found.</p>
                    <p className="mt-1 text-[14.5px] text-[#5A5D62]">
                      New submissions from /contact appear here automatically.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Mobile Card Stack */}
                    <div className="md:hidden divide-y divide-[#0B0B0A]/10">
                      {filteredLeads.map((lead) => (
                        <div key={lead.id} className="p-4 space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="font-semibold text-[16.5px] text-[#0B0B0A] truncate">
                                {lead.name}
                              </p>
                              <span className="inline-block font-sans tabular-nums text-[12px] font-semibold text-[#5A5D62]">
                                {lead.referenceId} · {lead.source}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead.id)}
                              title="Delete inquiry"
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#0B0B0A]/10 text-[#5A5D62] hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {lead.notes && (
                            <p className="text-[13.5px] text-[#5A5D62] leading-relaxed">
                              {lead.notes}
                            </p>
                          )}

                          <div className="space-y-1.5 text-[14px]">
                            <a
                              href={`mailto:${lead.email}`}
                              className="flex items-center gap-1.5 text-[#0B0B0A] break-all hover:underline"
                            >
                              <Mail className="h-4 w-4 shrink-0 text-[#5A5D62]" />
                              <span>{lead.email}</span>
                            </a>
                            <a
                              href={`tel:${lead.phone}`}
                              className="flex items-center gap-1.5 text-[#3B3E42] hover:text-[#0B0B0A]"
                            >
                              <Phone className="h-4 w-4 shrink-0 text-[#5A5D62]" />
                              <span>{lead.phone}</span>
                            </a>
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-1">
                            <span className="text-[12px] text-[#7D8085]">
                              {new Date(lead.createdAt).toLocaleDateString('en-GB', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                            <select
                              aria-label={`Status for ${lead.name}`}
                              value={lead.status}
                              onChange={(e) =>
                                handleStatusChange(lead.id, e.target.value as LeadStatus)
                              }
                              className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold focus:outline-none cursor-pointer ${
                                STATUS_BADGE_MAP[lead.status]
                              }`}
                            >
                              {LEAD_STATUSES.map((st) => (
                                <option key={st} value={st} className="bg-white text-[#0B0B0A]">
                                  {st}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Desktop Table */}
                    <div className="hidden md:block overflow-x-auto">
                      <table className="w-full min-w-[680px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#0B0B0A]/10 bg-[#FAFAFA] text-[12px] font-bold uppercase tracking-[0.12em] text-[#5A5D62]">
                          <th className="py-4 px-5">Client</th>
                          <th className="py-4 px-4">Contact</th>
                          <th className="py-4 px-4">Source & Ref</th>
                          <th className="py-4 px-4">Status</th>
                          <th className="py-4 px-5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#0B0B0A]/8 text-[14.5px]">
                        {filteredLeads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-[#FAFAFA]/70 transition-colors">
                            <td className="py-4 px-5 align-top">
                              <p className="font-semibold text-[15.5px] text-[#0B0B0A]">{lead.name}</p>
                              {lead.notes && (
                                <p className="mt-1 max-w-[280px] text-[13.5px] text-[#5A5D62]">
                                  {lead.notes}
                                </p>
                              )}
                            </td>
                            <td className="py-4 px-4 align-top space-y-1.5">
                              <a
                                href={`mailto:${lead.email}`}
                                className="flex items-center gap-1.5 text-[#0B0B0A] hover:underline"
                              >
                                <Mail className="h-4 w-4 text-[#5A5D62]" />
                                <span>{lead.email}</span>
                              </a>
                              <a
                                href={`tel:${lead.phone}`}
                                className="flex items-center gap-1.5 text-[#3B3E42] hover:text-[#0B0B0A]"
                              >
                                <Phone className="h-4 w-4 text-[#5A5D62]" />
                                <span>{lead.phone}</span>
                              </a>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <span className="inline-block font-sans tabular-nums text-[12.5px] font-semibold text-[#0B0B0A]">
                                {lead.referenceId}
                              </span>
                              <p className="text-[13px] text-[#5A5D62] mt-0.5">{lead.source}</p>
                              <p className="text-[12px] text-[#7D8085] mt-0.5">
                                {new Date(lead.createdAt).toLocaleDateString('en-GB', {
                                  day: '2-digit',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </p>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <select
                                aria-label={`Status for ${lead.name}`}
                                value={lead.status}
                                onChange={(e) =>
                                  handleStatusChange(lead.id, e.target.value as LeadStatus)
                                }
                                className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold focus:outline-none cursor-pointer ${
                                  STATUS_BADGE_MAP[lead.status]
                                }`}
                              >
                                {LEAD_STATUSES.map((st) => (
                                  <option key={st} value={st} className="bg-white text-[#0B0B0A]">
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-4 px-5 align-top text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteLead(lead.id)}
                                title="Delete inquiry"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/10 text-[#5A5D62] hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: PROJECTS PORTFOLIO */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'all', label: `All Projects (${projectsList.length})` },
                    { id: 'web', label: `Web (${webProjectsCount})` },
                    { id: 'app', label: `Mobile Apps (${appProjectsCount})` },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setProjectFilter(pill.id as 'all' | 'web' | 'app')}
                      className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                        projectFilter === pill.id
                          ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                          : 'border-[#0B0B0A]/12 bg-white text-[#3B3E42] hover:border-[#0B0B0A]/35'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>

                <Link
                  href="/admin/projects/new"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0B0B0A] px-5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#1E1C18] transition-colors"
                >
                  <Plus className="h-4 w-4 text-[#00D4FF]" />
                  <span>Add Project</span>
                </Link>
              </div>

              <WorkFiltersManager onUnauthorized={() => setIsAuthenticated(false)} />

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProjects.map((project) => (
                  <div
                    key={project.slug}
                    className="flex flex-col justify-between rounded-2xl border border-[#0B0B0A]/10 bg-white p-5 hover:border-[#0B0B0A]/25 transition-all"
                  >
                    <div>
                      <div className="overflow-hidden rounded-xl aspect-[16/10] bg-[#F3F4F6] mb-3.5 border border-[#0B0B0A]/5">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5A5D62]">
                        <span>{isAppProjectItem(project) ? 'Mobile App' : 'Web'}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="mt-2 text-[18px] font-bold text-[#0B0B0A]">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] text-[#5A5D62] line-clamp-2">
                        {project.taglineEn}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#0B0B0A]/10 flex items-center justify-between gap-2">
                      <span className="text-[13px] text-[#5A5D62] truncate">{project.location}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(project.slug, project.name)}
                          title={`Delete ${project.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#5A5D62] hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          href={`/admin/projects/${encodeURIComponent(project.slug)}/edit`}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 text-[13px] font-semibold text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white transition-colors"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Link>
                        {project.projectUrl ? (
                          <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center rounded-lg bg-[#0B0B0A] px-3 text-[13px] font-semibold text-white hover:bg-[#1E1C18] transition-colors"
                          >
                            <span>Open</span>
                          </a>
                        ) : (
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex h-8 items-center rounded-lg bg-[#0B0B0A] px-3 text-[13px] font-semibold text-white hover:bg-[#1E1C18] transition-colors"
                          >
                            <span>Open</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: BLOGS & ARTICLES */}
          {activeTab === 'blogs' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {BLOG_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setBlogFilter(cat)}
                      className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                        blogFilter === cat
                          ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                          : 'border-[#0B0B0A]/12 bg-white text-[#3B3E42] hover:border-[#0B0B0A]/35'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <Link
                  href="/admin/blogs/new"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0B0B0A] px-5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#1E1C18] transition-colors"
                >
                  <Plus className="h-4 w-4 text-[#00D4FF]" />
                  <span>Add Blog</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredBlogs.map((post) => (
                  <div
                    key={post.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#0B0B0A]/10 bg-white p-5 hover:border-[#0B0B0A]/25 transition-all"
                  >
                    <div>
                      <div className="overflow-hidden rounded-xl aspect-[16/10] bg-[#ECEEF2] mb-3.5">
                        <img
                          src={post.image}
                          alt={post.titleEn}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5A5D62]">
                        <span>{post.category}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="mt-2 text-[18px] font-bold leading-snug text-[#0B0B0A]">
                        {post.titleEn}
                      </h3>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#0B0B0A]/10 flex items-center justify-between gap-2 text-[13.5px]">
                      <span className="font-medium text-[#3B3E42] truncate">{post.author}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDeleteBlog(post.id, post.titleEn)}
                          title={`Delete ${post.titleEn}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#5A5D62] hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          href={`/admin/blogs/${encodeURIComponent(post.id)}/edit`}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-2.5 text-[13px] font-semibold text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white transition-colors"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Link>
                        <Link
                          href={`/blogs/${post.id}`}
                          className="inline-flex h-8 items-center rounded-lg bg-[#0B0B0A] px-3 text-[13px] font-semibold text-white hover:bg-[#1E1C18] transition-colors"
                        >
                          <span>Read Page</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: TEAM ROSTER */}
          {activeTab === 'team' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'all', label: `All Members (${teamRoster.length})` },
                    { id: 'Co-Founder', label: `Leadership (${leadershipCount})` },
                    { id: 'Team', label: `Engineering (${engineeringCount})` },
                  ].map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() =>
                        setTeamFilter(pill.id as 'all' | 'Co-Founder' | 'Team')
                      }
                      className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                        teamFilter === pill.id
                          ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                          : 'border-[#0B0B0A]/12 bg-white text-[#3B3E42] hover:border-[#0B0B0A]/35'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[12.5px] font-medium text-[#6B7076]">
                    {q
                      ? 'Clear search to arrange card order'
                      : savingTeamOrder
                      ? 'Saving arrangement...'
                      : 'Drag cards, use arrows, or select # slot to arrange order'}
                  </span>
                  <Link
                    href="/admin/team/new"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0B0B0A] px-5 text-[13.5px] font-semibold text-white shadow-sm hover:bg-[#1E1C18] transition-colors"
                  >
                    <Plus className="h-4 w-4 text-[#00D4FF]" />
                    <span>Add Member</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredTeam.map((member, index) => {
                  const canReorder = !q;
                  const isDragged = draggedTeamId === member.id;
                  const isDropTarget =
                    dragOverTeamId === member.id &&
                    draggedTeamId !== null &&
                    draggedTeamId !== member.id;

                  return (
                    <div
                      key={member.id || member.name}
                      draggable={canReorder}
                      onDragStart={(e) => {
                        if (!canReorder) return;
                        setDraggedTeamId(member.id);
                        e.dataTransfer.effectAllowed = 'move';
                        e.dataTransfer.setData('text/plain', member.id);
                      }}
                      onDragOver={(e) => {
                        if (!canReorder || !draggedTeamId) return;
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        if (dragOverTeamId !== member.id) {
                          setDragOverTeamId(member.id);
                        }
                      }}
                      onDragLeave={() => {
                        if (dragOverTeamId === member.id) {
                          setDragOverTeamId(null);
                        }
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        const sourceId =
                          draggedTeamId || e.dataTransfer.getData('text/plain');
                        setDraggedTeamId(null);
                        setDragOverTeamId(null);
                        if (canReorder && sourceId && sourceId !== member.id) {
                          handleMoveTeamMember(sourceId, index);
                        }
                      }}
                      onDragEnd={() => {
                        setDraggedTeamId(null);
                        setDragOverTeamId(null);
                      }}
                      className={`flex flex-col justify-between rounded-2xl border bg-white p-4 transition-all ${
                        canReorder ? 'cursor-grab active:cursor-grabbing' : ''
                      } ${
                        isDropTarget
                          ? 'border-[#014EFC] ring-2 ring-[#014EFC] scale-[1.01]'
                          : 'border-[#0B0B0A]/10 hover:border-[#0B0B0A]/25'
                      } ${isDragged ? 'opacity-50' : ''}`}
                    >
                      <div>
                        <div className="overflow-hidden rounded-xl aspect-[1/1.05] bg-[#F3F4F6] mb-3.5">
                          <img
                            src={member.image}
                            alt={member.name}
                            draggable={false}
                            className="h-full w-full object-cover object-top grayscale contrast-[1.06]"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block rounded-full bg-[#F5F6F8] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5A5D62]">
                            {member.groupName === 'Co-Founder' ? 'Leadership' : 'Engineering'}
                          </span>
                          {canReorder && (
                            <div className="inline-flex items-center gap-1">
                              <GripVertical className="h-3.5 w-3.5 text-[#8A8E94]" />
                              <select
                                aria-label={`Position for ${member.name}`}
                                value={index + 1}
                                onChange={(e) =>
                                  handleMoveTeamMember(
                                    member.id,
                                    Number(e.target.value) - 1
                                  )
                                }
                                className="h-7 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-1.5 text-[12px] font-bold text-[#0B0B0A] outline-none hover:border-[#0B0B0A] cursor-pointer"
                              >
                                {filteredTeam.map((_, slotIdx) => (
                                  <option key={slotIdx + 1} value={slotIdx + 1}>
                                    #{slotIdx + 1}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                        </div>
                        <h3 className="mt-2 text-[17.5px] font-bold text-[#0B0B0A]">
                          {member.name}
                        </h3>
                        <p className="text-[14.5px] text-[#5A5D62]">{member.roleEn}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#0B0B0A]/10 flex flex-wrap items-center justify-between gap-1.5">
                        {canReorder ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => handleMoveTeamMember(member.id, index - 1)}
                              title="Move earlier"
                              aria-label={`Move ${member.name} earlier`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white disabled:opacity-35 disabled:pointer-events-none transition-colors"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={index === filteredTeam.length - 1}
                              onClick={() => handleMoveTeamMember(member.id, index + 1)}
                              title="Move later"
                              aria-label={`Move ${member.name} later`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white disabled:opacity-35 disabled:pointer-events-none transition-colors"
                            >
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span />
                        )}

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDeleteTeamMember(member.id, member.name)}
                            title={`Delete ${member.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#5A5D62] hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                          <Link
                            href={`/admin/team/${encodeURIComponent(member.id)}/edit`}
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3 text-[13px] font-semibold text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white transition-colors"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 6: SOCIAL LINKS */}
          {activeTab === 'social' && (
            <SocialLinksManager
              onUnauthorized={() => setIsAuthenticated(false)}
              onLinksChange={setSocialLinks}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#121315] text-white flex items-center justify-center p-6">
          <div className="flex items-center gap-3 text-[15px] font-medium text-white/80">
            <span className="h-2.5 w-2.5 rounded-full bg-[#00D4FF] animate-pulse" />
            <span>Loading Admin Studio...</span>
          </div>
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
