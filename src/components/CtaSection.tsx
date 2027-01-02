'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

export const CtaSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].cta;

  return (
    <section className="relative overflow-hidden bg-white border-t border-[#E5E5E5] py-28 sm:py-36 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-4xl px-6 flex flex-col items-center"
      >
        <div className="mb-6">
          <img
            src="/images/nexzora-logo-dark.png"
            alt="Nexzora"
            loading="lazy"
            decoding="async"
            className="h-14 sm:h-16 w-auto object-contain opacity-95"
          />
        </div>

        <h2 className="font-sans uppercase text-[34px] sm:text-[48px] lg:text-[58px] leading-[1.04] tracking-[0.02em] text-[#0B0B0A]">
          <span className="block">{t.headingLine1}</span>
          <span className="block">{t.headingLine2}</span>
        </h2>

        <div className="mt-9">
          <Link
            href="/contact"
            className="inline-block rounded-[4px] bg-[#0B0B0A] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white ring-1 ring-[#0B0B0A]/25 ring-offset-[3px] ring-offset-white transition-all duration-300 hover:bg-[#1A1A1A] hover:scale-[1.02]"
          >
            {t.button}
          </Link>
        </div>
      </motion.div>
    </section>
  );
};
