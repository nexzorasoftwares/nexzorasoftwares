'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

export const ServicesHeroReveal: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].servicesPage;

  const heroCopy = (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-[440px]"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B0B0A]/65">
        {t.eyebrow}
      </p>

      <h1 className="mt-3 font-sans font-bold uppercase text-[30px] sm:text-[40px] lg:text-[44px] leading-[1.06] tracking-[-0.025em] text-[#0B0B0A]">
        {t.title}
      </h1>

      <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#2B2D30] font-normal">
        {t.intro}
      </p>

      <div className="mt-6">
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B0B0A] px-6 py-3 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#F5EFE6] transition-all duration-300 hover:bg-[#1E1C18] hover:scale-[1.02] shadow-[0_10px_24px_rgba(11,11,10,0.16)]"
        >
          <span>{language === 'en' ? 'Start a Project' : 'Inizia un Progetto'}</span>
        </Link>
      </div>
    </motion.div>
  );

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Hero Image Stage */}
      <div className="relative h-[480px] sm:h-[80vh] lg:h-screen w-full overflow-hidden flex items-center">
        <motion.div
          initial={{ scale: 1.03, opacity: 0.92 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/services-hero.jpg"
            alt="Nexzora Softwares software engineering capabilities"
            className="h-full w-full object-cover object-[75%_top] sm:object-right-top"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 36%, rgba(6,9,8,0.32) 48%, rgba(6,9,8,0.46) 72%, rgba(6,9,8,0.52) 100%)',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-14 sm:h-24 bg-gradient-to-t from-white via-white/65 to-transparent"
        />

        {/* Tablet & Desktop: Overlay Text on Left */}
        <div className="relative z-10 mx-auto hidden sm:flex h-full w-full max-w-[1320px] items-center px-8 pt-20 pb-8">
          {heroCopy}
        </div>
      </div>
    </section>
  );
};
