'use client';

import React, { useRef } from 'react';
import { motion, type MotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { Compass, Layers, Code2, Rocket, type LucideIcon } from 'lucide-react';

interface WorkflowStep {
  step: string;
  titleEn: string;
  titleIt: string;
  descEn: string;
  descIt: string;
}

interface DeliveryProcessFlowProps {
  workflow: WorkflowStep[];
  language: 'en' | 'it';
}

const STEP_ICONS: LucideIcon[] = [Compass, Layers, Code2, Rocket];

const DESKTOP_POSITIONS = [
  'left-0 top-0',
  'left-[34%] top-[176px]',
  'left-[71.5%] top-[346px]',
  'left-[14%] top-[492px]',
];

interface StageCardProps {
  wf: WorkflowStep;
  idx: number;
  language: 'en' | 'it';
  progress: MotionValue<number>;
  positionClass: string;
}

const DesktopStageCard: React.FC<StageCardProps> = ({
  wf,
  idx,
  language,
  progress,
  positionClass,
}) => {
  const Icon = STEP_ICONS[idx] || Rocket;
  const start = idx * 0.22;
  const end = Math.min(1, start + 0.22);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [26, 0]);
  const scale = useTransform(progress, [start, end], [0.95, 1]);

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`absolute ${positionClass} w-[28.5%] will-change-transform`}
    >
      <div className="group relative rounded-2xl border border-white/[0.12] bg-[#111513]/95 p-5 xl:p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.48)] transition-colors duration-300 hover:border-[#00D4FF]/55">
        {/* Subtle top rim highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <div className="flex items-center justify-between gap-3 mb-3.5">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] px-3 py-1 font-sans tabular-nums text-[11px] font-bold text-white shadow-[0_4px_14px_rgba(1,78,252,0.35)]">
            {wf.step}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#00D4FF] transition-transform duration-300 group-hover:scale-105">
            <Icon className="h-4 w-4" strokeWidth={1.8} />
          </span>
        </div>

        <h3 className="text-[16.5px] xl:text-[17.5px] font-semibold tracking-[-0.01em] text-white">
          {language === 'en' ? wf.titleEn : wf.titleIt}
        </h3>

        <p className="mt-2 text-[13px] xl:text-[13.5px] leading-[1.6] text-[#A8B0AC] font-light">
          {language === 'en' ? wf.descEn : wf.descIt}
        </p>
      </div>
    </motion.div>
  );
};

export const DeliveryProcessFlow: React.FC<DeliveryProcessFlowProps> = ({
  workflow,
  language,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 20,
    mass: 0.65,
    restDelta: 0.0005,
  });

  // Curved path draw-on timings between stages
  const curve1Len = useTransform(smoothProgress, [0.14, 0.36], [0, 1]);
  const curve2Len = useTransform(smoothProgress, [0.38, 0.6], [0, 1]);
  const curve3Len = useTransform(smoothProgress, [0.62, 0.86], [0, 1]);

  const arrow1Opacity = useTransform(smoothProgress, [0.31, 0.37], [0, 1]);
  const arrow2Opacity = useTransform(smoothProgress, [0.55, 0.61], [0, 1]);
  const arrow3Opacity = useTransform(smoothProgress, [0.81, 0.87], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080A09] text-white py-20 sm:py-28 border-y border-white/[0.08] overflow-x-clip"
    >
      {/* Ambient Dark Editorial Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 45%, rgba(1,78,252,0.10) 0%, rgba(166,2,245,0.12) 45%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mb-14 sm:mb-16 max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#00D4FF] mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
            <span>{language === 'en' ? 'DELIVERY PROCESS' : 'PROCESSO DI SVILUPPO'}</span>
          </p>
          <h2 className="font-sans font-semibold text-[30px] sm:text-[40px] lg:text-[44px] leading-[1.08] tracking-[-0.025em] text-white">
            {language === 'en' ? 'How we build & ship' : 'Come progettiamo e rilasciamo'}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#9FA8A3] font-light">
            {language === 'en'
              ? 'Every release follows a transparent, milestone-driven path from initial wireframes to global launch.'
              : 'Ogni rilascio segue un percorso trasparente per milestone, dai primi wireframe al lancio globale.'}
          </p>
        </div>

        {/* Desktop: Scroll-Drawn Curved Cascade Flow */}
        <div className="hidden lg:block relative h-[680px] w-full">
          {/* Curved Bezier Connector SVG */}
          <svg
            viewBox="0 0 1200 680"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="flowPathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#014EFC" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#C602FC" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* Faint guide tracks */}
            <path
              d="M 344 86 C 470 86, 560 95, 560 170"
              stroke="white"
              strokeOpacity="0.08"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M 580 352 C 580 426, 680 432, 852 432"
              stroke="white"
              strokeOpacity="0.08"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M 1025 522 C 980 618, 760 605, 516 582"
              stroke="white"
              strokeOpacity="0.08"
              strokeWidth="2"
              strokeDasharray="6 6"
            />

            {/* Animated Curve 1: 01 -> 02 */}
            <motion.path
              d="M 344 86 C 470 86, 560 95, 560 170"
              pathLength={1}
              style={{ pathLength: curve1Len }}
              stroke="url(#flowPathGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.path
              d="M 553 160 L 560 171 L 567 160"
              style={{ opacity: arrow1Opacity }}
              stroke="#00D4FF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Animated Curve 2: 02 -> 03 */}
            <motion.path
              d="M 580 352 C 580 426, 680 432, 852 432"
              pathLength={1}
              style={{ pathLength: curve2Len }}
              stroke="url(#flowPathGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.path
              d="M 842 425 L 853 432 L 842 439"
              style={{ opacity: arrow2Opacity }}
              stroke="#014EFC"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Animated Curve 3: 03 -> 04 */}
            <motion.path
              d="M 1025 522 C 980 618, 760 605, 516 582"
              pathLength={1}
              style={{ pathLength: curve3Len }}
              stroke="url(#flowPathGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <motion.path
              d="M 526 575 L 515 582 L 526 589"
              style={{ opacity: arrow3Opacity }}
              stroke="#C602FC"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* 4 Scroll-Revealed Stage Cards */}
          {workflow.slice(0, 4).map((wf, idx) => (
            <DesktopStageCard
              key={wf.step}
              wf={wf}
              idx={idx}
              language={language}
              progress={smoothProgress}
              positionClass={DESKTOP_POSITIONS[idx] || DESKTOP_POSITIONS[0]}
            />
          ))}
        </div>

        {/* Mobile / Tablet: Clean Vertical Staggered Timeline */}
        <div className="lg:hidden relative pl-7 space-y-6 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#00D4FF] before:via-[#014EFC] before:to-transparent">
          {workflow.map((wf, idx) => {
            const Icon = STEP_ICONS[idx] || Rocket;
            return (
              <motion.div
                key={wf.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative rounded-2xl border border-white/[0.12] bg-[#111513]/95 p-5"
              >
                <span className="absolute -left-[25px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#080A09] bg-[#00D4FF]" />
                <div className="flex items-center justify-between mb-3">
                  <span className="rounded-full bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] px-2.5 py-0.5 font-sans tabular-nums text-[11px] font-bold text-white">
                    {wf.step}
                  </span>
                  <Icon className="h-4 w-4 text-[#00D4FF]" strokeWidth={1.8} />
                </div>
                <h3 className="text-[16.5px] font-semibold text-white">
                  {language === 'en' ? wf.titleEn : wf.titleIt}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#A8B0AC] font-light">
                  {language === 'en' ? wf.descEn : wf.descIt}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
