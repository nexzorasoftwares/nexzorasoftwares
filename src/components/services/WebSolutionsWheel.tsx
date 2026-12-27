'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Briefcase,
  Building2,
  GraduationCap,
  HeartPulse,
  Layers,
  ShoppingBag,
  Store,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface WheelItem {
  id: string;
  num: string;
  icon: LucideIcon;
  labelEn: string;
  labelIt: string;
  headlineEn: string;
  headlineIt: string;
  descEn: string;
  descIt: string;
  highlightsEn: string[];
  highlightsIt: string[];
}

// Ordered so rotating clockwise brings each sector cleanly into the 9-o'clock active pointer
const WHEEL_ITEMS: WheelItem[] = [
  {
    id: 'business-website',
    num: '01',
    icon: Briefcase,
    labelEn: 'Business Website',
    labelIt: 'Sito Aziendale',
    headlineEn: 'High-Authority Business Websites',
    headlineIt: 'Siti Aziendali ad Alta Autorevolezza',
    descEn:
      'Custom-engineered corporate websites designed to communicate brand trust instantly, load in milliseconds, and turn executive visitors into qualified inbound leads.',
    descIt:
      'Siti corporate progettati su misura per trasmettere fiducia immediata, caricare in millisecondi e convertire i visitatori in lead qualificati.',
    highlightsEn: ['Bespoke UI/UX Craft', 'Sub-100ms Edge Speed', 'Technical SEO Ready'],
    highlightsIt: ['Design UI/UX Su Misura', 'Velocità Edge Sub-100ms', 'SEO Tecnico Avanzato'],
  },
  {
    id: 'marketplace',
    num: '02',
    icon: Store,
    labelEn: 'Marketplace',
    labelIt: 'Marketplace',
    headlineEn: 'Multi-Vendor Marketplace Platforms',
    headlineIt: 'Piattaforme Marketplace Multi-Vendor',
    descEn:
      'Two-sided web marketplaces connecting buyers and sellers with automated split payouts, vendor onboarding portals, verified reviews, and escrow-safe checkout flows.',
    descIt:
      'Marketplace bidirezionali con onboarding venditori, pagamenti automatici divisi, recensioni verificate e checkout sicuri.',
    highlightsEn: ['Vendor Dashboards', 'Stripe Connect Payouts', 'Smart Search & Filters'],
    highlightsIt: ['Dashboard Venditori', 'Pagamenti Stripe Connect', 'Ricerca e Filtri Avanzati'],
  },
  {
    id: 'saas',
    num: '03',
    icon: Layers,
    labelEn: 'SaaS',
    labelIt: 'Piattaforme SaaS',
    headlineEn: 'Scalable SaaS Web Applications',
    headlineIt: 'Applicazioni Web SaaS Scalabili',
    descEn:
      'Full-stack multi-tenant SaaS products built with role-based permissions, recurring subscription billing, real-time analytics dashboards, and rock-solid API foundations.',
    descIt:
      'Prodotti SaaS multi-tenant completi con gestione ruoli e permessi, abbonamenti ricorrenti, dashboard in tempo reale e API robuste.',
    highlightsEn: ['Multi-Tenant Architecture', 'Subscription Billing', 'Live Analytics UI'],
    highlightsIt: ['Architettura Multi-Tenant', 'Fatturazione Ricorrente', 'Dashboard Real-Time'],
  },
  {
    id: 'restaurant',
    num: '04',
    icon: UtensilsCrossed,
    labelEn: 'Restaurant',
    labelIt: 'Ristorazione',
    headlineEn: 'Hospitality & Restaurant Platforms',
    headlineIt: 'Piattaforme per Ristoranti & Hospitality',
    descEn:
      'Bespoke restaurant websites featuring instant table reservations, interactive QR digital menus, and commission-free direct online ordering that protects your margins.',
    descIt:
      'Siti web per ristoranti con prenotazione tavoli istantanea, menu digitali interattivi e ordini online diretti senza commissioni.',
    highlightsEn: ['Direct Table Booking', 'QR & Live Menus', 'Zero-Commission Orders'],
    highlightsIt: ['Prenotazione Tavoli', 'Menu Digitali Live', 'Ordini Senza Commissioni'],
  },
  {
    id: 'education',
    num: '05',
    icon: GraduationCap,
    labelEn: 'Education',
    labelIt: 'Formazione & LMS',
    headlineEn: 'E-Learning & Education Portals',
    headlineIt: 'Portali E-Learning & Formazione',
    descEn:
      'Interactive learning management systems with video course streaming, student progress tracking, cohort classrooms, quizzes, and automated certificate issuance.',
    descIt:
      'Sistemi LMS interattivi con streaming video lezioni, monitoraggio progressi, classi virtuali, quiz e certificazioni automatiche.',
    highlightsEn: ['Course & Cohort LMS', 'Student Progress Hub', 'Automated Certificates'],
    highlightsIt: ['Gestione Corsi & Classi', 'Area Studenti Dedicata', 'Certificati Automatici'],
  },
  {
    id: 'healthcare',
    num: '06',
    icon: HeartPulse,
    labelEn: 'Healthcare',
    labelIt: 'Sanità & Cliniche',
    headlineEn: 'Digital Healthcare & Clinic Portals',
    headlineIt: 'Portali Sanitari & Cliniche Digitali',
    descEn:
      'Privacy-first medical web platforms enabling seamless doctor appointment scheduling, encrypted patient records, lab result access, and HD telehealth consultations.',
    descIt:
      'Piattaforme mediche orientate alla privacy per prenotazione visite, referti digitali protetti, cartelle cliniche e teleconsulti HD.',
    highlightsEn: ['GDPR / HIPAA Ready', 'Online Appointment Sync', 'Secure Patient Portal'],
    highlightsIt: ['Conformità GDPR / Privacy', 'Agenda Visite Online', 'Portale Pazienti Sicuro'],
  },
  {
    id: 'real-estate',
    num: '07',
    icon: Building2,
    labelEn: 'Real Estate',
    labelIt: 'Immobiliare',
    headlineEn: 'Interactive Real Estate Portals',
    headlineIt: 'Portali Immobiliari Interattivi',
    descEn:
      'High-speed property showcase portals with interactive map search, neighborhood insights, 3D virtual walkthrough embeds, mortgage calculators, and CRM lead sync.',
    descIt:
      'Portali immobiliari veloci con ricerca su mappa interattiva, schede quartiere, tour virtuali, calcolatori mutuo e sincronizzazione CRM.',
    highlightsEn: ['Interactive Map Search', 'Virtual Tour Embeds', 'CRM Lead Automation'],
    highlightsIt: ['Ricerca su Mappa', 'Tour Virtuali Integrati', 'Automazione Lead CRM'],
  },
  {
    id: 'ecommerce',
    num: '08',
    icon: ShoppingBag,
    labelEn: 'E-commerce',
    labelIt: 'E-commerce',
    headlineEn: 'High-Converting E-Commerce Stores',
    headlineIt: 'Store E-Commerce ad Alta Conversione',
    descEn:
      'Lightning-fast digital storefronts engineered to maximize cart completion with instant variant filtering, one-click checkout, global payments, and live inventory sync.',
    descIt:
      'Storefront digitali ultra-veloci progettati per massimizzare le conversioni con filtri istantanei, checkout rapido e inventario sincronizzato.',
    highlightsEn: ['One-Click Checkout', 'Live Inventory Sync', 'Global Multi-Currency'],
    highlightsIt: ['Checkout Rapido', 'Inventario in Tempo Reale', 'Supporto Multivaluta'],
  },
];

const VIEWBOX = 700;
const CENTER = 350;
const HUB_RADIUS = 64;
const ORBIT_RADIUS = 248;
const STEP_ANGLE = 360 / WHEEL_ITEMS.length; // 45 deg
const roundCoord = (value: number) => Number(value.toFixed(2));

interface WheelOrbitNodeProps {
  item: WheelItem;
  idx: number;
  isActive: boolean;
  language: 'en' | 'it';
  wheelRotate: MotionValue<number>;
  counterRotate: MotionValue<number>;
  onSelect: (idx: number) => void;
}

const WheelOrbitNode: React.FC<WheelOrbitNodeProps> = ({
  item,
  idx,
  isActive,
  language,
  wheelRotate,
  counterRotate,
  onSelect,
}) => {
  const angleRad = ((180 - idx * STEP_ANGLE) * Math.PI) / 180;
  const radiusPct = (ORBIT_RADIUS / VIEWBOX) * 100;
  const leftPct = roundCoord(50 + radiusPct * Math.cos(angleRad));
  const topPct = roundCoord(50 + radiusPct * Math.sin(angleRad));
  const Icon = item.icon;

  // Fade pill out smoothly before crossing into the hidden right half of the wheel
  const nodeOpacity = useTransform(wheelRotate, (deg) => {
    const worldRad = ((180 - idx * STEP_ANGLE + deg) * Math.PI) / 180;
    const cos = Math.cos(worldRad);
    return Math.max(0, Math.min(1, (-0.08 - cos) / 0.24));
  });

  return (
    <div
      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
      className="absolute -translate-x-1/2 -translate-y-1/2"
    >
      <motion.button
        type="button"
        style={{ rotate: counterRotate, opacity: nodeOpacity }}
        onClick={() => onSelect(idx)}
        className={`group flex items-center gap-2.5 whitespace-nowrap rounded-full border pl-2 pr-4 py-1.5 text-[13px] font-medium transition-colors transition-shadow duration-300 ${
          isActive
            ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white shadow-[0_14px_34px_rgba(11,11,10,0.22)] ring-2 ring-[#00D4FF]/80 scale-[1.06]'
            : 'border-[#0B0B0A]/12 bg-white/95 text-[#0B0B0A] shadow-[0_8px_22px_rgba(11,11,10,0.07)] backdrop-blur-md hover:border-[#0B0B0A]/45 hover:shadow-[0_12px_28px_rgba(11,11,10,0.12)]'
        }`}
      >
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
            isActive
              ? 'bg-gradient-to-br from-[#008AE6] via-[#014EFC] to-[#A602F5] text-white'
              : 'bg-[#F3F4F6] text-[#0B0B0A] group-hover:bg-[#014EFC]/15'
          }`}
        >
          <Icon className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
        <span>{language === 'en' ? item.labelEn : item.labelIt}</span>
      </motion.button>
    </div>
  );
};

export const WebSolutionsWheel: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.6,
    restDelta: 0.0005,
  });

  // Rotate clockwise 45 deg per step so each item aligns cleanly at 9-o'clock (180 deg)
  const wheelRotate = useTransform(
    smoothProgress,
    [0, 1],
    [0, (WHEEL_ITEMS.length - 1) * STEP_ANGLE]
  );
  const counterRotate = useTransform(
    smoothProgress,
    [0, 1],
    [0, -(WHEEL_ITEMS.length - 1) * STEP_ANGLE]
  );

  useMotionValueEvent(wheelRotate, 'change', (deg) => {
    const idx = Math.max(0, Math.min(WHEEL_ITEMS.length - 1, Math.round(deg / STEP_ANGLE)));
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  const handleSelectSector = (targetIdx: number) => {
    setActiveIdx(targetIdx);
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetScrollY =
      sectionTop + (targetIdx / (WHEEL_ITEMS.length - 1)) * scrollableDistance;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const activeItem = WHEEL_ITEMS[activeIdx] || WHEEL_ITEMS[0];
  const ActiveIcon = activeItem.icon;

  return (
    <>
      {/* Centered 3-Tier Editorial Intro Below Hero */}
      <section className="bg-white text-[#0B0B0A] pt-10 sm:pt-14 pb-8 sm:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1320px] px-5 sm:px-8 text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0B0B0A]/60">
            {language === 'en' ? 'BUILT FOR MODERN BRANDS' : 'PROGETTATO PER BRAND MODERNI'}
          </p>

          <h2 className="mt-3 font-sans font-bold text-[28px] sm:text-[38px] lg:text-[42px] leading-[1.12] tracking-[-0.025em] text-[#0B0B0A]">
            {language === 'en'
              ? 'Websites Engineered to Perform & Convert'
              : 'Siti Web Progettati per Convertire e Scalare'}
          </h2>

          <p className="mt-4 mx-auto max-w-3xl text-[15px] sm:text-[16.5px] leading-[1.7] text-[#3B3E42]">
            {language === 'en'
              ? 'From flagship corporate websites and high-converting stores to multi-tenant SaaS platforms, every build unites bespoke UI craft, sub-second speed, and measurable business growth.'
              : 'Dai siti corporate e store e-commerce alle piattaforme SaaS multi-tenant, ogni progetto unisce design UI su misura, velocità sub-secondo e risultati concreti.'}
          </p>
        </motion.div>
      </section>

      <section
        ref={sectionRef}
        className="relative bg-white text-[#0B0B0A] lg:min-h-[340vh] border-b border-[#0B0B0A]/10"
      >
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex items-center py-16 lg:py-0 lg:pt-14">
        {/* Subtle Ambient Radial Glow Behind Right Half-Wheel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 82% 52%, rgba(1,78,252,0.11) 0%, rgba(11,11,10,0.025) 36%, transparent 64%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:h-full">
          <div className="relative w-full lg:h-full flex items-center lg:overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
              {/* Left Column: Dynamic Editorial Copy for Active Wheel Sector */}
              <div className="lg:col-span-6 xl:col-span-5 z-20">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#0B0B0A]/12 bg-[#FAFAFA] px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#0B0B0A]/70 mb-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#014EFC] ring-2 ring-[#0B0B0A]/20" />
                  <span>
                    {language === 'en' ? 'INDUSTRIES & WEB SOLUTIONS' : 'SETTORI & SOLUZIONI WEB'}
                  </span>
                </p>

                {/* Mobile / Tablet Quick Sector Pills */}
                <div className="flex flex-wrap gap-2 mb-6 lg:hidden">
                  {WHEEL_ITEMS.map((item, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-all ${
                          active
                            ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white'
                            : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#0B0B0A]'
                        }`}
                      >
                        {language === 'en' ? item.labelEn : item.labelIt}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B0B0A] text-[#00D4FF] shadow-[0_8px_20px_rgba(11,11,10,0.16)]">
                        <ActiveIcon className="h-5 w-5" strokeWidth={1.85} />
                      </span>
                      <span className="font-sans tabular-nums text-[12px] font-semibold tracking-[0.14em] text-[#0B0B0A]/55">
                        {activeItem.num} / 08 ·{' '}
                        {(language === 'en' ? activeItem.labelEn : activeItem.labelIt).toUpperCase()}
                      </span>
                    </div>

                    <h2 className="font-sans font-bold text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.06] tracking-[-0.025em] text-[#0B0B0A]">
                      {language === 'en' ? activeItem.headlineEn : activeItem.headlineIt}
                    </h2>

                    <p className="mt-4 text-[15px] sm:text-[16.5px] leading-[1.68] text-[#3B3E42] max-w-[500px]">
                      {language === 'en' ? activeItem.descEn : activeItem.descIt}
                    </p>

                    <div className="mt-7">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B0B0A] px-6 py-3 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#1E1C18] hover:scale-[1.02] shadow-[0_12px_26px_rgba(11,11,10,0.16)]"
                      >
                        <span>
                          {language === 'en'
                            ? `Build ${activeItem.labelEn}`
                            : `Richiedi ${activeItem.labelIt}`}
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Desktop Right-Edge Scroll-Rotating Half-Wheel aligned to max-w-[1320px] padding */}
            <div className="pointer-events-none hidden lg:block absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 w-[580px] h-[580px] xl:w-[640px] xl:h-[640px] z-10">
              <motion.div
                style={{ rotate: wheelRotate }}
                className="pointer-events-auto relative h-full w-full will-change-transform"
              >
                <svg
                  viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
                  fill="none"
                  aria-hidden="true"
                  className="h-full w-full overflow-visible"
                >
                  <defs>
                    <radialGradient id="hubCoreGrad" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#262522" />
                      <stop offset="100%" stopColor="#0B0B0A" />
                    </radialGradient>
                    <linearGradient id="spokeInactiveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0B0B0A" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#0B0B0A" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>

                  {/* Outer precision dial rings */}
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={ORBIT_RADIUS + 36}
                    stroke="#0B0B0A"
                    strokeOpacity="0.06"
                    strokeWidth="1"
                  />
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={ORBIT_RADIUS + 20}
                    stroke="#0B0B0A"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                  />
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={ORBIT_RADIUS}
                    stroke="#0B0B0A"
                    strokeOpacity="0.11"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={146}
                    stroke="#0B0B0A"
                    strokeOpacity="0.07"
                    strokeWidth="1"
                    strokeDasharray="2 5"
                  />

                  {/* Dial tick marks every 10 deg */}
                  {Array.from({ length: 36 }).map((_, i) => {
                    const rad = (i * 10 * Math.PI) / 180;
                    const major = i % 3 === 0;
                    const r1 = ORBIT_RADIUS + 22;
                    const r2 = ORBIT_RADIUS + (major ? 34 : 27);
                    return (
                      <line
                        key={i}
                        x1={roundCoord(CENTER + r1 * Math.cos(rad))}
                        y1={roundCoord(CENTER + r1 * Math.sin(rad))}
                        x2={roundCoord(CENTER + r2 * Math.cos(rad))}
                        y2={roundCoord(CENTER + r2 * Math.sin(rad))}
                        stroke="#0B0B0A"
                        strokeOpacity={major ? 0.35 : 0.14}
                        strokeWidth={major ? 1.5 : 1}
                        strokeLinecap="round"
                      />
                    );
                  })}

                  {/* 8 Spokes radiating from Hub to Sector Nodes */}
                  {WHEEL_ITEMS.map((item, idx) => {
                    const angleRad = ((180 - idx * STEP_ANGLE) * Math.PI) / 180;
                    const x1 = roundCoord(CENTER + (HUB_RADIUS + 4) * Math.cos(angleRad));
                    const y1 = roundCoord(CENTER + (HUB_RADIUS + 4) * Math.sin(angleRad));
                    const x2 = roundCoord(CENTER + ORBIT_RADIUS * Math.cos(angleRad));
                    const y2 = roundCoord(CENTER + ORBIT_RADIUS * Math.sin(angleRad));
                    const isActive = idx === activeIdx;

                    return (
                      <g key={item.id}>
                        {isActive && (
                          <line
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="#014EFC"
                            strokeOpacity="0.72"
                            strokeWidth="6"
                            strokeLinecap="round"
                          />
                        )}
                        <line
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={isActive ? '#0B0B0A' : 'url(#spokeInactiveGrad)'}
                          strokeWidth={isActive ? 2.5 : 1.5}
                          strokeLinecap="round"
                        />
                        <circle
                          cx={x1}
                          cy={y1}
                          r={isActive ? 4 : 2.5}
                          fill={isActive ? '#014EFC' : '#0B0B0A'}
                          fillOpacity={isActive ? 1 : 0.28}
                        />
                      </g>
                    );
                  })}

                  {/* Stylish Dark Precision Half-Hub */}
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={HUB_RADIUS + 10}
                    fill="#FFFFFF"
                    stroke="#0B0B0A"
                    strokeOpacity="0.1"
                    strokeWidth="1"
                  />
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={HUB_RADIUS}
                    fill="url(#hubCoreGrad)"
                    stroke="#00D4FF"
                    strokeOpacity="0.55"
                    strokeWidth="2"
                  />
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={HUB_RADIUS - 11}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <circle
                    cx={CENTER}
                    cy={CENTER}
                    r="16"
                    fill="#014EFC"
                    fillOpacity="0.92"
                  />
                </svg>

                {/* 8 Orbiting Upright Stylish Sector Pills (left half only) */}
                {WHEEL_ITEMS.map((item, idx) => (
                  <WheelOrbitNode
                    key={item.id}
                    item={item}
                    idx={idx}
                    isActive={idx === activeIdx}
                    language={language}
                    wheelRotate={wheelRotate}
                    counterRotate={counterRotate}
                    onSelect={handleSelectSector}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};
