'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { homeShowcaseProjects } from '@/data/projects';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

export const WorkShowcaseSection: React.FC = () => {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [travelDistance, setTravelDistance] = useState(4200);
  const { language } = useLanguage();
  const t = translations[language].work;

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 10%', 'end 90%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 52,
    damping: 18,
    mass: 0.85,
    restDelta: 0.0005,
  });

  // Duplicate list so the viewport stays filled while scrubbing right-to-left
  const carouselItems = [...homeShowcaseProjects, ...homeShowcaseProjects];

  useEffect(() => {
    const measureTrack = () => {
      if (!trackRef.current) return;
      const halfWidth = trackRef.current.scrollWidth / 2;
      if (halfWidth > 0) {
        setTravelDistance(halfWidth);
      }
    };

    measureTrack();
    window.addEventListener('resize', measureTrack);
    return () => window.removeEventListener('resize', measureTrack);
  }, []);

  const x = useTransform(smoothProgress, (progress) => -(progress * travelDistance));

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080808] text-white min-h-[340vh] sm:min-h-[420vh] overflow-x-clip"
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-center pt-24 pb-16 sm:py-24 overflow-hidden">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="mb-10 sm:mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans uppercase text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[0.015em]"
            >
              <span className="block">{t.headingLine1}</span>
              <span className="block">{t.headingLine2}</span>
            </motion.h2>
          </div>
        </div>

        {/* Full-bleed Scroll-Scrubbed Carousel (Right-to-Left on Scroll) */}
        <div
          className="relative w-full overflow-hidden"
          onMouseLeave={() => setHoveredKey(null)}
        >
          {/* Subtle edge vignette masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-16 bg-gradient-to-r from-[#080808] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-16 bg-gradient-to-l from-[#080808] to-transparent" />

          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max items-stretch gap-4 sm:gap-5 px-5 sm:px-8 will-change-transform"
          >
            {carouselItems.map((project, idx) => {
              const itemKey = `${project.slug}-${idx}`;
              const isHovered = hoveredKey === itemKey;
              const anyHovered = hoveredKey !== null;

              return (
                <Link
                  key={itemKey}
                  href="/projects"
                  onMouseEnter={() => setHoveredKey(itemKey)}
                  className={`group relative shrink-0 flex flex-col transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isHovered
                      ? 'w-[285px] sm:w-[480px] lg:w-[580px]'
                      : 'w-[220px] sm:w-[270px] lg:w-[295px]'
                  }`}
                >
                  <div className="relative h-[300px] sm:h-[440px] lg:h-[480px] w-full overflow-hidden rounded-lg bg-[#141210] border border-white/10">
                    <img
                      src={project.image}
                      alt={project.name}
                      className={`h-full w-full object-cover transition-all duration-700 ${
                        isHovered
                          ? 'scale-[1.03] brightness-100'
                          : anyHovered
                          ? 'brightness-70'
                          : 'brightness-90 group-hover:scale-105'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-55 group-hover:opacity-20 transition-opacity duration-500" />
                  </div>

                  <div className="pt-3 flex flex-col items-center justify-center">
                    <span
                      className={`mt-1 text-[13px] tracking-[0.04em] transition-all duration-300 whitespace-nowrap ${
                        isHovered ? 'text-white font-medium' : 'text-[#878078]'
                      }`}
                    >
                      {isHovered ? project.name : project.code}
                    </span>
                  </div>
                </Link>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
