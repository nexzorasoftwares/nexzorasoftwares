'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { AlertTriangle, ChevronLeft, ChevronRight, Globe, Search, Smartphone, X } from 'lucide-react';
import { projects, ProjectItem } from '@/data/projects';
import { fetchProjectsFromSupabase } from '@/lib/cms';
import { Language } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';
import { CtaSection } from '@/components/CtaSection';

type CategoryFilter = 'web' | 'app';

interface SubTypeOption {
  id: string;
  labelEn: string;
  labelIt: string;
  keywords: string[];
}

const APP_SHOWCASE_SLUGS = new Set([
  'n-flowers-app',
  'seerat-cloths-app',
  'night-pub-app',
  'drink-store-app',
  'bag-store-app',
  'photo-shop-app',
]);

const APP_SUBTYPES: SubTypeOption[] = [
  { id: 'ios', labelEn: 'iOS Apps', labelIt: 'App iOS', keywords: ['ios', 'react native', 'flutter'] },
  { id: 'react-native', labelEn: 'React Native', labelIt: 'React Native', keywords: ['react native'] },
  { id: 'flutter', labelEn: 'Flutter', labelIt: 'Flutter', keywords: ['flutter'] },
  { id: 'commerce', labelEn: 'Mobile Commerce', labelIt: 'Mobile Commerce', keywords: ['commerce', 'shopping', 'floral', 'fashion', 'drink', 'bag', 'photo', 'print'] },
  { id: 'subscriptions', labelEn: 'Subscriptions & Loyalty', labelIt: 'Abbonamenti & Loyalty', keywords: ['subscription', 'loyalty', 'coupon'] },
  { id: 'booking', labelEn: 'Booking & Events', labelIt: 'Prenotazioni & Eventi', keywords: ['booking', 'events', 'vip', 'dj'] },
  { id: 'payments', labelEn: 'Apple & Google Pay', labelIt: 'Apple & Google Pay', keywords: ['apple & google pay', 'stripe'] },
  { id: 'push', labelEn: 'Push & Real-Time', labelIt: 'Push & Real-Time', keywords: ['push', 'real-time', 'websockets'] },
];

const WEB_SHOWCASE_SLUGS = new Set([
  'woodfast-furniture',
  'cake-center',
  'house-electric',
  'dj-music',
  'red-pub-project',
  '5star-hotel',
  'car-repairing',
  'disneyland-park-project',
  'nikaah-matrimony',
  'fastservice-home',
  'bharatcem-manufacturing',
  'homevista-realty',
  'urban-thread',
  'farmly-farms',
  'itvtec-education',
  'jannatul-firdaush-store',
  'notebook-store',
  'icecream-store',
  'soda-store',
  'ammi-ki-dukan',
  'sidra-store',
]);

const WEB_SUBTYPES: SubTypeOption[] = [
  {
    id: 'ecommerce',
    labelEn: 'E-Commerce',
    labelIt: 'E-Commerce',
    keywords: ['woodfast', 'cake', 'urban thread', 'farmly', 'jannatul', 'notebook', 'icecream', 'soda', 'ammi', 'sidra'],
  },
  { id: 'home-auto', labelEn: 'Home & Auto', labelIt: 'Casa & Auto', keywords: ['electric', 'repairing', 'fastservice'] },
  { id: 'hospitality', labelEn: 'Hospitality & Travel', labelIt: 'Hospitality & Viaggi', keywords: ['red pub', '5star', 'disneyland'] },
  { id: 'real-estate', labelEn: 'Real Estate', labelIt: 'Immobiliare', keywords: ['homevista', 'real estate'] },
  { id: 'education', labelEn: 'Education', labelIt: 'Formazione', keywords: ['itvtec', 'education'] },
  { id: 'events', labelEn: 'Events & Media', labelIt: 'Eventi & Media', keywords: ['dj music'] },
  { id: 'industrial', labelEn: 'Industrial B2B', labelIt: 'Industria B2B', keywords: ['bharatcem', 'manufacturing'] },
  { id: 'portals', labelEn: 'Portals & Matchmaking', labelIt: 'Portali & Community', keywords: ['nikaah', 'matrimony'] },
];

const STATIC_KNOWN_SLUGS = new Set(projects.map((p) => p.slug));

const ITEMS_PER_PAGE = 21;

function isAppProject(project: ProjectItem): boolean {
  if (APP_SHOWCASE_SLUGS.has(project.slug)) return true;
  if (!STATIC_KNOWN_SLUGS.has(project.slug)) {
    return (
      project.code === 'APP' ||
      project.sector === 'Marine' ||
      project.slug.endsWith('-app') ||
      project.scopeEn.toLowerCase().includes('mobile app')
    );
  }
  return false;
}

function matchesCategory(project: ProjectItem, category: CategoryFilter): boolean {
  if (category === 'app') return isAppProject(project);
  if (WEB_SHOWCASE_SLUGS.has(project.slug)) return true;
  if (!STATIC_KNOWN_SLUGS.has(project.slug)) {
    return !isAppProject(project);
  }
  return false;
}

function matchesSubType(project: ProjectItem, subType: SubTypeOption | null): boolean {
  if (!subType) return true;
  const text = `${project.name} ${project.taglineEn} ${project.scopeEn} ${project.summaryEn} ${project.materials.join(' ')}`.toLowerCase();
  return subType.keywords.some((kw) => text.includes(kw));
}

const ProjectCard: React.FC<{
  project: ProjectItem;
  language: Language;
  index: number;
  onMissingLink: (project: ProjectItem) => void;
}> = ({ project, language, index, onMissingLink }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawUrl = project.projectUrl?.trim() || '';
  const liveUrl = rawUrl
    ? /^https?:\/\//i.test(rawUrl) || rawUrl.startsWith('/')
      ? rawUrl
      : `https://${rawUrl}`
    : '';

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const isPhoneCard = isAppProject(project);

  const sectorLabel = isPhoneCard
    ? language === 'en'
      ? 'MOBILE APP'
      : 'APP MOBILE'
    : project.sector === 'Residential'
    ? 'SAAS & WEB'
    : project.sector === 'Commercial'
    ? 'ENTERPRISE CLOUD'
    : 'MOBILE & AI';

  const cardContent = (
    <>
      <div
        ref={cardRef}
        onMouseEnter={(e) => {
          handleMouseMove(e);
          setHovered(true);
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHovered(false)}
        className={
          isPhoneCard
            ? 'relative mx-auto w-full max-w-[270px] sm:max-w-[290px] aspect-[9/16.5] flex items-center justify-center bg-transparent'
            : 'relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#0B0B0A]/8 bg-[#F3F4F6]'
        }
      >
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          decoding="async"
          className={
            isPhoneCard
              ? 'h-full w-full object-contain drop-shadow-[0_24px_40px_rgba(11,11,10,0.18)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]'
              : 'h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]'
          }
        />
        {!isPhoneCard && (
          <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        )}

        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
          }}
          animate={{
            opacity: hovered ? 1 : 0,
            scale: hovered ? 1 : 0.85,
          }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute top-0 left-0 z-20 -translate-x-1/2 -translate-y-1/2 hidden md:block"
        >
          <span className="inline-block rounded-[4px] bg-[#0B0B0A]/95 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] whitespace-nowrap backdrop-blur-sm">
            {liveUrl
              ? language === 'en'
                ? 'OPEN LINK'
                : 'APRI LINK'
              : language === 'en'
              ? 'NO LINK YET'
              : 'NESSUN LINK'}
          </span>
        </motion.div>
      </div>

      <div className={isPhoneCard ? 'mt-4 text-center' : 'mt-3.5'}>
        <p className="text-[14.5px] leading-[1.45]">
          <span className="font-semibold text-[#0B0B0A] mr-2">{project.name}</span>
          <span className="text-[#4B4E52] font-normal">
            {language === 'en' ? project.taglineEn : project.taglineIt}
          </span>
        </p>

        <span className="mt-2.5 inline-block rounded-[3px] border border-[#0B0B0A]/12 bg-[#FAFAFA] px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#3B3E42]">
          {sectorLabel}
        </span>
      </div>
    </>
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.03, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {cardContent}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onMissingLink(project)}
          className="block w-full text-left cursor-pointer"
        >
          {cardContent}
        </button>
      )}
    </motion.article>
  );
};

export const ProjectsArchiveClient: React.FC<{ basePath?: '/projects' | '/work' }> = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const parseCategoryParam = (val: string | null): CategoryFilter =>
    val === 'app' ? 'app' : 'web';
  const parsePageParam = (val: string | null): number => {
    const parsed = Number(val);
    return Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1;
  };

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [category, setCategory] = useState<CategoryFilter>(() =>
    parseCategoryParam(searchParams.get('category'))
  );
  const [subTypeId, setSubTypeId] = useState<string | null>(
    () => searchParams.get('type') || null
  );
  const [page, setPage] = useState(() => parsePageParam(searchParams.get('page')));
  const [projectList, setProjectList] = useState<ProjectItem[]>(projects);
  const [missingLinkProject, setMissingLinkProject] = useState<ProjectItem | null>(null);
  const { language } = useLanguage();
  const topRef = useRef<HTMLDivElement | null>(null);
  const lastUrlParamsRef = useRef(searchParams.toString());

  useEffect(() => {
    const currentParams = searchParams.toString();
    if (currentParams === lastUrlParamsRef.current) return;
    lastUrlParamsRef.current = currentParams;
    setCategory(parseCategoryParam(searchParams.get('category')));
    setSubTypeId(searchParams.get('type') || null);
    setQuery(searchParams.get('q') || '');
    setPage(parsePageParam(searchParams.get('page')));
  }, [searchParams]);

  const syncUrlParams = (
    nextCategory: CategoryFilter,
    nextSubTypeId: string | null,
    nextQuery: string,
    nextPage: number
  ) => {
    const params = new URLSearchParams();
    if (nextCategory === 'app') params.set('category', 'app');
    if (nextSubTypeId) params.set('type', nextSubTypeId);
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (nextPage > 1) params.set('page', String(nextPage));
    const qs = params.toString();
    lastUrlParamsRef.current = qs;
    const targetUrl = qs ? `${pathname}?${qs}` : pathname;
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', targetUrl);
    }
  };

  useEffect(() => {
    fetchProjectsFromSupabase().then(setProjectList);
  }, []);

  useEffect(() => {
    if (!missingLinkProject) return;
    router.prefetch('/contact');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMissingLinkProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [missingLinkProject, router]);

  const subTypes =
    category === 'app' ? APP_SUBTYPES : category === 'web' ? WEB_SUBTYPES : [];
  const activeSubType = subTypes.find((item) => item.id === subTypeId) || null;

  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projectList.filter((project) => {
    if (!matchesCategory(project, category)) return false;
    if (!matchesSubType(project, activeSubType)) return false;
    if (!normalizedQuery) return true;
    const searchable = `${project.name} ${project.taglineEn} ${project.taglineIt} ${project.scopeEn} ${project.scopeIt} ${project.materials.join(' ')} ${project.location}`.toLowerCase();
    return searchable.includes(normalizedQuery);
  });

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visibleProjects = filteredProjects.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleCategorySelect = (next: CategoryFilter) => {
    if (next === category) return;
    setCategory(next);
    setSubTypeId(null);
    setPage(1);
    syncUrlParams(next, null, query, 1);
  };

  const handleSubTypeToggle = (id: string) => {
    const nextSubType = subTypeId === id ? null : id;
    setSubTypeId(nextSubType);
    setPage(1);
    syncUrlParams(category, nextSubType, query, 1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    syncUrlParams(category, subTypeId, query, nextPage);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white text-[#0B0B0A]">
      {/* Full-Width Dark Portfolio Header Banner */}
      <section className="relative overflow-hidden bg-[#121315] text-white pt-28 sm:pt-32 pb-14 sm:pb-16">
        {/* Subtle radial spotlight behind title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 85% at 50% 52%, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.015) 45%, transparent 72%)',
          }}
        />

        {/* Faint Outlined Watermark Brand Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none pt-10 sm:pt-12"
        >
          <div className="mx-auto flex w-full max-w-[1340px] items-center justify-center px-5 sm:px-10 text-center">
            <span
              className="inline-block whitespace-nowrap font-sans font-black uppercase tracking-[0.04em] text-[clamp(24px,5.9vw,92px)] leading-none text-transparent"
              style={{
                WebkitTextStroke: '1px rgba(255, 255, 255, 0.06)',
              }}
            >
              NEXZORA SOFTWARES
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8 text-center"
        >
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-white/55">
            {language === 'en' ? 'PORTFOLIO' : 'PORTFOLIO'}
          </p>

          <h1 className="mt-2.5 font-sans font-black uppercase text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.02] tracking-[-0.02em] text-white">
            {language === 'en' ? 'OUR WORK' : 'I NOSTRI LAVORI'}
          </h1>

          <p className="mt-3.5 mx-auto max-w-xl text-[14.5px] sm:text-[15.5px] leading-[1.65] text-white/70 font-light">
            {language === 'en'
              ? 'Explore our latest projects and see how we help businesses build powerful digital experiences.'
              : 'Esplora i nostri ultimi progetti e scopri come aiutiamo le aziende a costruire esperienze digitali ad alto impatto.'}
          </p>
        </motion.div>
      </section>

      <div ref={topRef} className="mx-auto max-w-[1340px] px-5 sm:px-8 pt-10 sm:pt-12 pb-20 sm:pb-24">
        {/* Search Bar + App / Web Development Filter Controls */}
        <div className={`${subTypes.length > 0 ? 'mb-4' : 'mb-10'} flex flex-col md:flex-row items-stretch md:items-center gap-3.5`}>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0B0B0A]/45" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                const nextQ = e.target.value;
                setQuery(nextQ);
                setPage(1);
                syncUrlParams(category, subTypeId, nextQ, 1);
              }}
              placeholder={
                language === 'en'
                  ? 'Search projects by name, tech, or industry...'
                  : 'Cerca progetti per nome, tecnologia o settore...'
              }
              className="h-12 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] pl-11 pr-10 text-[14px] text-[#0B0B0A] placeholder:text-[#0B0B0A]/45 transition-colors focus:border-[#0B0B0A] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label={language === 'en' ? 'Clear search' : 'Cancella ricerca'}
                onClick={() => {
                  setQuery('');
                  setPage(1);
                  syncUrlParams(category, subTypeId, '', 1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#0B0B0A]/50 hover:bg-[#0B0B0A]/10 hover:text-[#0B0B0A] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleCategorySelect('web')}
              className={`inline-flex h-12 flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border px-3.5 sm:px-5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-all duration-200 whitespace-nowrap ${
                category === 'web'
                  ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white shadow-[0_8px_20px_rgba(11,11,10,0.14)]'
                  : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#0B0B0A] hover:border-[#0B0B0A]/40 hover:bg-white'
              }`}
            >
              <Globe
                className={`h-4 w-4 ${category === 'web' ? 'text-[#00D4FF]' : 'text-[#0B0B0A]/65'}`}
              />
              <span>{language === 'en' ? 'Web Development' : 'Sviluppo Web'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCategorySelect('app')}
              className={`inline-flex h-12 flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border px-3.5 sm:px-5 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-all duration-200 whitespace-nowrap ${
                category === 'app'
                  ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white shadow-[0_8px_20px_rgba(11,11,10,0.14)]'
                  : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#0B0B0A] hover:border-[#0B0B0A]/40 hover:bg-white'
              }`}
            >
              <Smartphone
                className={`h-4 w-4 ${category === 'app' ? 'text-[#00D4FF]' : 'text-[#0B0B0A]/65'}`}
              />
              <span>{language === 'en' ? 'App Development' : 'Sviluppo App'}</span>
            </button>
          </div>
        </div>

        {/* Sub-Type Filter Pills (shown when App Development or Web Development is selected) */}
        <AnimatePresence initial={false}>
          {subTypes.length > 0 && (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 flex flex-wrap items-center gap-2"
            >
              {subTypes.map((sub) => {
                const isActive = sub.id === subTypeId;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleSubTypeToggle(sub.id)}
                    className={`rounded-lg border px-3.5 py-2 text-[11.5px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'border-[#014EFC] bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] text-white font-semibold shadow-sm'
                        : 'border-[#0B0B0A]/12 bg-[#FAFAFA] text-[#3B3E42] hover:border-[#0B0B0A]/40 hover:bg-white hover:text-[#0B0B0A]'
                    }`}
                  >
                    {language === 'en' ? sub.labelEn : sub.labelIt}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {visibleProjects.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] py-16 px-6 text-center"
            >
              <p className="text-[16px] font-medium text-[#0B0B0A]">
                {language === 'en'
                  ? 'No projects match your current search or filter.'
                  : 'Nessun progetto corrisponde alla ricerca o al filtro selezionato.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSubTypeId(null);
                  setPage(1);
                }}
                className="mt-4 inline-flex items-center rounded-full bg-[#0B0B0A] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#1E1C18] transition-colors"
              >
                {language === 'en' ? 'Reset Filters' : 'Ripristina Filtri'}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${category}-${subTypeId ?? 'all'}-${normalizedQuery}-${safePage}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-11"
            >
              {visibleProjects.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  language={language}
                  index={idx}
                  onMissingLink={setMissingLinkProject}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {totalPages > 1 && (
          <div className="mt-14 flex items-center justify-center gap-3">
            {safePage > 1 && (
              <button
                type="button"
                onClick={() => handlePageChange(safePage - 1)}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#0B0B0A]/20 bg-[#FAFAFA] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B0B0A] hover:bg-[#0B0B0A] hover:text-white transition-colors"
              >
                <ChevronLeft size={14} />
                <span>{language === 'en' ? 'PREV' : 'PREC'}</span>
              </button>
            )}

            {safePage < totalPages && (
              <button
                type="button"
                onClick={() => handlePageChange(safePage + 1)}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#0B0B0A]/20 bg-[#FAFAFA] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B0B0A] hover:bg-[#0B0B0A] hover:text-white transition-colors"
              >
                <span>{language === 'en' ? 'NEXT' : 'SUCC'}</span>
                <ChevronRight size={14} />
              </button>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {missingLinkProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMissingLinkProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-red-200 bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setMissingLinkProject(null)}
                aria-label="Close notice"
                className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0B0B0A]/12 text-[#5A5D62] hover:bg-[#F3F4F6] hover:text-[#0B0B0A] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-50 border border-red-200 text-red-600">
                <AlertTriangle className="h-6 w-6" />
              </div>

              <h3 className="mt-4 text-[20px] font-bold text-[#0B0B0A]">
                {language === 'en'
                  ? 'Project Link Not Available'
                  : 'Link del Progetto Non Disponibile'}
              </h3>

              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5A5D62]">
                {language === 'en'
                  ? `"${missingLinkProject.name}" cannot be opened right now because no live URL has been linked to this project yet — it may be private, offline, or still under setup.`
                  : `"${missingLinkProject.name}" non può essere aperto al momento perché nessun URL live è collegato a questo progetto — potrebbe essere privato, offline o in configurazione.`}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMissingLinkProject(null);
                    router.push('/contact');
                  }}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-[#0B0B0A]/15 bg-white px-4 text-[13.5px] font-semibold text-[#0B0B0A] hover:border-[#0B0B0A] transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Request Demo' : 'Richiedi Demo'}
                </button>
                <button
                  type="button"
                  onClick={() => setMissingLinkProject(null)}
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-[#0B0B0A] px-5 text-[13.5px] font-semibold text-white hover:bg-[#1E1C18] transition-colors"
                >
                  {language === 'en' ? 'Close' : 'Chiudi'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaSection />
    </div>
  );
};
