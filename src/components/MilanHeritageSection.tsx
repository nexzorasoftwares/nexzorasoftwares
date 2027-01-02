'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

export const MilanHeritageSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].milan;

  const pillars =
    language === 'en'
      ? [
          { value: '2010', label: 'Founded' },
          { value: '1 Pod', label: 'Full Ownership' },
          { value: '99.99%', label: 'Target Uptime' },
        ]
      : [
          { value: '2010', label: 'Fondazione' },
          { value: '1 Team', label: 'Responsabilità Totale' },
          { value: '99.99%', label: 'Uptime Target' },
        ];

  return (
    <section className="relative overflow-hidden bg-[#050505] text-[#F5F5F5] py-24 sm:py-32 border-t border-white/[0.08]">
      {/* Subtle Marble Texture + Monochrome Studio Lighting */}
      <div className="absolute inset-0">
        <img
          src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/marble-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-20 grayscale"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 76% 48%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 45%, transparent 75%), radial-gradient(ellipse 55% 45% at 18% 35%, rgba(255,255,255,0.04) 0%, transparent 70%), linear-gradient(180deg, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.75) 50%, rgba(5,5,5,0.94) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/90">
                {language === 'en' ? 'ENGINEERING HERITAGE' : 'TRADIZIONE INGEGNERISTICA'}
              </span>
            </div>

            <h2 className="font-sans font-bold uppercase text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.04] tracking-[-0.015em] text-white">
              <span className="block">{t.headingLine1}</span>
              <span className="block bg-gradient-to-r from-white via-[#D4D4D4] to-[#8F8F8F] bg-clip-text text-transparent">
                {t.headingLine2}
              </span>
            </h2>

            <div className="mt-5 h-[3px] w-16 rounded-full bg-gradient-to-r from-white to-white/25" />

            <div className="mt-6 space-y-4 text-[15.5px] sm:text-[16px] leading-[1.7] text-[#9A9A9A] max-w-[500px]">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 max-w-[460px]">
              {pillars.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.12] bg-[#0E0E0E]/85 px-3.5 py-3 backdrop-blur-sm"
                >
                  <p className="font-sans text-[18px] sm:text-[20px] font-bold text-white">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9A9A9A]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full bg-white border border-white px-7 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#050505] shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition-all duration-300 hover:bg-[#050505] hover:text-white"
              >
                {language === 'en' ? 'Meet Our Studio' : 'Scopri il Team'}
              </Link>
            </div>
          </motion.div>

          {/* Right Architectural Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient edge glow behind image frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-white/10 via-white/[0.04] to-transparent blur-2xl opacity-75"
            />

            <div
              className="relative overflow-hidden aspect-[4/3.6]"
              style={{
                maskImage:
                  'radial-gradient(ellipse 76% 76% at 50% 50%, black 48%, transparent 98%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 76% at 50% 50%, black 48%, transparent 98%)',
              }}
            >
              <img
                src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/hq-monochrome.jpg"
                alt="Nexzora Softwares Architectural HQ"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover grayscale contrast-[1.12] brightness-95 transition-transform duration-700 hover:scale-[1.03]"
              />
              {/* Soft outer monochrome blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
