'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const SHOWCASE_VIDEOS = [
  '/videos/showcase-1.mp4',
  '/videos/showcase-2.mp4',
];

const CROSSFADE_MS = 1000;
const CROSSFADE_LEAD_SEC = 1.0;

export const VideoShowcaseSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const transitionTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 1024);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const activeVideo = videoRefs.current[activeIndex];

    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      vid.muted = true;
      vid.defaultMuted = true;
      if (idx !== activeIndex && idx !== outgoingIndex) {
        if (!vid.paused) vid.pause();
        if (vid.currentTime !== 0) vid.currentTime = 0;
      }
    });

    if (!activeVideo) return;

    const tryPlay = () => {
      if (isInView) {
        activeVideo.play().catch(() => {});
      } else {
        videoRefs.current.forEach((vid) => {
          if (vid && !vid.paused) vid.pause();
        });
      }
    };

    tryPlay();
    activeVideo.addEventListener('canplay', tryPlay);
    return () => activeVideo.removeEventListener('canplay', tryPlay);
  }, [activeIndex, outgoingIndex, isInView]);

  const startCrossfadeToNext = (fromIndex: number) => {
    if (fromIndex !== activeIndex || outgoingIndex !== null) return;

    const nextIndex = (fromIndex + 1) % SHOWCASE_VIDEOS.length;
    const nextVideo = videoRefs.current[nextIndex];
    if (nextVideo) {
      nextVideo.muted = true;
      nextVideo.defaultMuted = true;
      nextVideo.currentTime = 0;
      if (isInView) {
        nextVideo.play().catch(() => {});
      }
    }

    setOutgoingIndex(fromIndex);
    setActiveIndex(nextIndex);

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }

    transitionTimerRef.current = window.setTimeout(() => {
      const prevVideo = videoRefs.current[fromIndex];
      if (prevVideo) {
        if (!prevVideo.paused) prevVideo.pause();
        prevVideo.currentTime = 0;
      }
      setOutgoingIndex(null);
      transitionTimerRef.current = null;
    }, CROSSFADE_MS + 60);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 95%', 'center 55%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.5,
  });

  // Video sweeps down and inward from the left edge along a smooth arc on desktop
  const videoX = useTransform(smoothProgress, [0, 0.55, 1], isDesktop ? [-190, -55, 0] : [0, 0, 0]);
  const videoY = useTransform(smoothProgress, [0, 0.55, 1], isDesktop ? [-55, 12, 0] : [20, 6, 0]);
  const videoRotate = useTransform(smoothProgress, [0, 1], isDesktop ? [-5, 0] : [0, 0]);
  const videoScale = useTransform(smoothProgress, [0, 1], isDesktop ? [0.9, 1] : [0.97, 1]);

  // Text column sweeps down and inward from the right edge along a symmetric arc on desktop
  const textX = useTransform(smoothProgress, [0, 0.55, 1], isDesktop ? [190, 55, 0] : [0, 0, 0]);
  const textY = useTransform(smoothProgress, [0, 0.55, 1], isDesktop ? [-55, 12, 0] : [20, 6, 0]);
  const textRotate = useTransform(smoothProgress, [0, 1], isDesktop ? [4, 0] : [0, 0]);
  const textScale = useTransform(smoothProgress, [0, 1], isDesktop ? [0.92, 1] : [0.98, 1]);

  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.45, 1],
    isDesktop ? [0.15, 0.85, 1] : [0.75, 0.95, 1]
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-white text-[#0B0B0A] py-20 sm:py-28 border-t border-[#0B0B0A]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Showcase Video converging from the left */}
          <motion.div
            style={{
              x: videoX,
              y: videoY,
              rotate: videoRotate,
              scale: videoScale,
              opacity: contentOpacity,
            }}
            className="lg:col-span-7 will-change-transform"
          >
            <div className="group relative overflow-hidden rounded-2xl border border-[#0B0B0A]/12 bg-[#0B0B0A] shadow-[0_24px_60px_rgba(11,11,10,0.14)] aspect-video">
              {SHOWCASE_VIDEOS.map((src, idx) => {
                const isActive = idx === activeIndex;
                const isOutgoing = idx === outgoingIndex;
                return (
                  <video
                    key={src}
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={src}
                    muted
                    playsInline
                    preload="auto"
                    onTimeUpdate={(e) => {
                      const el = e.currentTarget;
                      if (
                        isActive &&
                        outgoingIndex === null &&
                        isInView &&
                        Number.isFinite(el.duration) &&
                        el.duration > CROSSFADE_LEAD_SEC + 0.5 &&
                        el.duration - el.currentTime <= CROSSFADE_LEAD_SEC
                      ) {
                        startCrossfadeToNext(idx);
                      }
                    }}
                    onEnded={() => {
                      startCrossfadeToNext(idx);
                    }}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1000ms] ease-in-out ${
                      isActive
                        ? 'opacity-100 z-[2]'
                        : isOutgoing
                          ? 'opacity-100 z-[1] pointer-events-none'
                          : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              {/* Diagonal Brand Corner Overlay With Nexzora Logo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 z-10 h-[44%] w-[42%] bg-[#050505]"
                style={{
                  clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
                }}
              >
                <img
                  src="/images/nexzora-logo.png"
                  alt="Nexzora"
                  loading="lazy"
                  decoding="async"
                  className="absolute bottom-[9%] right-[7%] w-[46%] h-auto object-contain select-none"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Copy converging from the right */}
          <motion.div
            style={{
              x: textX,
              y: textY,
              rotate: textRotate,
              scale: textScale,
              opacity: contentOpacity,
            }}
            className="lg:col-span-5 will-change-transform"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#5A5D62]">
              {language === 'en' ? 'NEXZORA SOFTWARES IN ACTION' : 'NEXZORA SOFTWARES IN AZIONE'}
            </p>

            <h2 className="mt-3 font-sans uppercase text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.08] tracking-[0.01em] text-[#0B0B0A]">
              {language === 'en'
                ? 'TURNING BOLD IDEAS INTO DIGITAL REALITY'
                : 'TRASFORMIAMO IDEE AMBIZIOSE IN REALTA DIGITALI'}
            </h2>

            <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.72] text-[#3B3E42]">
              {language === 'en'
                ? 'From modern business websites and high-converting e-commerce storefronts to native mobile apps and AI workflows, our team engineers software built for speed, reliability, and measurable growth.'
                : 'Dai siti web aziendali agli e-commerce ad alta conversione, fino alle app mobile e ai flussi AI: progettiamo software costruito per velocità, affidabilità e crescita concreta.'}
            </p>

            <div className="mt-8">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-full bg-[#0B0B0A] px-8 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_28px_rgba(11,11,10,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1E1C18]"
              >
                <span>{language === 'en' ? 'EXPLORE OUR WORK' : 'SCOPRI I PROGETTI'}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
