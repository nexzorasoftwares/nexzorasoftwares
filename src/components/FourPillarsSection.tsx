'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

interface PillarCard {
  letter: string;
  tag: string;
  titleEn: string;
  titleIt: string;
  metaEn: string;
  metaIt: string;
  descEn: string;
  descIt: string;
  href: string;
  bgClass: string;
  textClass: string;
  mutedClass: string;
  borderClass: string;
  offsetClass: string;
  parallaxRange: [number, number];
}

const PILLAR_CARDS: PillarCard[] = [
  {
    letter: 'W',
    tag: 'NEXZORA SOFTWARES',
    titleEn: 'Web, SaaS & E-Commerce',
    titleIt: 'Web, SaaS & E-Commerce',
    metaEn: 'WEBSITES · STORES · SAAS APPS',
    metaIt: 'SITI WEB · STORE · SAAS APPS',
    descEn:
      'Custom websites, high-converting e-commerce stores, and scalable SaaS platforms built for speed and growth.',
    descIt:
      'Siti web su misura, store e-commerce ad alta conversione e piattaforme SaaS scalabili pensate per crescere.',
    href: '/services',
    bgClass: 'bg-white',
    textClass: 'text-[#0B0B0A]',
    mutedClass: 'text-[#0B0B0A]/75',
    borderClass: 'border-[#e5e2dc]',
    offsetClass: 'lg:mt-0',
    parallaxRange: [18, -14],
  },
  {
    letter: 'A',
    tag: 'NEXZORA SOFTWARES',
    titleEn: 'Apps & Custom Software',
    titleIt: 'App & Software Su Misura',
    metaEn: 'IOS · ANDROID · WEB PORTALS',
    metaIt: 'IOS · ANDROID · PORTALI WEB',
    descEn:
      'Native and cross-platform mobile apps, client portals, and tailored business tools engineered around your workflow.',
    descIt:
      'App mobile native e cross-platform, portali clienti e software aziendali progettati sui vostri flussi.',
    href: '/projects',
    bgClass: 'bg-[#0B0B0A]',
    textClass: 'text-[#FAF5F0]',
    mutedClass: 'text-[#FAF5F0]/80',
    borderClass: 'border-[#1f1f1f]',
    offsetClass: 'lg:mt-16',
    parallaxRange: [38, -26],
  },
  {
    letter: 'C',
    tag: 'NEXZORA SOFTWARES',
    titleEn: 'Cloud & Applied AI',
    titleIt: 'Cloud & AI Applicata',
    metaEn: 'AWS · APIS · AI AUTOMATION',
    metaIt: 'AWS · API · AUTOMAZIONE AI',
    descEn:
      'Resilient cloud backends, payment & ERP integrations, and practical AI agents built for everyday reliability.',
    descIt:
      'Backend cloud resilienti, integrazioni pagamenti/ERP e agenti AI pratici progettati per la massima affidabilità.',
    href: '/projects',
    bgClass: 'bg-[#C4D9EA]',
    textClass: 'text-[#0B0B0A]',
    mutedClass: 'text-[#0B0B0A]/75',
    borderClass: 'border-[#b3cce0]',
    offsetClass: 'lg:mt-4',
    parallaxRange: [22, -16],
  },
  {
    letter: 'P',
    tag: 'NEXZORA SOFTWARES',
    titleEn: 'Product Design & Ops',
    titleIt: 'Design di Prodotto & Ops',
    metaEn: 'UI/UX · QA TESTING · 24/7',
    metaIt: 'UI/UX · QA TESTING · 24/7',
    descEn:
      'Modern UI/UX design systems, automated testing, and ongoing support from first launch through long-term scale.',
    descIt:
      'Design system moderni, test automatizzati e supporto continuo dal lancio fino alla crescita su scala.',
    href: '/about',
    bgClass: 'bg-[#F3EFE6]',
    textClass: 'text-[#0B0B0A]',
    mutedClass: 'text-[#0B0B0A]/75',
    borderClass: 'border-[#e3dccf]',
    offsetClass: 'lg:mt-12',
    parallaxRange: [32, -20],
  },
];

interface PillarCardColumnProps {
  card: PillarCard;
  idx: number;
  language: 'en' | 'it';
  isDesktop: boolean;
  smoothProgress: MotionValue<number>;
}

const PillarCardColumn: React.FC<PillarCardColumnProps> = ({
  card,
  idx,
  language,
  isDesktop,
  smoothProgress,
}) => {
  const y = useTransform(
    smoothProgress,
    [0, 1],
    isDesktop ? card.parallaxRange : [0, 0]
  );

  return (
    <motion.div style={{ y }} className={card.offsetClass}>
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.75,
          delay: idx * 0.09,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Link
          href={card.href}
          className={`group flex flex-col justify-between rounded-[22px] border ${card.borderClass} ${card.bgClass} ${card.textClass} min-h-[290px] sm:min-h-[420px] p-6 sm:p-7 shadow-[0_14px_34px_rgba(24,14,16,0.06)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2`}
        >
          {/* Oversized Monogram Letter + Micro Brand Tag */}
          <div className="flex items-start justify-between gap-2">
            <span className="font-sans font-extrabold text-[104px] sm:text-[124px] leading-[0.82] tracking-[-0.04em] select-none transition-transform duration-500 group-hover:scale-[1.03]">
              {card.letter}
            </span>
            <span
              className={`pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] ${card.mutedClass}`}
            >
              {card.tag}
            </span>
          </div>

          {/* Bottom Editorial Details */}
          <div className="mt-10 pt-4">
            <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.015em] leading-[1.2]">
              {language === 'en' ? card.titleEn : card.titleIt}
            </h3>
            <p
              className={`mt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.15em] ${card.mutedClass}`}
            >
              {language === 'en' ? card.metaEn : card.metaIt}
            </p>
            <p className={`mt-3 text-[13.5px] sm:text-[14px] leading-[1.55] ${card.mutedClass}`}>
              {language === 'en' ? card.descEn : card.descIt}
            </p>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export const FourPillarsSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 1024);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.5,
  });

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#FBF9F6] text-[#0B0B0A] py-24 sm:py-32 border-t border-[#efe9e0] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Asymmetric Editorial Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="font-sans font-bold text-[42px] sm:text-[56px] lg:text-[64px] leading-[1.02] tracking-[-0.025em] text-[#0B0B0A]">
              <span className="block">
                {language === 'en' ? 'Four pillars,' : 'Quattro pilastri,'}
              </span>
              <span className="block font-normal italic text-[#1C1B1A]">
                {language === 'en' ? 'one house' : 'una sola casa'}
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:col-start-8 lg:pt-3"
          >
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#2E2D2B]">
              {language === 'en'
                ? 'From custom websites and e-commerce stores to mobile apps, SaaS platforms, and AI systems—one senior team handles design, engineering, and launch without friction.'
                : 'Dai siti web ed e-commerce alle app mobile, piattaforme SaaS e sistemi AI: un unico team senior gestisce design, sviluppo e rilascio senza attriti.'}
            </p>
          </motion.div>
        </div>

        {/* 4-Column Staggered Editorial Monogram Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-start pb-6">
          {PILLAR_CARDS.map((card, idx) => (
            <PillarCardColumn
              key={card.letter}
              card={card}
              idx={idx}
              language={language}
              isDesktop={isDesktop}
              smoothProgress={smoothProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
