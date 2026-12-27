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
    <section className="relative overflow-hidden bg-[#DFCEBC] py-28 sm:py-36 text-center">
      <div className="absolute inset-0">
        <img
          src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/travertine-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-[#e7d9ca]/30" />
      </div>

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

        <h2
          className="font-sans uppercase text-[34px] sm:text-[48px] lg:text-[58px] leading-[1.04] tracking-[0.02em] text-[#b4a79b]"
          style={{
            textShadow: '0 1px 0 rgba(255,255,255,0.65), 0 -1px 1px rgba(95,80,68,0.28)',
          }}
        >
          <span className="block">{t.headingLine1}</span>
          <span className="block">{t.headingLine2}</span>
        </h2>

        <div className="mt-9">
          <Link
            href="/contact"
            className="inline-block rounded-[4px] bg-[#141210] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#f5efe6] ring-1 ring-[#141210]/30 ring-offset-[3px] ring-offset-[#e1d2c3] transition-all duration-300 hover:bg-[#2a2521] hover:scale-[1.02]"
          >
            {t.button}
          </Link>
        </div>
      </motion.div>
    </section>
  );
};
