'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

export const CraftSection: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].craft;

  return (
    <section className="relative z-20 -mt-[130px] sm:-mt-[180px] lg:-mt-[220px]">
      {/* Sweeping White Architectural Curve Rising Over Static Hero */}
      <svg
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none block h-[130px] sm:h-[180px] lg:h-[220px] w-full"
      >
        <path
          d="M0 220 C 520 205, 1140 175, 1440 20 L 1440 240 L 0 240 Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="bg-white text-[#171412] pt-6 sm:pt-10 pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky Heading & Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <h1 className="font-sans uppercase text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.04] tracking-[0.015em] text-[#151210]">
                <span className="block">{t.headingLine1}</span>
                <span className="block">{t.headingLine2}</span>
              </h1>

              <p className="mt-7 max-w-[470px] text-[17px] sm:text-[18.5px] leading-[1.68] text-[#4e463e] font-light">
                {language === 'en'
                  ? 'At Nexzora Softwares, every platform begins with architectural clarity. We unite clean TypeScript engineering, thoughtful product design, and cloud-native infrastructure to build software that scales effortlessly.'
                  : 'In Nexzora Softwares ogni piattaforma nasce dalla chiarezza architetturale. Uniamo ingegneria TypeScript, design di prodotto e infrastruttura cloud-native per creare software scalabile.'}
              </p>
            </motion.div>

            {/* Right Scrolling Engineering Cards */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="rounded-xl border border-[#e3dbd0] bg-[#FAF7F2] p-7 sm:p-8 flex flex-col justify-between shadow-[0_6px_24px_rgba(30,22,14,0.04)]"
              >
                <div className="mb-5">
                  <h3 className="text-[22px] sm:text-[25px] font-medium text-[#1b1714] tracking-[-0.01em]">
                    {t.card2Title}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#524a42]">{t.card2Desc}</p>
                </div>
                <div className="overflow-hidden rounded-lg aspect-[16/8.2]">
                  <img
                    src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/engineer-desk.jpg"
                    alt={t.card2Title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.18 }}
                className="rounded-xl border border-[#e3dbd0] bg-[#FAF7F2] p-7 sm:p-8 flex flex-col justify-between shadow-[0_6px_24px_rgba(30,22,14,0.04)]"
              >
                <div className="mb-5">
                  <h3 className="text-[22px] sm:text-[25px] font-medium text-[#1b1714] tracking-[-0.01em]">
                    {t.card3Title}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#524a42]">{t.card3Desc}</p>
                </div>
                <div className="overflow-hidden rounded-lg aspect-[16/8.2]">
                  <img
                    src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/architect-studio.jpg"
                    alt={t.card3Title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.24 }}
                className="rounded-xl border border-[#e3dbd0] bg-[#FAF7F2] p-7 sm:p-8 flex flex-col justify-between shadow-[0_6px_24px_rgba(30,22,14,0.04)]"
              >
                <div className="mb-5">
                  <h3 className="text-[22px] sm:text-[25px] font-medium text-[#1b1714] tracking-[-0.01em]">
                    {language === 'en'
                      ? 'Resilient cloud & zero-trust scale'
                      : 'Cloud resiliente e sicurezza zero-trust'}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#524a42]">
                    {language === 'en'
                      ? 'Multi-region failover, automated observability, and end-to-end encrypted pipelines keep mission-critical software online 24/7.'
                      : 'Failover multi-regione, osservabilità automatizzata e pipeline cifrate mantengono i sistemi critici sempre attivi 24/7.'}
                  </p>
                </div>
                <div className="overflow-hidden rounded-lg aspect-[16/8.2]">
                  <img
                    src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-cloud.jpg"
                    alt="Enterprise cloud infrastructure"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
