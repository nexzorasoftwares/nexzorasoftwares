'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Blocks, GitBranch, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const ARCHITECTURE_STANDARDS = [
  {
    icon: Blocks,
    num: '01',
    titleEn: 'Modular, Maintainable Codebases',
    titleIt: 'Codebase Modulari & Manutenibili',
    descEn:
      'Strongly typed TypeScript, Go, and Python architectures with clean domain boundaries so your internal team can onboard fast.',
    descIt:
      'Architetture tipizzate in TypeScript, Go e Python con confini di dominio puliti per facilitare l’ingresso di nuovi sviluppatori.',
  },
  {
    icon: GitBranch,
    num: '02',
    titleEn: 'Automated CI/CD & Testing',
    titleIt: 'CI/CD & Test Automatizzati',
    descEn:
      'Every commit passes automated unit, integration, and security checks before zero-downtime blue/green cloud deployment.',
    descIt:
      'Ogni commit supera test automatici di unità, integrazione e sicurezza prima del rilascio cloud senza interruzioni.',
  },
  {
    icon: ShieldCheck,
    num: '03',
    titleEn: 'Enterprise Security by Design',
    titleIt: 'Sicurezza Enterprise by Design',
    descEn:
      'End-to-end encryption, role-based access control, SOC2/GDPR readiness, and immutable audit logging built from day one.',
    descIt:
      'Crittografia end-to-end, controllo accessi basato sui ruoli, conformità GDPR/SOC2 e log di audit immutabili fin dal giorno uno.',
  },
  {
    icon: Users,
    num: '04',
    titleEn: 'Dedicated Senior Engineering Pods',
    titleIt: 'Team Senior Dedicati',
    descEn:
      'Work directly with principal architects and full-stack engineers in transparent 2-week sprints with full IP ownership.',
    descIt:
      'Collaborazione diretta con architetti senior e ingegneri full-stack in sprint bisettimanali con proprietà totale del codice.',
  },
];

const SOFTWARE_METRICS = [
  { value: '99.99%', labelEn: 'Cloud Uptime SLA', labelIt: 'Uptime Cloud SLA' },
  { value: '< 100ms', labelEn: 'Core API Latency', labelIt: 'Latenza API Core' },
  { value: '100%', labelEn: 'IP Code Ownership', labelIt: 'Proprietà IP Totale' },
  { value: '2-Wk', labelEn: 'Release Cadence', labelIt: 'Cicli di Rilascio' },
];

interface SoftwareCard {
  id: string;
  num: string;
  shortEn: string;
  shortIt: string;
  titleEn: string;
  titleIt: string;
  descEn: string;
  descIt: string;
  image: string;
}

const SOFTWARE_CARDS: SoftwareCard[] = [
  {
    id: 'saas',
    num: '01',
    shortEn: 'Multi-Tenant SaaS',
    shortIt: 'SaaS Multi-Tenant',
    titleEn: 'Multi-Tenant SaaS Platforms',
    titleIt: 'Piattaforme SaaS Multi-Tenant',
    descEn: 'Role-based workspaces, SSO/SAML, usage metering, and automated subscription billing.',
    descIt: 'Workspace con ruoli RBAC, SSO/SAML, metriche d’uso e abbonamenti automatici.',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/sd-01-saas.jpg',
  },
  {
    id: 'erp',
    num: '02',
    shortEn: 'Custom ERP',
    shortIt: 'ERP Su Misura',
    titleEn: 'Custom ERP & Operations Suites',
    titleIt: 'ERP & Suite Operative',
    descEn: 'Tailored procurement, billing, fleet/staff scheduling, and executive reporting.',
    descIt: 'Acquisti, fatturazione, turni team e reportistica direzionale su misura.',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/sd-02-erp.jpg',
  },
  {
    id: 'api',
    num: '03',
    shortEn: 'API & Microservices',
    shortIt: 'API & Microservizi',
    titleEn: 'API & Microservice Architecture',
    titleIt: 'Architettura API & Microservizi',
    descEn: 'Strongly typed REST/GraphQL/gRPC backends engineered for high concurrency.',
    descIt: 'Backend tipizzati REST/GraphQL/gRPC progettati per alta concorrenza.',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/sd-03-api.jpg',
  },
  {
    id: 'legacy',
    num: '04',
    shortEn: 'Legacy Modernization',
    shortIt: 'Modernizzazione Legacy',
    titleEn: 'Legacy Modernization',
    titleIt: 'Modernizzazione Sistemi Legacy',
    descEn: 'Incremental zero-downtime migration from slow monoliths to modular cloud stacks.',
    descIt: 'Migrazione incrementale senza downtime da vecchi monoliti a stack cloud moderni.',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/sd-04-legacy.jpg',
  },
  {
    id: 'security',
    num: '05',
    shortEn: 'Security & Compliance',
    shortIt: 'Sicurezza & Compliance',
    titleEn: 'Security & Compliance Hardening',
    titleIt: 'Sicurezza & Compliance',
    descEn: 'OWASP auditing, encrypted secrets, GDPR/SOC2 readiness, and automated pentests.',
    descIt: 'Audit OWASP, gestione cifrata dei segreti, conformità GDPR/SOC2 e test automatici.',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/sd-05-security.jpg',
  },
  {
    id: 'devops',
    num: '06',
    shortEn: 'DevOps & SRE',
    shortIt: 'DevOps & SRE',
    titleEn: 'DevOps, CI/CD & SRE Support',
    titleIt: 'DevOps, CI/CD & SRE',
    descEn: 'Docker/Kubernetes automation, observability dashboards, and 24/7 uptime response.',
    descIt: 'Automazione Docker/Kubernetes, dashboard osservabilità e risposta H24.',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/sd-06-devops.jpg',
  },
];

export const SoftwareDeliverablesDeck: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeState, setActiveState] = useState<{ idx: number; dir: number }>({
    idx: 0,
    dir: 1,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.6,
    restDelta: 0.0005,
  });

  const progressWidth = useTransform(smoothProgress, [0, 1], ['16.66%', '100%']);

  useMotionValueEvent(smoothProgress, 'change', (val) => {
    const nextIdx = Math.max(
      0,
      Math.min(SOFTWARE_CARDS.length - 1, Math.round(val * (SOFTWARE_CARDS.length - 1)))
    );
    setActiveState((prev) =>
      prev.idx === nextIdx ? prev : { idx: nextIdx, dir: nextIdx > prev.idx ? 1 : -1 }
    );
  });

  const handleSelectCard = (targetIdx: number) => {
    setActiveState((prev) => ({
      idx: targetIdx,
      dir: targetIdx >= prev.idx ? 1 : -1,
    }));
    const el = sectionRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetScrollY =
      sectionTop + (targetIdx / (SOFTWARE_CARDS.length - 1)) * scrollableDistance;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const activeCard = SOFTWARE_CARDS[activeState.idx] || SOFTWARE_CARDS[0];

  return (
    <>
    <section
      ref={sectionRef}
      className="relative bg-white text-[#0B0B0A] lg:min-h-[540vh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex items-center py-14 lg:py-0 lg:pt-16">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
          {/* Header Row + Interactive Card Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B0B0A]/60 mb-1.5">
                {language === 'en' ? 'WHAT WE DELIVER' : 'COSA REALIZZIAMO'}
              </p>
              <h2 className="font-sans font-semibold text-[26px] sm:text-[34px] tracking-[-0.02em] text-[#0B0B0A]">
                {language === 'en'
                  ? 'Included in Software Development'
                  : 'Incluso in Sviluppo Software'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {SOFTWARE_CARDS.map((card, idx) => {
                const isActive = idx === activeState.idx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleSelectCard(idx)}
                    className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white shadow-sm'
                        : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#2B2D30] hover:border-[#0B0B0A]/40 hover:bg-white'
                    }`}
                  >
                    <span className="font-sans tabular-nums opacity-60 mr-1.5">{card.num}</span>
                    <span>{language === 'en' ? card.shortEn : card.shortIt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stacked Scroll-Changing Card Showcase */}
          <div className="relative mx-auto max-w-[960px] xl:max-w-[1040px]">
            {/* Subtle Stacked Card Layers Underneath */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-x-4 -bottom-2.5 h-full rounded-[24px] bg-[#06122E]/35 translate-y-1 scale-[0.97]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-x-8 -bottom-5 h-full rounded-[24px] bg-[#06122E]/15 translate-y-1 scale-[0.94]"
            />

            <div className="relative aspect-[16/10] sm:aspect-[2/1] w-full overflow-hidden rounded-[18px] sm:rounded-[26px] bg-[#030A1C] shadow-[0_28px_70px_rgba(3,10,28,0.24)] ring-1 ring-[#0B0B0A]/10">
              <AnimatePresence mode="wait" custom={activeState.dir}>
                <motion.div
                  key={activeCard.id}
                  custom={activeState.dir}
                  variants={{
                    enter: (dir: number) => ({
                      opacity: 0,
                      y: dir > 0 ? 44 : -44,
                      scale: 0.96,
                    }),
                    center: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    },
                    exit: (dir: number) => ({
                      opacity: 0,
                      y: dir > 0 ? -36 : 36,
                      scale: 0.97,
                    }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeCard.image}
                    alt={language === 'en' ? activeCard.titleEn : activeCard.titleIt}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Progress & Active Card Footer */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="shrink-0 rounded-full bg-[#0B0B0A] px-3 py-1 font-sans tabular-nums text-[11px] font-semibold text-[#00D4FF]">
                  {activeCard.num} / 06
                </span>
                <p className="text-[13.5px] sm:text-[14.5px] text-[#3B3E42] leading-relaxed">
                  {language === 'en' ? activeCard.descEn : activeCard.descIt}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="hidden md:block w-28 h-1.5 rounded-full bg-[#0B0B0A]/10 overflow-hidden">
                  <motion.div
                    style={{ width: progressWidth }}
                    className="h-full rounded-full bg-[#0B0B0A]"
                  />
                </div>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0B0B0A] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-all hover:bg-[#1E1C18]"
                >
                  <span>{language === 'en' ? 'Start Project' : 'Inizia Progetto'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Engineering Architecture Standards & Reliability Benchmarks */}
    <section className="bg-[#FAF7F3] text-[#0B0B0A] py-20 sm:py-28 border-t border-[#0B0B0A]/10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end pb-14 border-b border-[#0B0B0A]/10">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B0B0A]/60 mb-2.5">
              {language === 'en' ? 'ENGINEERING STANDARDS' : 'STANDARD INGEGNERISTICI'}
            </p>
            <h2 className="font-sans font-bold text-[30px] sm:text-[42px] lg:text-[46px] leading-[1.06] tracking-[-0.025em] text-[#0B0B0A]">
              {language === 'en'
                ? 'Built for Scale, Security & Long-Term Ownership'
                : 'Progettato per Scalabilità, Sicurezza e Controllo Totale'}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#3B3E42]">
              {language === 'en'
                ? 'Off-the-shelf software forces your operations into rigid templates. We architect bespoke platforms tailored around your business logic, compliance rules, and growth roadmap.'
                : 'I software standard costringono i processi in schemi rigidi. Progettiamo piattaforme su misura modellate sulla vostra logica aziendale e sui vostri obiettivi di crescita.'}
            </p>
          </div>
        </div>

        {/* Key Reliability Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 py-12 border-b border-[#0B0B0A]/10">
          {SOFTWARE_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.value}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="rounded-2xl border border-[#0B0B0A]/10 bg-white p-6 shadow-[0_8px_24px_rgba(11,11,10,0.04)]"
            >
              <p className="font-sans text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#0B0B0A]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B0B0A]/55">
                {language === 'en' ? metric.labelEn : metric.labelIt}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 4 Architectural Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-12">
          {ARCHITECTURE_STANDARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                className="group rounded-2xl border border-[#0B0B0A]/10 bg-white p-7 sm:p-8 transition-all duration-300 hover:border-[#0B0B0A]/35 hover:shadow-[0_14px_34px_rgba(11,11,10,0.07)]"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B0B0A] text-[#00D4FF]">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <span className="font-sans tabular-nums text-[12px] font-semibold text-[#0B0B0A]/40">
                    {item.num}
                  </span>
                </div>

                <h3 className="text-[19px] sm:text-[20px] font-semibold tracking-[-0.015em] text-[#0B0B0A]">
                  {language === 'en' ? item.titleEn : item.titleIt}
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4B4E52]">
                  {language === 'en' ? item.descEn : item.descIt}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
    </>
  );
};
