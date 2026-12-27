'use client';

import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

const SPRING_EASE = { type: 'spring' as const, stiffness: 260, damping: 28, mass: 0.78 };
const SOFT_SPRING = { type: 'spring' as const, stiffness: 200, damping: 24 };

const STAGE_TAGS: { en: string[]; it: string[] }[] = [
  { en: ['Scope & ROI', 'Domain Audit', 'Sprint Roadmap'], it: ['Analisi & ROI', 'Audit Tecnico', 'Roadmap'] },
  { en: ['System Topology', 'DB Schemas', 'Edge Strategy'], it: ['Topologia Cloud', 'Schemi DB', 'Edge API'] },
  { en: ['Design Tokens', 'Figma Specs', 'UX Flows'], it: ['Design Token', 'Prototipi Figma', 'Flussi UX'] },
  { en: ['Next.js & Go', 'Weekly Builds', 'PR Reviews'], it: ['Next.js & Go', 'Build Settimanali', 'Code Review'] },
  { en: ['LLM Agents', 'RAG & Vectors', 'WebSockets'], it: ['Agenti LLM', 'RAG Vettoriale', 'WebSockets'] },
  { en: ['Playwright E2E', 'SOC2 Hardening', 'Load Tests'], it: ['Test E2E', 'Sicurezza SOC2', 'Load Test'] },
  { en: ['Multi-Region', 'Terraform IaC', 'Zero-Downtime'], it: ['Multi-Regione', 'Terraform IaC', 'Zero-Downtime'] },
  { en: ['24/7 Telemetry', 'SLA Guardrails', 'Auto-Scaling'], it: ['Telemetria 24/7', 'SLA Garanzia', 'Auto-Scaling'] },
];

const cardStageVariants = {
  enter: (dir: 1 | -1) => ({
    opacity: 0,
    y: dir > 0 ? 22 : -22,
    rotateX: dir > 0 ? 12 : -12,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
  },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    y: dir > 0 ? -18 : 18,
    rotateX: dir > 0 ? -10 : 10,
    scale: 0.97,
  }),
};

const odometerVariants = {
  enter: (dir: 1 | -1) => ({
    opacity: 0,
    y: dir > 0 ? 12 : -12,
  }),
  center: {
    opacity: 1,
    y: 0,
  },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    y: dir > 0 ? -12 : 12,
  }),
};

export const ProcessTimeline: React.FC = () => {
  const { language } = useLanguage();
  const steps = translations[language].servicesPage.workflow;

  const [scrollIndex, setScrollIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prevActiveRef = useRef(0);

  const activeIndex = hoveredIndex ?? scrollIndex;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 25%', 'end 80%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const cascadeDriftY = useTransform(smoothProgress, [0, 1], [16, -16]);
  const ambientGlowY = useTransform(smoothProgress, [0, 1], ['-10%', '72%']);

  const updateDirection = (nextIdx: number) => {
    if (nextIdx !== prevActiveRef.current) {
      setDirection(nextIdx > prevActiveRef.current ? 1 : -1);
      prevActiveRef.current = nextIdx;
    }
  };

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * steps.length);
    if (idx !== scrollIndex) {
      setScrollIndex(idx);
      setHoveredIndex(null);
      if (hoveredIndex === null) {
        updateDirection(idx);
      }
    }
  });

  const handleHoverStart = (idx: number) => {
    updateDirection(idx);
    setHoveredIndex(idx);
  };

  const handleStepClick = (idx: number) => {
    const bounded = Math.max(0, Math.min(steps.length - 1, idx));
    updateDirection(bounded);
    setScrollIndex(bounded);
    setHoveredIndex(bounded);

    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const scrollSpan = Math.max(1, el.offsetHeight - window.innerHeight * 0.55);
    const targetProgress = (bounded + 0.35) / steps.length;
    window.scrollTo({
      top: absoluteTop + targetProgress * scrollSpan - window.innerHeight * 0.25,
      behavior: 'smooth',
    });
  };

  const indents = [
    'lg:pl-0',
    'lg:pl-12',
    'lg:pl-24',
    'lg:pl-36',
    'lg:pl-48',
    'lg:pl-60',
    'lg:pl-48',
    'lg:pl-36',
  ];

  const activeStep = steps[activeIndex] || steps[0];
  const progressRatio = steps.length > 1 ? activeIndex / (steps.length - 1) : 0;
  const progressPercent = ((activeIndex + 1) / steps.length) * 100;
  const totalTicks = 20;
  const activeTickIndex = Math.round(progressRatio * (totalTicks - 1));
  const stageTags =
    STAGE_TAGS[activeIndex]?.[language] ?? STAGE_TAGS[0].en;

  return (
    <section
      ref={containerRef}
      className="relative bg-[#070b08] text-white lg:min-h-[260vh] overflow-x-clip border-t border-white/5"
    >
      <div className="relative lg:sticky lg:top-0 lg:min-h-screen flex items-center py-24 sm:py-28">
        {/* Scroll-Tracked Traveling Ambient Radial Spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ top: ambientGlowY }}
          className="pointer-events-none absolute left-[12%] h-[360px] w-[min(540px,85vw)] rounded-full bg-emerald-500/[0.06] blur-[120px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1340px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left/Center 8-Step Diagonal Architectural List */}
            <motion.div
              style={{ y: cascadeDriftY }}
              onMouseLeave={() => setHoveredIndex(null)}
              className="lg:col-span-8 space-y-4 sm:space-y-5"
            >
              {steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                const distance = Math.abs(idx - activeIndex);
                const rowOpacity = isActive
                  ? 1
                  : distance === 1
                  ? 0.54
                  : distance === 2
                  ? 0.34
                  : 0.2;

                // Neighboring rows subtly cascade outward away from inactive states
                const waveOffset = isActive ? 18 : distance === 1 ? 7 : 0;

                return (
                  <motion.button
                    key={step.num}
                    type="button"
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => handleHoverStart(idx)}
                    onClick={() => handleStepClick(idx)}
                    className="group relative w-full text-left flex items-center gap-4 sm:gap-10 py-1.5 focus:outline-none"
                  >
                    {/* Left Dash + Number Gutter */}
                    <div className="relative flex items-center gap-3 sm:gap-4 shrink-0 w-12 sm:w-16">
                      <motion.span
                        animate={{
                          width: isActive ? 22 : distance === 1 ? 12 : 8,
                          opacity: isActive ? 1 : 0.28,
                          backgroundColor: isActive ? '#34d399' : '#ffffff',
                        }}
                        transition={SPRING_EASE}
                        className="block h-[1.5px] rounded-full"
                      />
                      <motion.span
                        animate={{
                          opacity: rowOpacity,
                          x: isActive ? 3 : 0,
                          color: isActive ? '#ffffff' : '#6c7771',
                        }}
                        transition={SPRING_EASE}
                        className="text-[22px] sm:text-[26px] font-light tabular-nums"
                      >
                        {step.num}
                      </motion.span>
                    </div>

                    {/* Staggered Kinetic Phase Title + Sliding Focus Glow */}
                    <div className={`relative flex items-center ${indents[idx]}`}>
                      {isActive && (
                        <motion.span
                          layoutId="process-phase-glow"
                          transition={SPRING_EASE}
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-x-6 -inset-y-2 rounded-full bg-emerald-400/10 blur-xl"
                        />
                      )}

                      <div className="relative">
                        <motion.span
                          animate={{
                            x: waveOffset,
                            scale: isActive ? 1.03 : 1,
                            opacity: rowOpacity,
                            color: isActive ? '#ffffff' : '#7b8780',
                            textShadow: isActive
                              ? '0 0 28px rgba(52,211,153,0.28)'
                              : '0 0 0px rgba(0,0,0,0)',
                          }}
                          transition={SPRING_EASE}
                          className="relative inline-block font-sans uppercase origin-left text-[19px] sm:text-[34px] lg:text-[40px] leading-[1.08] tracking-[0.015em]"
                        >
                          {step.title}
                        </motion.span>

                        {/* Kinetic Underline Trace below Active Phase Title */}
                        {isActive && (
                          <motion.span
                            layoutId="process-active-underline"
                            transition={SOFT_SPRING}
                            style={{ x: waveOffset }}
                            aria-hidden="true"
                            className="block mt-1.5 h-[1.5px] w-24 rounded-full bg-gradient-to-r from-emerald-400 via-[#f8f4ee]/80 to-transparent"
                          />
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Right Column: Kinetic Glass Telemetry Card */}
            <div className="lg:col-span-4 lg:pl-2">
              <div
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0e1a13]/85 via-[#090e0b]/95 to-black/95 p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl"
                style={{ perspective: '1000px' }}
              >
                {/* Top Spring-Animated Progress Track + Traveling Shimmer */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-white/5">
                  <motion.div
                    animate={{ width: `${progressPercent}%` }}
                    transition={SOFT_SPRING}
                    className="relative h-full bg-gradient-to-r from-emerald-400/70 via-emerald-300 to-[#f8f4ee] overflow-hidden"
                  >
                    <motion.span
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="block h-full w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                    />
                  </motion.div>
                </div>

                {/* Animated Odometer Step Counter + Active Label */}
                <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em] text-[#8c9690] mb-4 tabular-nums">
                  <div className="inline-flex items-center gap-1.5 overflow-hidden">
                    <Sparkles size={11} className="text-emerald-400 shrink-0" />
                    <div className="relative h-4 w-5 overflow-hidden text-white font-medium">
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.span
                          key={activeIndex}
                          custom={direction}
                          variants={odometerVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0"
                        >
                          0{activeIndex + 1}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <span className="text-white/40">/ 0{steps.length}</span>
                  </div>

                  <span className="truncate text-white/80">{activeStep.title}</span>
                </div>

                {/* Reactive Architectural Ruler Wave */}
                <div
                  className="relative flex items-center justify-between mb-6 py-2 px-1 select-none"
                  aria-hidden="true"
                >
                  {Array.from({ length: totalTicks }).map((_, i) => {
                    const distFromNeedle = Math.abs(i - activeTickIndex);
                    const isNeedle = distFromNeedle === 0;
                    const isNear = distFromNeedle <= 2;

                    return (
                      <motion.span
                        key={i}
                        animate={{
                          height: isNeedle ? 22 : isNear ? 13 : i % 5 === 0 ? 10 : 5,
                          opacity: isNeedle ? 1 : isNear ? 0.68 : i % 5 === 0 ? 0.38 : 0.16,
                          backgroundColor: isNeedle ? '#34d399' : '#ffffff',
                          scaleY: isNeedle ? 1.1 : 1,
                        }}
                        transition={SPRING_EASE}
                        className="block w-[1.5px] rounded-full"
                      />
                    );
                  })}
                </div>

                {/* 3D Flip + Blur Content Transition Stage */}
                <div className="relative min-h-[170px]" style={{ transformStyle: 'preserve-3d' }}>
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={activeStep.num}
                      custom={direction}
                      variants={cardStageVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-300/80 mb-2">
                        {language === 'en' ? 'Phase' : 'Fase'} {activeStep.num} — {activeStep.title}
                      </p>

                      <p className="text-[15px] leading-[1.72] text-[#dce2de] font-light">
                        {activeStep.desc}
                      </p>

                      {/* Staggered Deliverable Chips */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {stageTags.map((tag, tagIdx) => (
                          <motion.span
                            key={tag}
                            initial={{ opacity: 0, y: 8, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                              duration: 0.28,
                              delay: 0.08 + tagIdx * 0.055,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] tracking-[0.04em] text-[#b9c4bd]"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Interactive Bottom Navigation Dots & Arrows */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {steps.map((s, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={s.num}
                          type="button"
                          onClick={() => handleStepClick(idx)}
                          aria-label={`Jump to ${s.title}`}
                          className="p-0.5 focus:outline-none"
                        >
                          <motion.span
                            animate={{
                              width: active ? 18 : 5,
                              backgroundColor: active ? '#34d399' : 'rgba(255,255,255,0.22)',
                            }}
                            transition={SOFT_SPRING}
                            className="block h-1.5 rounded-full"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleStepClick(activeIndex - 1)}
                      disabled={activeIndex === 0}
                      aria-label="Previous phase"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-emerald-400/60 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepClick(activeIndex + 1)}
                      disabled={activeIndex === steps.length - 1}
                      aria-label="Next phase"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-white/75 hover:border-emerald-400/60 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
