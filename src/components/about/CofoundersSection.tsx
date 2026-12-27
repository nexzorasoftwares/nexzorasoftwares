'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { fetchTeamFromSupabase } from '@/lib/cms';

interface CofounderProfile {
  name: string;
  roleEn: string;
  roleIt: string;
  image: string;
}

const COFOUNDERS: CofounderProfile[] = [
  {
    name: 'MD IRSHAD',
    roleEn: 'Co-Founder',
    roleIt: 'Co-Fondatore',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/cofounder-md-irshad.jpg',
  },
];

export const CofoundersSection: React.FC = () => {
  const { language } = useLanguage();
  const [cofounders, setCofounders] = useState<CofounderProfile[]>(COFOUNDERS);

  useEffect(() => {
    fetchTeamFromSupabase().then((rows) => {
      const list = rows
        .filter((r) => r.groupName === 'Co-Founder')
        .map((r) => ({
          name: r.name,
          roleEn: r.roleEn,
          roleIt: r.roleIt,
          image: r.image,
        }));
      if (list.length > 0) setCofounders(list);
    });
  }, []);

  return (
    <section className="bg-white text-[#0B0B0A] py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center justify-center gap-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#0B0B0A]">
            <span className="h-[1px] w-7 bg-[#0B0B0A]/35" />
            <span>{language === 'en' ? 'OUR TEAM' : 'IL NOSTRO TEAM'}</span>
            <span className="h-[1px] w-7 bg-[#0B0B0A]/35" />
          </div>

          <h2 className="mt-4 font-sans font-black uppercase text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.04] tracking-[-0.02em] text-[#0B0B0A]">
            {language === 'en' ? 'THE PEOPLE BEHIND NEXZORA SOFTWARES.' : 'LE PERSONE DIETRO NEXZORA SOFTWARES.'}
          </h2>

          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#5A5D62]">
            {language === 'en'
              ? 'A practical mix of engineering, design, strategy, and delivery experience.'
              : 'Un mix concreto di ingegneria, design, strategia ed esperienza di consegna.'}
          </p>
        </motion.div>

        {/* Centered Co-Founder Grid with Circular Portraits */}
        <div
          className={
            cofounders.length === 1
              ? 'mx-auto max-w-[330px] grid grid-cols-1 gap-6'
              : 'mx-auto max-w-[660px] grid grid-cols-1 sm:grid-cols-2 gap-6'
          }
        >
          {(cofounders.length > 0 ? cofounders : COFOUNDERS).map((founder, idx) => (
            <motion.article
              key={founder.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-xl border border-[#0B0B0A]/10 bg-white shadow-[0_8px_28px_rgba(11,11,10,0.04)] hover:border-[#0B0B0A]/25 hover:shadow-[0_14px_36px_rgba(11,11,10,0.08)] transition-all duration-300"
            >
              {/* Circular Portrait Area */}
              <div className="flex items-center justify-center border-b border-[#0B0B0A]/10 px-6 py-9 sm:py-10">
                <div className="h-44 w-44 overflow-hidden rounded-full bg-[#F3F4F6]">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="h-full w-full object-cover object-top grayscale contrast-[1.06] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Role & Name */}
              <div className="px-5 py-6 text-center">
                <p className="text-[13.5px] font-medium text-[#6B7076]">
                  {language === 'en' ? founder.roleEn : founder.roleIt}
                </p>
                <h3 className="mt-1 font-sans font-black uppercase text-[21px] sm:text-[23px] tracking-[-0.01em] text-[#0B0B0A]">
                  {founder.name}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
