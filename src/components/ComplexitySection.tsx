'use client';

import React, { useId, useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

interface StepCardProps {
  num: string;
  title: string;
  desc: string;
  index: number;
  offsetClass: string;
  progress: MotionValue<number>;
}

const ComplexityStepCard: React.FC<StepCardProps> = ({
  num,
  title,
  desc,
  index,
  offsetClass,
  progress,
}) => {
  const gradId = useId();

  // Sequential scroll windows across 4 steps
  const start = 0.04 + index * 0.21;
  const end = start + 0.19;

  const cardOpacity = useTransform(progress, [start, end], [0, 1]);
  const cardY = useTransform(progress, [start, end], [24, 0]);
  const strokeOffset = useTransform(progress, [start + 0.02, end + 0.04], [1, 0]);
  const fullBoxOpacity = useTransform(progress, [start + 0.05, end + 0.05], [0, 1]);

  return (
    <motion.div
      style={{ opacity: cardOpacity, y: cardY }}
      className={`${offsetClass} group relative rounded-xl p-6 sm:p-7 transition-colors duration-500 will-change-transform`}
    >
      {/* Subtle Nexzora blue-violet translucent card glass */}
      <motion.div
        style={{ opacity: fullBoxOpacity }}
        className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-[#0A1633]/70 via-[#070C1C]/50 to-[#140724]/30 border border-[#00D4FF]/15 group-hover:border-[#00D4FF]/45 transition-colors duration-500 shadow-[0_18px_45px_rgba(1,78,252,0.12)]"
      />

      {/* Signature Left + Bottom-Left Rounded L-Stroke Architectural Trace */}
      <svg
        viewBox="0 0 320 210"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
            <stop offset="28%" stopColor="#00D4FF" stopOpacity="0.85" />
            <stop offset="62%" stopColor="#014EFC" stopOpacity="0.85" />
            <stop offset="88%" stopColor="#C602FC" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#C602FC" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 1 26 L 1 196 Q 1 209 14 209 L 295 209"
          pathLength={1}
          strokeDasharray="1"
          style={{ strokeDashoffset: strokeOffset }}
          stroke={`url(#${gradId})`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Card Typography */}
      <div className="relative z-10 flex items-start gap-3 text-[18px] sm:text-[19px] font-medium text-white leading-[1.3]">
        <span className="text-[#00D4FF] font-semibold tabular-nums pt-[1px]">{num}</span>
        <h3>{title}</h3>
      </div>

      <p className="relative z-10 mt-4 text-[15.5px] sm:text-[16px] leading-[1.6] text-[#A8B4CA] group-hover:text-[#D9E5F8] transition-colors duration-300">
        {desc}
      </p>
    </motion.div>
  );
};

export const ComplexitySection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].complexity;
  const offsets = ['lg:mt-0', 'lg:mt-[76px]', 'lg:mt-[152px]', 'lg:mt-[228px]'];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 88%'],
  });

  return (
    <section
      ref={containerRef}
      className="emerald-satin-bg text-white border-t border-white/5 lg:min-h-[165vh] overflow-x-clip"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center py-24 sm:py-28">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans uppercase text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.05] tracking-[0.015em] mb-12 lg:mb-10"
          >
            <span className="block">{t.headingLine1}</span>
            <span className="block">{t.headingLine2}</span>
          </motion.h2>

          {/* Desktop Scroll-Synced Staircase */}
          <div className="hidden lg:grid grid-cols-4 gap-5 items-start">
            {t.steps.map((step, idx) => (
              <ComplexityStepCard
                key={step.num}
                num={step.num}
                title={step.title}
                desc={step.desc}
                index={idx}
                offsetClass={offsets[idx]}
                progress={scrollYProgress}
              />
            ))}
          </div>

          {/* Mobile / Tablet Clean Staggered Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
            {t.steps.map((step, idx) => (
              <motion.div
                key={`mobile-${step.num}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative rounded-xl border border-[#00D4FF]/20 bg-gradient-to-br from-[#0A1633]/75 via-[#070C1C]/55 to-[#140724]/35 p-6"
              >
                <div className="flex items-start gap-3 text-[18px] sm:text-[19px] font-medium text-white leading-[1.3]">
                  <span className="text-[#00D4FF] font-semibold tabular-nums">{step.num}</span>
                  <h3>{step.title}</h3>
                </div>
                <p className="mt-3.5 text-[15.5px] sm:text-[16px] leading-[1.6] text-[#A8B4CA]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
