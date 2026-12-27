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
    <section className="relative overflow-hidden bg-[#05070F] text-white py-24 sm:py-32 border-t border-white/[0.06]">
      {/* Subtle Marble Texture + Nexzora Cyan/Blue/Violet Atmospheric Glow */}
      <div className="absolute inset-0">
        <img
          src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/marble-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 76% 48%, rgba(1,78,252,0.22) 0%, rgba(166,2,245,0.12) 45%, transparent 75%), radial-gradient(ellipse 55% 45% at 18% 35%, rgba(0,212,255,0.12) 0%, transparent 70%), linear-gradient(180deg, rgba(5,7,15,0.88) 0%, rgba(5,7,15,0.72) 50%, rgba(5,7,15,0.92) 100%)',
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#091229]/80 px-3.5 py-1.5 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#00D4FF]">
                {language === 'en' ? 'ENGINEERING HERITAGE' : 'TRADIZIONE INGEGNERISTICA'}
              </span>
            </div>

            <h2 className="font-sans font-bold uppercase text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.04] tracking-[-0.015em] text-white">
              <span className="block">{t.headingLine1}</span>
              <span className="block bg-gradient-to-r from-[#00D4FF] via-[#4D8BFF] to-[#C602FC] bg-clip-text text-transparent">
                {t.headingLine2}
              </span>
            </h2>

            <div className="mt-5 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#00D4FF] via-[#014EFC] to-[#C602FC]" />

            <div className="mt-6 space-y-4 text-[15.5px] sm:text-[16px] leading-[1.7] text-[#B8C4D8] max-w-[500px]">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 max-w-[460px]">
              {pillars.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.09] bg-[#0A1124]/70 px-3.5 py-3 backdrop-blur-sm"
                >
                  <p className="font-sans text-[18px] sm:text-[20px] font-bold text-white">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#00D4FF]/85">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] px-7 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_32px_rgba(1,78,252,0.32)] transition-all duration-300 hover:scale-[1.02] hover:opacity-95"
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
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#00D4FF]/20 via-[#014EFC]/15 to-[#C602FC]/20 blur-2xl opacity-75"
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
              {/* Subtle cool cyan/indigo wash + soft outer blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070F]/70 via-[#014EFC]/10 to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
