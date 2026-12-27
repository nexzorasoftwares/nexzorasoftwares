'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'framer-motion';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

interface ContextVisualMeta {
  image: string;
  matteBg: string;
  titleLight: string;
  titleBold: string;
  titleLightIt: string;
  titleBoldIt: string;
  specs: string;
  metricEn: string;
  metricIt: string;
  ctaEn: string;
  ctaIt: string;
  href: string;
}

const contextVisualMeta: Record<string, ContextVisualMeta> = {
  residential: {
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-saas.jpg',
    matteBg: 'bg-[#0B0B0A]',
    titleLight: 'Custom',
    titleBold: 'websites',
    titleLightIt: 'Siti',
    titleBoldIt: 'web',
    specs: 'NEXT.JS · TYPESCRIPT · EDGE',
    metricEn: 'Sub-100ms Global Response',
    metricIt: 'Risposta Globale Sub-100ms',
    ctaEn: 'EXPLORE WEBSITE WORK',
    ctaIt: 'ESPLORA PROGETTI WEB',
    href: '/projects',
  },
  commercial: {
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-cloud.jpg',
    matteBg: 'bg-[#0B0B0A]',
    titleLight: 'Software',
    titleBold: 'development',
    titleLightIt: 'Sviluppo',
    titleBoldIt: 'software',
    specs: 'ARCHITECTURE · APIS · MICROSERVICES',
    metricEn: '99.99% System Reliability',
    metricIt: 'Affidabilità 99,99%',
    ctaEn: 'EXPLORE SOFTWARE WORK',
    ctaIt: 'ESPLORA PROGETTI SOFTWARE',
    href: '/projects',
  },
  marine: {
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-mobile.jpg',
    matteBg: 'bg-[#0B0B0A]',
    titleLight: 'Mobile',
    titleBold: 'development',
    titleLightIt: 'Sviluppo',
    titleBoldIt: 'mobile',
    specs: 'IOS · ANDROID · REACT NATIVE',
    metricEn: 'Native 60fps Performance',
    metricIt: 'Performance Native 60fps',
    ctaEn: 'EXPLORE MOBILE WORK',
    ctaIt: 'ESPLORA PROGETTI MOBILE',
    href: '/projects',
  },
  'ai-automation': {
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-ai-arch.jpg',
    matteBg: 'bg-[#0B0B0A]',
    titleLight: 'AI &',
    titleBold: 'automation',
    titleLightIt: 'AI &',
    titleBoldIt: 'automazione',
    specs: 'LLM AGENTS · RAG · WORKFLOWS',
    metricEn: 'Sub-Second Agent Inference',
    metricIt: 'Inferenza AI Sub-Secondo',
    ctaEn: 'EXPLORE AI WORK',
    ctaIt: 'ESPLORA PROGETTI AI',
    href: '/projects',
  },
};

function useConvergingArc(targetRef: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 95%', 'center 58%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    mass: 0.65,
    restDelta: 0.0005,
  });

  return {
    left: {
      x: useTransform(smooth, [0, 0.5, 1], [-180, -65, 0]),
      y: useTransform(smooth, [0, 0.5, 1], [18, -26, 0]),
      rotate: useTransform(smooth, [0, 0.5, 1], [-4, -1.5, 0]),
      scale: useTransform(smooth, [0, 1], [0.92, 1]),
      opacity: useTransform(smooth, [0, 0.45, 1], [0.15, 0.85, 1]),
    },
    right: {
      x: useTransform(smooth, [0, 0.5, 1], [180, 65, 0]),
      y: useTransform(smooth, [0, 0.5, 1], [18, -26, 0]),
      rotate: useTransform(smooth, [0, 0.5, 1], [3, 1.2, 0]),
      scale: useTransform(smooth, [0, 1], [0.94, 1]),
      opacity: useTransform(smooth, [0, 0.45, 1], [0.15, 0.85, 1]),
    },
  };
}

export const ContextsShowcase: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].servicesPage;
  const webShowcaseRef = useRef<HTMLDivElement | null>(null);
  const mobileShowcaseRef = useRef<HTMLDivElement | null>(null);
  const aiShowcaseRef = useRef<HTMLDivElement | null>(null);
  const softwareShowcaseRef = useRef<HTMLDivElement | null>(null);
  const splitGridRef = useRef<HTMLDivElement | null>(null);

  const webMotion = useConvergingArc(webShowcaseRef);
  const mobileMotion = useConvergingArc(mobileShowcaseRef);
  const aiMotion = useConvergingArc(aiShowcaseRef);
  const softwareMotion = useConvergingArc(softwareShowcaseRef);

  const { scrollYProgress } = useScroll({
    target: splitGridRef,
    offset: ['start 25%', 'end 82%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.6,
    restDelta: 0.0005,
  });

  // Scroll-scrubbed bottom-to-top curtain wipe percentages for Slide 2, Slide 3, and Slide 4
  const slide2TopPct = useTransform(smoothProgress, [0.12, 0.36], [100, 0]);
  const slide3TopPct = useTransform(smoothProgress, [0.4, 0.64], [100, 0]);
  const slide4TopPct = useTransform(smoothProgress, [0.68, 0.92], [100, 0]);

  const clipSlide2 = useMotionTemplate`inset(${slide2TopPct}% 0px 0px 0px)`;
  const clipSlide3 = useMotionTemplate`inset(${slide3TopPct}% 0px 0px 0px)`;
  const clipSlide4 = useMotionTemplate`inset(${slide4TopPct}% 0px 0px 0px)`;

  const orderedIds = ['residential', 'commercial', 'marine', 'ai-automation'];

  return (
    <>
      {/* Websites & Mobile Apps Showcase (Alternating Split Rows with Converging Arc Motion) */}
      <section className="bg-[#12181D] text-white py-16 sm:py-24 overflow-x-clip">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-20 sm:space-y-28">
          {/* Row 1: Websites Showcase (Image Left + Text Right) */}
          <div
            ref={webShowcaseRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left: Generated Websites Showcase Image */}
            <motion.div
              style={webMotion.left}
              className="lg:col-span-7 will-change-transform"
            >
              <img
                src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/websites-showcase.png"
                alt="Custom websites, SaaS dashboards, and e-commerce platforms built by Nexzora Softwares"
                className="w-full h-auto object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.55)]"
              />
            </motion.div>

            {/* Right: Editorial Text */}
            <motion.div
              style={webMotion.right}
              className="lg:col-span-5 will-change-transform"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00D4FF]">
                {language === 'en' ? 'WEB & DIGITAL PLATFORMS' : 'PIATTAFORME WEB & DIGITALI'}
              </p>

              <h3 className="mt-3 font-sans font-semibold text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.12] tracking-[-0.02em] text-white">
                {language === 'en'
                  ? 'Websites Built to Convert & Scale'
                  : 'Siti Web Progettati per Convertire e Scalare'}
              </h3>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#D0D7DC] font-light">
                {t.atelierBannerText}
              </p>

              <div className="mt-7">
                <Link
                  href="/services/web-development"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#00D4FF] hover:bg-gradient-to-r hover:from-[#008AE6] hover:via-[#014EFC] hover:to-[#A602F5] hover:text-white"
                >
                  <span>
                    {language === 'en' ? 'Explore Web Development' : 'Scopri Sviluppo Web'}
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Row 2: Mobile Apps Showcase (Text Left + Image Right) */}
          <div
            ref={mobileShowcaseRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left: Editorial Text */}
            <motion.div
              style={mobileMotion.left}
              className="lg:col-span-5 order-2 lg:order-1 will-change-transform"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00D4FF]">
                {language === 'en' ? 'MOBILE APPS & NATIVE EXPERIENCES' : 'APP MOBILE & ESPERIENZE NATIVE'}
              </p>

              <h3 className="mt-3 font-sans font-semibold text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.12] tracking-[-0.02em] text-white">
                {language === 'en'
                  ? 'Mobile Apps Engineered for Daily Delight'
                  : 'App Mobile Progettate per l’Uso Quotidiano'}
              </h3>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#D0D7DC] font-light">
                {language === 'en'
                  ? 'From native iOS and Android builds to AI-assisted workflows and real-time fintech dashboards, we craft tactile mobile experiences users love.'
                  : 'Dalle app native iOS e Android ai flussi assistiti da AI e dashboard fintech in tempo reale, realizziamo esperienze mobile fluide e intuitive.'}
              </p>

              <div className="mt-7">
                <Link
                  href="/services/mobile-apps"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#00D4FF] hover:bg-gradient-to-r hover:from-[#008AE6] hover:via-[#014EFC] hover:to-[#A602F5] hover:text-white"
                >
                  <span>
                    {language === 'en' ? 'Explore Mobile Apps' : 'Scopri App Mobile'}
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* Right: Generated Mobile Apps Showcase Image */}
            <motion.div
              style={mobileMotion.right}
              className="lg:col-span-7 order-1 lg:order-2 flex justify-center will-change-transform"
            >
              <img
                src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/mobile-apps-showcase.png"
                alt="Custom iOS, Android, fintech, e-commerce, and AI mobile apps built by Nexzora Softwares"
                className="w-full max-w-[540px] h-auto object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          </div>

          {/* Row 3: AI & Automation Showcase (Image Left + Text Right) */}
          <div
            ref={aiShowcaseRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left: Generated AI & Automation Showcase Image */}
            <motion.div
              style={aiMotion.left}
              className="lg:col-span-7 will-change-transform"
            >
              <img
                src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/ai-automation-showcase.png"
                alt="AI workflow pipelines, LLM routers, and real-time agent telemetry built by Nexzora Softwares"
                className="w-full h-auto object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.55)]"
              />
            </motion.div>

            {/* Right: Editorial Text */}
            <motion.div
              style={aiMotion.right}
              className="lg:col-span-5 will-change-transform"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00D4FF]">
                {language === 'en' ? 'AI & INTELLIGENT AUTOMATION' : 'AI & AUTOMAZIONE INTELLIGENTE'}
              </p>

              <h3 className="mt-3 font-sans font-semibold text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.12] tracking-[-0.02em] text-white">
                {language === 'en'
                  ? 'AI Systems Engineered for Real Operations'
                  : 'Sistemi AI Progettati per Operazioni Reali'}
              </h3>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#D0D7DC] font-light">
                {language === 'en'
                  ? 'We integrate production LLM pipelines, smart workflow routing, and real-time telemetry to automate complex operations with measurable accuracy.'
                  : 'Integriamo pipeline LLM in produzione, routing intelligente dei flussi e telemetria in tempo reale per automatizzare processi complessi con precisione misurabile.'}
              </p>

              <div className="mt-7">
                <Link
                  href="/services/ai-automation"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#00D4FF] hover:bg-gradient-to-r hover:from-[#008AE6] hover:via-[#014EFC] hover:to-[#A602F5] hover:text-white"
                >
                  <span>
                    {language === 'en' ? 'Explore AI & Automation' : 'Scopri AI & Automazione'}
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Row 4: Custom Software Development Showcase (Text Left + Image Right) */}
          <div
            ref={softwareShowcaseRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left: Editorial Text */}
            <motion.div
              style={softwareMotion.left}
              className="lg:col-span-5 order-2 lg:order-1 will-change-transform"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#00D4FF]">
                {language === 'en' ? 'CUSTOM SOFTWARE & CLOUD' : 'SOFTWARE SU MISURA & CLOUD'}
              </p>

              <h3 className="mt-3 font-sans font-semibold text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.12] tracking-[-0.02em] text-white">
                {language === 'en'
                  ? 'Resilient Software Architecture Built to Last'
                  : 'Architetture Software Solide Progettate per Durare'}
              </h3>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#D0D7DC] font-light">
                {language === 'en'
                  ? 'From modular microservices and enterprise ERPs to automated CI/CD release pipelines, we engineer mission-critical systems for 99.99% reliability.'
                  : 'Dai microservizi modulari ed ERP aziendali alle pipeline CI/CD automatizzate, progettiamo sistemi mission-critical con affidabilità al 99,99%.'}
              </p>

              <div className="mt-7">
                <Link
                  href="/services/software-development"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-[#00D4FF] hover:bg-gradient-to-r hover:from-[#008AE6] hover:via-[#014EFC] hover:to-[#A602F5] hover:text-white"
                >
                  <span>
                    {language === 'en'
                      ? 'Explore Software Development'
                      : 'Scopri Sviluppo Software'}
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* Right: Generated Software Development Showcase Image */}
            <motion.div
              style={softwareMotion.right}
              className="lg:col-span-7 order-1 lg:order-2 will-change-transform"
            >
              <img
                src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/software-dev-showcase.png"
                alt="Custom software architecture, microservices, and CI/CD pipelines built by Nexzora Softwares"
                className="w-full h-auto object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Arch-Framed Split Editorial Showcase with Scroll Curtain Wipe */}
      <section className="bg-[#FAF7F3] text-[#141210] py-20 sm:py-28 overflow-x-clip">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          {/* Editorial Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-12 sm:pb-16">
            <div className="lg:col-span-7">
              <h2 className="font-sans text-[36px] sm:text-[50px] lg:text-[58px] leading-[1.03] tracking-[-0.025em] text-[#0B0B0A]">
                <span className="font-light">{t.contextsTitle1} </span>
                <span className="font-extrabold block sm:inline">{t.contextsTitle2}</span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#3D3F42]">
                {language === 'en'
                  ? 'Platforms engineered from first principles, built in dedicated senior pods for speed, clarity, and scale.'
                  : 'Piattaforme progettate da zero, realizzate da team senior dedicati per velocità, chiarezza e scalabilità.'}
              </p>
            </div>
          </div>

          {/* Sticky Left Arch Curtain-Wipe Frame + Scrollable Right Platform Rows */}
          <div
            ref={splitGridRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* Left Pinned Arch Showcase Card (Desktop only) */}
            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24">
              <div className="relative mx-auto lg:mx-0 aspect-[4/3.65] w-full max-w-[520px] overflow-hidden rounded-[28px] shadow-[0_22px_55px_rgba(24,14,16,0.12)]">
                {orderedIds.map((id, idx) => {
                  const meta = contextVisualMeta[id];
                  const style =
                    idx === 1
                      ? { clipPath: clipSlide2 }
                      : idx === 2
                      ? { clipPath: clipSlide3 }
                      : idx === 3
                      ? { clipPath: clipSlide4 }
                      : undefined;

                  return (
                    <motion.div
                      key={id}
                      style={{
                        ...(style ?? {}),
                        zIndex: 10 + idx * 10,
                      }}
                      className={`absolute inset-0 ${meta.matteBg} px-10 sm:px-14 pt-10 sm:pt-12 flex items-end justify-center`}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-t-full bg-[#141210] ring-1 ring-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
                        <img
                          src={meta.image}
                          alt={id}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Scrollable Platform Rows */}
            <div className="lg:col-span-6 divide-y divide-[#dfd6cb] lg:pb-24">
              {t.contexts.map((ctx) => {
                const meta = contextVisualMeta[ctx.id] || contextVisualMeta.residential;
                return (
                  <div key={ctx.id} className="py-14 sm:py-20 first:pt-4 border-t border-[#dfd6cb] first:border-t">
                    <h3 className="font-sans text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.08] tracking-[-0.02em] text-[#0B0B0A]">
                      <span className="font-light">
                        {language === 'en' ? meta.titleLight : meta.titleLightIt}{' '}
                      </span>
                      <span className="font-extrabold">
                        {language === 'en' ? meta.titleBold : meta.titleBoldIt}
                      </span>
                    </h3>

                    <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5A5D62]">
                      {meta.specs}
                    </p>

                    <p className="mt-5 max-w-[480px] text-[15px] leading-[1.65] text-[#2E3033]">
                      {ctx.desc}
                    </p>

                    <p className="mt-5 text-[18px] font-light text-[#0B0B0A]">
                      {language === 'en' ? meta.metricEn : meta.metricIt}
                    </p>

                    <div className="mt-5">
                      <Link
                        href={meta.href}
                        className="inline-flex items-center justify-center rounded-full bg-[#0B0B0A] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-all duration-300 hover:bg-[#242321] hover:scale-[1.02]"
                      >
                        {language === 'en' ? meta.ctaEn : meta.ctaIt}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
