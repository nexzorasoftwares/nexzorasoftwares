'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export const CaseHighlightSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.75,
    restDelta: 0.0005,
  });

  // Left column stays crystal-clear at rest, then glides & softens smoothly as image expands full-bleed
  const leftOpacity = useTransform(smoothProgress, [0, 0.28, 0.48], [1, 1, 0]);
  const leftY = useTransform(smoothProgress, [0.28, 0.48], [0, -26]);
  const leftScale = useTransform(smoothProgress, [0.28, 0.48], [1, 0.96]);

  // Right photo expands from split card into full-bleed viewport
  const topInset = useTransform(smoothProgress, [0.28, 0.68], ['13%', '0%']);
  const bottomInset = useTransform(smoothProgress, [0.28, 0.68], ['13%', '0%']);
  const leftInset = useTransform(smoothProgress, [0.28, 0.68], ['49%', '0%']);
  const rightInset = useTransform(smoothProgress, [0.28, 0.68], ['4%', '0%']);
  const frameRadius = useTransform(smoothProgress, [0.28, 0.68], [16, 0]);
  const imgScale = useTransform(smoothProgress, [0.28, 0.85], [1.06, 1]);

  // Bottom dark gradient + bold white stat appear once full-bleed
  const scrimOpacity = useTransform(smoothProgress, [0.55, 0.76], [0, 1]);
  const statOpacity = useTransform(smoothProgress, [0.64, 0.84], [0, 1]);
  const statY = useTransform(smoothProgress, [0.64, 0.84], [32, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F4F3EE] text-[#2B2A27] md:min-h-[260vh] border-t border-[#e7e4dc] overflow-x-clip"
    >
      {/* Desktop: Scroll-Driven Split-to-Full-Bleed Sticky Experience */}
      <div className="hidden md:block md:sticky md:top-0 md:h-screen w-full overflow-hidden">
        <div className="relative h-full w-full">
          {/* Left Editorial Summary Column */}
          <motion.div
            style={{ opacity: leftOpacity, y: leftY, scale: leftScale }}
            className="absolute left-[4%] top-[13%] z-10 w-[41%] max-w-[540px] pr-6 origin-left will-change-transform"
          >
            {/* Case Study Eyebrow Tag */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 mb-5"
            >
              <span className="h-2 w-2 rounded-full bg-[#6E0916]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5c5952]">
                {language === 'en'
                  ? 'Featured Case Study · Nexus Cloud OS'
                  : 'Caso Studio · Nexus Cloud OS'}
              </span>
            </motion.div>

            {/* Staggered Expressive Headline */}
            <h2 className="font-sans text-[42px] lg:text-[54px] xl:text-[62px] leading-[1.03] tracking-[-0.025em] text-[#1E1D1A]">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="block font-bold"
              >
                {language === 'en' ? '64% faster' : '64% più veloce'}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.13, ease: [0.22, 1, 0.36, 1] }}
                className="block font-light italic text-[#3F3D38]"
              >
                {language === 'en' ? 'in twelve weeks,' : 'in dodici settimane,'}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.21, ease: [0.22, 1, 0.36, 1] }}
                className="block font-light italic text-[#3F3D38]"
              >
                {language === 'en' ? 'cloud native.' : 'tutto cloud-native.'}
              </motion.span>
            </h2>

            {/* Copy + Subtle Key Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mt-5 max-w-[450px] text-[15.5px] lg:text-[16.5px] leading-[1.65] text-[#55524C]">
                {language === 'en'
                  ? 'For Nexus Analytics, we architected the multi-tenant telemetry engine, Next.js workspace, and edge APIs—cutting query latency by 64% in one quarter.'
                  : 'Per Nexus Analytics abbiamo progettato il motore di telemetria multi-tenant, il workspace Next.js e le API edge, riducendo la latenza del 64%.'}
              </p>

              <div className="mt-6 pt-5 border-t border-[#dedad0] grid grid-cols-2 gap-6 max-w-[420px]">
                <div>
                  <p className="text-[22px] lg:text-[26px] font-bold tracking-[-0.02em] text-[#1E1D1A]">
                    1.2M+
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#6E6C66]">
                    {language === 'en' ? 'Events / Second' : 'Eventi / Secondo'}
                  </p>
                </div>
                <div>
                  <p className="text-[22px] lg:text-[26px] font-bold tracking-[-0.02em] text-[#1E1D1A]">
                    99.99%
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#6E6C66]">
                    {language === 'en' ? 'Multi-Region SLA' : 'SLA Multi-Regione'}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  href="/projects/nexus-cloud-os"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#1E1D1A] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F7F5F0] shadow-[0_10px_24px_rgba(20,18,14,0.16)] transition-all duration-300 hover:bg-[#6E0916] hover:scale-[1.02]"
                >
                  <span>{language === 'en' ? 'View Case Study' : 'Scopri il Caso Studio'}</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* Expanding Right Case-Study Media Frame */}
          <motion.div
            style={{
              top: topInset,
              bottom: bottomInset,
              left: leftInset,
              right: rightInset,
              borderRadius: frameRadius,
            }}
            className="absolute z-20 overflow-hidden bg-[#141210] shadow-[0_24px_60px_rgba(20,18,14,0.16)]"
          >
            <motion.img
              src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-saas.jpg"
              alt="Nexus Cloud OS Case Study"
              style={{ scale: imgScale }}
              className="h-full w-full object-cover object-center will-change-transform"
            />

            {/* Full-Bleed Contrast Scrim */}
            <motion.div
              style={{ opacity: scrimOpacity }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
            />

            {/* Full-Bleed Monumental Stat Reveal */}
            <motion.div
              style={{ opacity: statOpacity, y: statY }}
              className="pointer-events-none absolute inset-x-0 bottom-0 px-[4%] pb-10 sm:pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-4 text-white"
            >
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <span className="font-sans font-bold text-[58px] lg:text-[96px] xl:text-[112px] leading-[0.9] tracking-[-0.03em]">
                  {language === 'en' ? '64% faster' : '-64% latenza'}
                </span>
                <span className="text-[14px] lg:text-[16px] font-light text-white/90">
                  {language === 'en'
                    ? 'Delivered in 12 weeks. Multi-Region SaaS. Nexus Cloud OS.'
                    : 'Consegnato in 12 settimane. SaaS Multi-Regione. Nexus Cloud OS.'}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Clean Layout */}
      <div className="md:hidden px-5 py-16 space-y-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5c5952] mb-3">
            {language === 'en' ? 'Featured Case Study' : 'Caso Studio'}
          </p>
          <h2 className="font-sans text-[36px] leading-[1.05] tracking-[-0.02em] text-[#1E1D1A]">
            <span className="block font-bold">
              {language === 'en' ? '64% faster' : '64% più veloce'}
            </span>
            <span className="block font-light italic text-[#3F3D38]">
              {language === 'en' ? 'in twelve weeks, cloud native.' : 'in dodici settimane.'}
            </span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#55524C]">
            {language === 'en'
              ? 'For Nexus Analytics, we architected the multi-tenant telemetry engine and Next.js workspace, cutting query latency by 64%.'
              : 'Per Nexus Analytics abbiamo progettato il motore di telemetria multi-tenant riducendo la latenza del 64%.'}
          </p>
          <div className="mt-6">
            <Link
              href="/projects/nexus-cloud-os"
              className="inline-flex items-center gap-2 rounded-full bg-[#1E1D1A] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#F7F5F0]"
            >
              <span>{language === 'en' ? 'View Case Study' : 'Scopri il Caso Studio'}</span>
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-[#141210]">
          <img
            src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-saas.jpg"
            alt="Nexus Cloud OS Case Study"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="font-sans font-bold text-[34px] leading-none">64% faster</p>
            <p className="mt-1 text-[12.5px] text-white/85">Nexus Cloud OS · Multi-Region SaaS</p>
          </div>
        </div>
      </div>
    </section>
  );
};
