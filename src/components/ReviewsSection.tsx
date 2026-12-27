'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ReviewItem {
  id: string;
  quoteEn: string;
  quoteIt: string;
  author: string;
  roleEn: string;
  roleIt: string;
  projectName: string;
  projectSlug: string;
  rating: number;
}

const reviews: ReviewItem[] = [
  {
    id: 'elena',
    quoteEn:
      'Nexzora Softwares re-architected our telemetry pipeline and Next.js workspace ahead of schedule. Dashboard latency dropped by 64% across EU and US regions.',
    quoteIt:
      'Nexzora Softwares ha riprogettato la nostra pipeline di telemetria e il workspace Next.js in anticipo sui tempi, riducendo la latenza del 64% tra Europa e Stati Uniti.',
    author: 'Elena Rostova',
    roleEn: 'VP of Engineering, Nexus Analytics',
    roleIt: 'VP of Engineering, Nexus Analytics',
    projectName: 'Nexus Cloud OS',
    projectSlug: 'nexus-cloud-os',
    rating: 5,
  },
  {
    id: 'marcus',
    quoteEn:
      'Their principal engineers embedded seamlessly with our clearing teams. Every sprint delivered audited, maintainable code built to institutional security standards.',
    quoteIt:
      'I loro principal engineer si sono integrati perfettamente con i nostri team. Ogni sprint ha prodotto codice verificato e conforme agli standard istituzionali.',
    author: 'Marcus Vance',
    roleEn: 'CTO, Vanguard Capital',
    roleIt: 'CTO, Vanguard Capital',
    projectName: 'Vanguard FinTech',
    projectSlug: 'vanguard-fintech',
    rating: 5,
  },
  {
    id: 'lukas',
    quoteEn:
      'From visual LLM orchestration to multi-region Kubernetes guardrails, Nexzora Softwares gave us the velocity of a senior in-house engineering team from week one.',
    quoteIt:
      'Dall’orchestrazione LLM al deployment Kubernetes multi-regione, Nexzora Softwares ci ha garantito la velocità di un team senior interno fin dalla prima settimana.',
    author: 'Lukas Meyer',
    roleEn: 'Head of Product, Aether AI',
    roleIt: 'Head of Product, Aether AI',
    projectName: 'Aether AI Studio',
    projectSlug: 'aether-ai-studio',
    rating: 5,
  },
  {
    id: 'claire',
    quoteEn:
      'Zero-downtime regional failover used to take hours of manual intervention. Orbit now rotates secrets and balances workloads automatically across three continents.',
    quoteIt:
      'Il failover regionale richiedeva ore di intervento manuale. Ora Orbit ruota le chiavi e bilancia i carichi automaticamente su tre continenti senza interruzioni.',
    author: 'Claire Beaumont',
    roleEn: 'Director of Infrastructure, Orbit Systems',
    roleIt: 'Director of Infrastructure, Orbit Systems',
    projectName: 'Orbit Cloud Vault',
    projectSlug: 'orbit-cloud-vault',
    rating: 5,
  },
  {
    id: 'matteo',
    quoteEn:
      'Our mobile clienteling app went from sluggish hybrid views to instant 60fps biometric checkout and offline-first sync—lifting repeat conversion by 38%.',
    quoteIt:
      'La nostra app mobile è passata da viste lente a checkout biometrico a 60fps e sincronizzazione offline-first, aumentando le conversioni ricorrenti del 38%.',
    author: 'Matteo Conti',
    roleEn: 'Chief Digital Officer, Pulse Retail',
    roleIt: 'Chief Digital Officer, Pulse Retail',
    projectName: 'Pulse Mobile',
    projectSlug: 'pulse-mobile',
    rating: 5,
  },
  {
    id: 'sophie',
    quoteEn:
      'Syncing Figma tokens straight into versioned React packages saved our product squads hundreds of engineering hours every quarter.',
    quoteIt:
      'Sincronizzare i token Figma direttamente nei pacchetti React versionati ha fatto risparmiare centinaia di ore di sviluppo ogni trimestre.',
    author: 'Sophie Lindqvist',
    roleEn: 'VP of Design Systems, Kronos',
    roleIt: 'VP of Design Systems, Kronos',
    projectName: 'Kronos Design Ops',
    projectSlug: 'kronos-workspace',
    rating: 5,
  },
];

interface ReviewCard3DProps {
  review: ReviewItem;
  language: 'en' | 'it';
}

const ReviewCard3D: React.FC<ReviewCard3DProps> = ({ review, language }) => {
  return (
    <div className="w-[310px] sm:w-[380px] lg:w-[410px] shrink-0">
      <article
        style={{
          boxShadow:
            '0 18px 36px -14px rgba(32,22,12,0.14), 0 8px 16px -8px rgba(32,22,12,0.08), inset 0 1px 0 rgba(255,255,255,0.95)',
        }}
        className="group relative h-full rounded-2xl border border-[#dfd4c5] border-b-[5px] border-r-[3px] border-b-[#cabaa5] border-r-[#d5c6b3] bg-gradient-to-br from-[#FFFDF9] via-[#FAF7F2] to-[#EFE8DC] p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 ease-out hover:-translate-y-1.5"
      >
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1.5 shadow-[0_3px_10px_rgba(30,22,14,0.08)] border border-[#e7ddd0] text-[#C49A6C]">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} size={13} className="fill-current" />
              ))}
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f3ece1] border border-[#e2d7c7]">
              <Quote
                size={15}
                className="text-[#b5a38d] group-hover:text-[#8a755c] transition-colors"
              />
            </div>
          </div>

          <p className="text-[16px] sm:text-[16.5px] leading-[1.68] text-[#2b2621] font-normal">
            “{language === 'en' ? review.quoteEn : review.quoteIt}”
          </p>
        </div>
      </article>
    </div>
  );
};

export const ReviewsSection: React.FC = () => {
  const { language } = useLanguage();
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isVisibleRef = useRef(false);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    lastX: number;
    lastTime: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    lastTime: 0,
  });
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  // Duplicate list for seamless infinite carousel in both swipe directions
  const carouselReviews = [...reviews, ...reviews];

  const wrapOffset = (val: number, halfWidth: number) => {
    if (halfWidth <= 0) return 0;
    return ((val % halfWidth) + halfWidth) % halfWidth;
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          lastTimeRef.current = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(viewport);

    const idleSpeedPxPerSec = 34;
    lastTimeRef.current = null;

    const step = (timestamp: number) => {
      if (isVisibleRef.current) {
        if (lastTimeRef.current === null) {
          lastTimeRef.current = timestamp;
        }
        const deltaSec = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05);
        lastTimeRef.current = timestamp;

        const track = trackRef.current;
        if (track) {
          const halfWidth = track.scrollWidth / 2;

          if (!dragStateRef.current.active) {
            if (Math.abs(velocityRef.current) > 8) {
              offsetRef.current += velocityRef.current * deltaSec;
              velocityRef.current *= Math.pow(0.04, deltaSec);
            } else {
              velocityRef.current = 0;
              if (!isPaused) {
                offsetRef.current += idleSpeedPxPerSec * deltaSec;
              }
            }
          }

          offsetRef.current = wrapOffset(offsetRef.current, halfWidth);
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      } else {
        lastTimeRef.current = null;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      observer.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPaused]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
    };
    velocityRef.current = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const now = performance.now();
    const dx = e.clientX - drag.lastX;
    const dt = Math.max((now - drag.lastTime) / 1000, 0.008);

    const track = trackRef.current;
    if (track) {
      const halfWidth = track.scrollWidth / 2;
      offsetRef.current = wrapOffset(offsetRef.current - dx, halfWidth);
      track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
    }

    velocityRef.current = (-dx / dt) * 0.55;
    drag.lastX = e.clientX;
    drag.lastTime = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
    dragStateRef.current.active = false;
    dragStateRef.current.pointerId = null;
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    velocityRef.current = 0;
    offsetRef.current = wrapOffset(offsetRef.current + e.deltaX, halfWidth);
    track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
  };

  return (
    <section className="relative bg-white text-[#141210] pt-20 pb-14 sm:pt-24 sm:pb-16 border-t border-[#ebe4dc] overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans uppercase text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[0.015em]"
          >
            <span className="block">
              {language === 'en' ? 'TRUSTED BY' : 'SCELTI DA CHI'}
            </span>
            <span className="block">
              {language === 'en' ? 'ENGINEERING LEADERS' : 'GUIDA L’INNOVAZIONE'}
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-3 self-start sm:self-auto rounded-full border border-[#dfd4c5] border-b-[3px] border-b-[#c9b9a3] bg-gradient-to-b from-white to-[#FAF7F2] px-4 py-2 shadow-[0_8px_20px_rgba(30,22,14,0.08)]"
          >
            <div className="flex items-center gap-1 text-[#C49A6C]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="fill-current" />
              ))}
            </div>
            <span className="text-[12.5px] font-medium tracking-[0.04em] text-[#2b2621]">
              5.0 {language === 'en' ? '· 40+ Platforms Delivered' : '· 40+ Piattaforme Consegnate'}
            </span>
          </motion.div>
        </div>

        {/* Interactive Swipeable & Draggable 3D Review Carousel */}
        <div
          ref={viewportRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onWheel={handleWheel}
          style={{ touchAction: 'pan-y' }}
          className={`relative w-full overflow-hidden py-6 sm:py-8 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-14 bg-gradient-to-r from-white via-white/80 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 bg-gradient-to-l from-white via-white/80 to-transparent" />

          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-6 sm:gap-7 will-change-transform"
          >
            {carouselReviews.map((review, idx) => (
              <ReviewCard3D key={`${review.id}-${idx}`} review={review} language={language} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
