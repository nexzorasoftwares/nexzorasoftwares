'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, MotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

interface MoodboardItem {
  id: string;
  gridClass: string;
  image: string;
  title: string;
  fit: 'cover' | 'contain';
  stackRotate: number;
  stackZ: number;
  dealWindow: [number, number];
}

const MOODBOARD_ITEMS: MoodboardItem[] = [
  {
    id: '5star-hotel-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/5star-hotel-web.jpg',
    title: '5Star Hotel',
    fit: 'contain',
    gridClass: 'md:col-start-1 md:col-span-4 md:row-start-1 md:row-span-2',
    stackRotate: -6,
    stackZ: 3,
    dealWindow: [0.56, 0.88],
  },
  {
    id: 'n-flowers-app',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/n-flowers-app.jpg',
    title: 'N Flowers App',
    fit: 'cover',
    gridClass: 'md:col-start-5 md:col-span-2 md:row-start-1 md:row-span-4',
    stackRotate: 4,
    stackZ: 10,
    dealWindow: [0.42, 0.78],
  },
  {
    id: 'disneyland-park-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/disneyland-park-web.jpg',
    title: 'Disneyland Park Project',
    fit: 'contain',
    gridClass: 'md:col-start-7 md:col-span-2 md:row-start-1 md:row-span-4',
    stackRotate: -3,
    stackZ: 8,
    dealWindow: [0.36, 0.72],
  },
  {
    id: 'red-pub-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/red-pub-web.jpg',
    title: 'Red Pub Project',
    fit: 'contain',
    gridClass: 'md:col-start-9 md:col-span-2 md:row-start-1 md:row-span-2',
    stackRotate: 7,
    stackZ: 5,
    dealWindow: [0.5, 0.84],
  },
  {
    id: 'seerat-cloths-app',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/seerat-cloths-app.jpg',
    title: 'Seerat Cloths App',
    fit: 'contain',
    gridClass: 'md:col-start-11 md:col-span-2 md:row-start-1 md:row-span-4',
    stackRotate: -5,
    stackZ: 6,
    dealWindow: [0.46, 0.82],
  },
  {
    id: 'dj-music-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/dj-music-web.jpg',
    title: 'DJ Music',
    fit: 'contain',
    gridClass: 'md:col-start-1 md:col-span-2 md:row-start-3 md:row-span-2',
    stackRotate: 5,
    stackZ: 7,
    dealWindow: [0.38, 0.74],
  },
  {
    id: 'woodfast-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/woodfast-web.jpg',
    title: 'WoodFast',
    fit: 'contain',
    gridClass: 'md:col-start-3 md:col-span-2 md:row-start-3 md:row-span-2',
    stackRotate: -8,
    stackZ: 9,
    dealWindow: [0.28, 0.64],
  },
  {
    id: 'night-pub-app',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/night-pub-app.jpg',
    title: 'Night Pub Project',
    fit: 'cover',
    gridClass: 'md:col-start-9 md:col-span-2 md:row-start-3 md:row-span-4',
    stackRotate: 3,
    stackZ: 11,
    dealWindow: [0.3, 0.68],
  },
  {
    id: 'nikaah-matrimony-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/nikaah-matrimony-web.jpg',
    title: 'NikaahMatrimony',
    fit: 'contain',
    gridClass: 'md:col-start-1 md:col-span-4 md:row-start-5 md:row-span-2',
    stackRotate: -4,
    stackZ: 12,
    dealWindow: [0.18, 0.56],
  },
  {
    id: 'cake-center-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/cake-center-web.jpg',
    title: 'Cake Center',
    fit: 'contain',
    gridClass: 'md:col-start-5 md:col-span-2 md:row-start-5 md:row-span-2',
    stackRotate: 6,
    stackZ: 4,
    dealWindow: [0.14, 0.5],
  },
  {
    id: 'car-repairing-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/car-repairing-web.jpg',
    title: 'Car Repairing',
    fit: 'contain',
    gridClass: 'md:col-start-7 md:col-span-2 md:row-start-5 md:row-span-2',
    stackRotate: -7,
    stackZ: 13,
    dealWindow: [0.1, 0.44],
  },
  {
    id: 'house-electric-web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/house-electric-web.jpg',
    title: 'House-Electric',
    fit: 'contain',
    gridClass: 'md:col-start-11 md:col-span-2 md:row-start-5 md:row-span-2',
    stackRotate: 4,
    stackZ: 14,
    dealWindow: [0.02, 0.34],
  },
];

interface OffsetCoord {
  dx: number;
  dy: number;
}

interface BentoCardProps {
  item: MoodboardItem;
  offset: OffsetCoord;
  isStackedLayout: boolean;
  progress: MotionValue<number>;
  registerRef: (el: HTMLDivElement | null) => void;
}

const BentoDealCard: React.FC<BentoCardProps> = ({
  item,
  offset,
  isStackedLayout,
  progress,
  registerRef,
}) => {
  const [start, end] = item.dealWindow;

  const x = useTransform(progress, [start, end], isStackedLayout ? [offset.dx, 0] : [0, 0]);
  const y = useTransform(progress, [start, end], isStackedLayout ? [offset.dy, 0] : [0, 0]);
  const scale = useTransform(progress, [start, end], isStackedLayout ? [0.42, 1] : [1, 1]);
  const rotate = useTransform(
    progress,
    [start, end],
    isStackedLayout ? [item.stackRotate, 0] : [0, 0]
  );

  const renderInner = () => (
    <div
      className={`relative h-full w-full ${
        item.fit === 'contain'
          ? 'bg-gradient-to-b from-[#e8eaef] via-[#e3e5ea] to-[#d9dce2]'
          : 'bg-[#121214]'
      }`}
    >
      <img
        src={item.image}
        alt={item.title}
        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
          item.fit === 'contain' ? 'object-contain' : 'object-cover object-center'
        }`}
      />
    </div>
  );

  return (
    <motion.div
      ref={registerRef}
      style={{
        x,
        y,
        scale,
        rotate,
        zIndex: item.stackZ,
      }}
      className={`${item.gridClass} group relative aspect-[4/3] sm:aspect-[16/10] md:aspect-auto md:min-h-0 overflow-hidden rounded-xl sm:rounded-2xl shadow-[0_18px_40px_rgba(0,0,0,0.65)] will-change-transform`}
    >
      {renderInner()}
    </motion.div>
  );
};

export const StudioMoodboardSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [offsets, setOffsets] = useState<OffsetCoord[]>(() =>
    MOODBOARD_ITEMS.map(() => ({ dx: 0, dy: 0 }))
  );
  const [isDesktop, setIsDesktop] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 22,
    mass: 0.7,
    restDelta: 0.0005,
  });

  useEffect(() => {
    const computeOffsets = () => {
      const gridEl = gridRef.current;
      const mdMatch = window.innerWidth >= 768;
      setIsDesktop(mdMatch);
      if (!gridEl || !mdMatch) return;

      const centerX = gridEl.clientWidth / 2;
      const centerY = gridEl.clientHeight / 2;

      const nextOffsets = MOODBOARD_ITEMS.map((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return { dx: 0, dy: 0 };
        const cardCenterX = el.offsetLeft + el.offsetWidth / 2;
        const cardCenterY = el.offsetTop + el.offsetHeight / 2;
        return {
          dx: centerX - cardCenterX,
          dy: centerY - cardCenterY,
        };
      });

      setOffsets(nextOffsets);
    };

    computeOffsets();
    window.addEventListener('resize', computeOffsets);
    return () => window.removeEventListener('resize', computeOffsets);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080808] text-white md:min-h-[260vh] border-t border-white/10 overflow-x-clip"
    >
      <div className="md:sticky md:top-0 md:min-h-screen flex flex-col justify-center pt-16 pb-14 sm:py-20 overflow-hidden">
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8">
          {/* Editorial Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-10 sm:mb-12">
            <div className="lg:col-span-7">
              <h2 className="font-sans text-[38px] sm:text-[50px] lg:text-[58px] leading-[1.04] tracking-[-0.025em] text-white">
                <span className="font-light text-white/85">
                  {language === 'en' ? 'Projects built ' : 'Progetti creati '}
                </span>
                <span className="font-extrabold text-white">
                  {language === 'en' ? 'for real growth' : 'per crescere'}
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 lg:pt-2">
              <p className="text-[14px] sm:text-[15px] leading-[1.6] text-white/75">
                {language === 'en'
                  ? 'Explore live websites, mobile apps, e-commerce stores, and custom software platforms delivered for growing brands across industries.'
                  : 'Esplorate siti web, app mobile, store e-commerce e piattaforme software su misura realizzate per brand in crescita in ogni settore.'}
              </p>
            </div>
          </div>

          {/* Interactive Center-Deck-to-Bento-Grid Canvas */}
          <div
            ref={gridRef}
            className="relative grid grid-cols-2 md:grid-cols-12 md:grid-rows-6 gap-3.5 sm:gap-4 md:h-[520px] lg:h-[580px]"
          >
            {MOODBOARD_ITEMS.map((item, idx) => (
              <BentoDealCard
                key={item.id}
                item={item}
                offset={offsets[idx] ?? { dx: 0, dy: 0 }}
                isStackedLayout={isDesktop}
                progress={smoothProgress}
                registerRef={(el) => {
                  cardRefs.current[idx] = el;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
