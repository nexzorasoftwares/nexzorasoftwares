'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { fetchTeamFromSupabase } from '@/lib/cms';

interface TeamMember {
  name: string;
  roleEn: string;
  roleIt: string;
  image: string;
  stagger?: boolean;
}

const teamMembers: TeamMember[] = [
  { name: 'Mayank Verma', roleEn: 'Senior Full Stack Developer', roleIt: 'Senior Full Stack Developer', image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-mayank-verma.jpg' },
  { name: 'Nitin Rajput', roleEn: 'Senior Fullstack Developer', roleIt: 'Senior Fullstack Developer', image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-nitin-rajput.jpg' },
  { name: 'Krishna', roleEn: 'Senior AI Developer', roleIt: 'Senior AI Developer', image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-krishna.jpg' },
  { name: 'Om Prakash', roleEn: 'Senior AI Developer', roleIt: 'Senior AI Developer', image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-om-prakash.jpg' },
  { name: 'Raghav', roleEn: 'Senior Full Stack Developer', roleIt: 'Senior Full Stack Developer', image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-raghav.jpg' },
  { name: 'Karan Manaily', roleEn: 'Senior App Developer', roleIt: 'Senior App Developer', image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/team-karan-manaily.jpg' },
  { name: 'Mochan Kaushik', roleEn: 'Senior Full Stack Developer', roleIt: 'Senior Full Stack Developer', image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/cofounder-mochan-kaushik.jpg' },
];

export const TeamGridSection: React.FC = () => {
  const { language } = useLanguage();
  const [members, setMembers] = useState<TeamMember[]>(teamMembers);

  useEffect(() => {
    fetchTeamFromSupabase().then((rows) => {
      const list = rows
        .filter((r) => r.groupName === 'Team')
        .map((r) => ({
          name: r.name,
          roleEn: r.roleEn,
          roleIt: r.roleIt,
          image: r.image,
        }));
      if (list.length > 0) setMembers(list);
    });
  }, []);

  return (
    <section className="bg-white text-[#0B0B0A] py-24 sm:py-32 border-t border-[#0B0B0A]/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 font-sans uppercase text-[34px] sm:text-[46px] lg:text-[50px] leading-[1.05] tracking-[0.015em] text-[#0B0B0A]"
          >
            <span className="block">{language === 'en' ? 'MEET THE TEAM' : 'IL TEAM'}</span>
            <span className="block">
              {language === 'en' ? 'BEHIND THE SCENES' : 'DIETRO LE QUINTE'}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-start-8 lg:col-span-5 text-[14.5px] leading-[1.65] text-[#5A5D62]"
          >
            {language === 'en'
              ? "We've built a multidisciplinary team of engineers, cloud architects, and product designers to deliver complex software platforms from zero to scale."
              : 'Abbiamo costruito un team multidisciplinare di ingegneri, cloud architect e product designer per realizzare piattaforme software complesse.'}
          </motion.p>
        </div>

        {/* 4-Column Centered B&W Portrait Grid */}
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-9 items-start">
          {members.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, delay: (idx % 4) * 0.06 }}
              className={`group w-[calc((100%-21px)/2)] md:w-[calc((100%-61px)/4)] ${
                member.stagger ? 'md:mt-6' : ''
              }`}
            >
              <div className="overflow-hidden rounded-lg bg-[#F5F6F7] aspect-[1/1.06] border border-[#0B0B0A]/10">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top grayscale contrast-[1.06] transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-3 text-[12.5px] leading-snug">
                <span className="font-semibold text-[#0B0B0A]">{member.name}</span>{' '}
                <span className="text-[#5A5D62]">
                  • {language === 'en' ? member.roleEn : member.roleIt}
                </span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
