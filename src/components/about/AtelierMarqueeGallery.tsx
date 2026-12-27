'use client';

import React, { useEffect, useRef, useState } from 'react';

const atelierPhotos = [
  { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-sprint.jpg', alt: 'Product Sprint & UI Prototypes' },
  { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/engineer-desk.jpg', alt: 'Senior Engineering Workstation' },
  { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-saas.jpg', alt: 'Cloud SaaS Analytics Interface' },
  { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-fintech.jpg', alt: 'Institutional FinTech Suite' },
  { src: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-ai.jpg', alt: 'AI Telemetry & Node Architecture' },
];

export const AtelierMarqueeGallery: React.FC = () => {
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isVisibleRef = useRef(false);
  const offsetRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);

  const items = [...atelierPhotos, ...atelierPhotos, ...atelierPhotos];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) lastTimeRef.current = null;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    let rafId = 0;
    const speed = 36;

    const tick = (ts: number) => {
      if (isVisibleRef.current) {
        if (lastTimeRef.current === null) lastTimeRef.current = ts;
        const dt = Math.min((ts - lastTimeRef.current) / 1000, 0.05);
        lastTimeRef.current = ts;

        const track = trackRef.current;
        if (track && !paused) {
          offsetRef.current += speed * dt;
          const oneSet = track.scrollWidth / 3;
          if (oneSet > 0 && offsetRef.current >= oneSet) {
            offsetRef.current -= oneSet;
          }
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      } else {
        lastTimeRef.current = null;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [paused]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#181818] pb-24 sm:pb-28 pt-4 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-5 will-change-transform"
        >
          {items.map((item, idx) => (
            <div
              key={`${item.alt}-${idx}`}
              className="group relative shrink-0 w-[290px] sm:w-[360px] lg:w-[410px] aspect-[3/3.65] overflow-hidden rounded-sm bg-[#101010]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
