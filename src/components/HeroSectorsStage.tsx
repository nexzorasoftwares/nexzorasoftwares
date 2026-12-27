'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';
import { resolveMediaUrl } from '@/lib/media';

export const HeroSectorsStage: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { language } = useLanguage();
  const t = translations[language].hero;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const tryPlay = () => {
      if (window.scrollY < window.innerHeight + 60) {
        video.play().catch(() => {});
      }
    };

    tryPlay();

    const handleScroll = () => {
      if (window.scrollY >= window.innerHeight + 60) {
        if (!video.paused) video.pause();
      } else if (video.paused) {
        video.play().catch(() => {});
      }
    };

    video.addEventListener('canplay', tryPlay);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      video.removeEventListener('canplay', tryPlay);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="sticky top-0 z-0 h-[94vh] lg:h-screen w-full overflow-hidden bg-transparent">
      <motion.div
        initial={{ scale: 1.04, opacity: 0.9 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <video
          ref={videoRef}
          src={resolveMediaUrl('/videos/hero-showcase.mp4')}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Bottom-Left Yellow Spotlight Card */}
      <div className="pointer-events-none absolute inset-x-0 bottom-36 sm:bottom-16 lg:bottom-16 z-10">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto w-full max-w-[295px] sm:max-w-[360px] rounded-[18px] sm:rounded-[20px] border border-[#6BE0FF]/40 bg-gradient-to-br from-[#008AE6] via-[#014EFC] to-[#A602F5] p-4 sm:p-5 text-white shadow-[0_24px_60px_rgba(1,78,252,0.42)]"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7CE8FF]" />
              <span className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/85">
                {t.badge}
              </span>
            </div>

            <h2 className="font-sans font-bold text-[16px] sm:text-[19px] leading-[1.2] tracking-[-0.02em] text-white">
              {language === 'en'
                ? 'Custom Software, Engineered to Scale.'
                : 'Software su Misura, Progettato per Scalare.'}
            </h2>

            <p className="mt-1.5 text-[12px] sm:text-[12.5px] leading-[1.48] text-white/90 font-medium">
              {language === 'en'
                ? 'Built for growing businesses ready to automate operations, win more customers, and scale faster with reliable digital products.'
                : 'Pensato per aziende in crescita pronte ad automatizzare i processi, acquisire più clienti e scalare con prodotti digitali affidabili.'}
            </p>

            <div className="mt-3 sm:mt-3.5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B14] px-3.5 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#131728] hover:scale-[1.02] shadow-[0_8px_20px_rgba(0,0,0,0.32)]"
              >
                <span>{t.cta}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
