'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export const DeeplyItalianBanner: React.FC = () => {
  const { language } = useLanguage();

  const copy =
    language === 'en'
      ? {
          title1: 'DEEPLY ENGINEERED,',
          title2: 'BUILT FOR THE FUTURE',
          p1: 'Software architecture is our craft. From core distributed infrastructure to crisp customer interfaces, every system we ship is engineered for longevity and speed.',
          p3: 'Across SaaS platforms, enterprise ERP systems, and AI-powered workflows, Nexzora Softwares partners with founders and technical leaders to build resilient digital products.',
        }
      : {
          title1: 'INGEGNERIA PROFONDA,',
          title2: 'COSTRUITI PER IL FUTURO',
          p1: 'L’architettura software è la nostra arte. Dalle infrastrutture distribuite alle interfacce utente, ogni sistema è progettato per durare e scalare.',
          p3: 'Tra piattaforme SaaS, ERP enterprise e automazioni AI, Nexzora Softwares affianca aziende e fondatori nello sviluppo di prodotti digitali solidi.',
        };

  return (
    <section className="relative min-h-[620px] sm:min-h-[720px] w-full overflow-hidden bg-[#050505] text-white flex items-center py-24 sm:py-32">
      <div className="absolute inset-0">
        <img
          src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/architect-studio.jpg"
          alt="Principal software architect at work"
          className="h-full w-full object-cover object-left md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-[#0A0A0A]/70 to-[#050505]/95" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-start-6 lg:col-span-6"
          >
            <h2 className="font-sans uppercase text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[0.015em]">
              <span className="block">{copy.title1}</span>
              <span className="block">{copy.title2}</span>
            </h2>

            <div className="mt-10 lg:pl-20 space-y-6 text-[17px] sm:text-[18.5px] leading-[1.72] text-[#D4D4D4] font-light max-w-[540px]">
              <p>{copy.p1}</p>
              <p>{copy.p3}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
