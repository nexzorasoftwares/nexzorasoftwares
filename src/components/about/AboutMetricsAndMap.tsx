'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const AnimatedCounter: React.FC<{ target: number; suffix?: string }> = ({
  target,
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setVal(Math.round(target * progress));
      if (frame >= totalFrames) {
        setVal(target);
        clearInterval(timer);
      }
    }, 24);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

// Dot-matrix world continents (viewBox 0 0 1000 460)
const WorldDotMap: React.FC<{ language: 'en' | 'it' }> = ({ language }) => {
  const [activeHub, setActiveHub] = useState<string>('Europe & Milan HQ');

  // Compact procedural dot-matrix continents using clean bounding polygons
  const regions: {
    id: string;
    labelEn: string;
    labelIt: string;
    highlighted?: boolean;
    boxes: [number, number, number, number][]; // [x1, y1, x2, y2] in 1000x460 space
  }[] = [
    {
      id: 'na-north',
      labelEn: 'North America — New York, Miami & Aspen',
      labelIt: 'Nord America — New York, Miami & Aspen',
      highlighted: true,
      boxes: [
        [110, 42, 230, 88],
        [95, 88, 250, 128],
        [115, 128, 285, 178],
        [155, 178, 255, 212],
        [172, 212, 212, 240],
      ],
    },
    {
      id: 'sa',
      labelEn: 'South America',
      labelIt: 'Sud America',
      boxes: [
        [248, 255, 315, 295],
        [242, 295, 342, 345],
        [262, 345, 325, 388],
        [272, 388, 300, 432],
      ],
    },
    {
      id: 'europe',
      labelEn: 'Europe & Milan HQ — Italy, France, UK, Switzerland, Monaco',
      labelIt: 'Europa & Sede di Milano — Italia, Francia, UK, Svizzera, Monaco',
      highlighted: true,
      boxes: [
        [458, 66, 540, 108],
        [446, 108, 560, 154],
        [454, 154, 545, 184],
      ],
    },
    {
      id: 'eurasia',
      labelEn: 'Eastern Europe & Eurasia',
      labelIt: 'Europa Orientale ed Eurasia',
      highlighted: true,
      boxes: [
        [560, 58, 795, 118],
        [555, 118, 745, 162],
        [585, 162, 695, 195],
      ],
    },
    {
      id: 'africa',
      labelEn: 'Mediterranean & Africa',
      labelIt: 'Mediterraneo & Africa',
      boxes: [
        [442, 200, 565, 255],
        [462, 255, 582, 310],
        [492, 310, 558, 368],
      ],
    },
    {
      id: 'middle-east',
      labelEn: 'Middle East — Dubai, Doha & Riyadh',
      labelIt: 'Medio Oriente — Dubai, Doha & Riyadh',
      highlighted: true,
      boxes: [
        [556, 192, 622, 242],
      ],
    },
    {
      id: 'asia',
      labelEn: 'Asia Pacific — Hong Kong, Singapore & Tokyo',
      labelIt: 'Asia Pacifico — Hong Kong, Singapore & Tokyo',
      boxes: [
        [668, 158, 808, 222],
        [710, 222, 790, 268],
        [818, 148, 848, 192],
      ],
    },
    {
      id: 'oceania',
      labelEn: 'Oceania',
      labelIt: 'Oceania',
      boxes: [
        [758, 326, 855, 386],
        [868, 376, 892, 408],
      ],
    },
  ];

  // Generate clean halftone dots on a 10px lattice
  const dots: { x: number; y: number; regionId: string; highlighted: boolean }[] = [];
  const step = 9;
  for (let x = 80; x <= 905; x += step) {
    for (let y = 40; y <= 435; y += step) {
      // Deterministic organic shoreline sculpting
      const wave = Math.sin(x * 0.045) * 9 + Math.cos(y * 0.06) * 8;
      for (const reg of regions) {
        const hit = reg.boxes.some(
          ([x1, y1, x2, y2]) =>
            x >= x1 + wave * 0.4 &&
            x <= x2 + wave * 0.4 &&
            y >= y1 + wave * 0.3 &&
            y <= y2 + wave * 0.3
        );
        if (hit) {
          dots.push({ x, y, regionId: reg.id, highlighted: Boolean(reg.highlighted) });
          break;
        }
      }
    }
  }

  return (
    <div className="mt-16 sm:mt-24">
      <div className="relative mx-auto max-w-[1040px]">
        <svg
          viewBox="0 0 1000 460"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Global project delivery footprint"
        >
          {dots.map((d, i) => (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={d.highlighted ? 2.15 : 1.75}
              fill={d.highlighted ? '#1C1714' : '#968B81'}
              fillOpacity={d.highlighted ? 0.88 : 0.55}
              className="cursor-pointer transition-opacity duration-200 hover:fill-opacity-100"
              onMouseEnter={() => {
                const found = regions.find((r) => r.id === d.regionId);
                if (found) {
                  setActiveHub(language === 'en' ? found.labelEn : found.labelIt);
                }
              }}
            />
          ))}

          {/* Milan HQ Terracotta Pin */}
          <g transform="translate(502, 146)">
            <circle r="9" fill="#B84B27" fillOpacity="0.22" />
            <circle r="4" fill="#B84B27" />
          </g>
        </svg>

        <div className="mt-4 flex justify-center">
          <span className="inline-block rounded-[4px] border border-[#a99d93]/70 bg-[#cfc4b9]/65 px-4 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#2b2520]">
            {activeHub}
          </span>
        </div>
      </div>
    </div>
  );
};

export const AboutMetricsAndMap: React.FC = () => {
  const { language } = useLanguage();

  const metrics =
    language === 'en'
      ? [
          {
            value: 150,
            suffix: '+',
            title: 'Software Releases',
            desc: 'Shipped across SaaS platforms, enterprise cloud systems, and mobile AI apps.',
          },
          {
            value: 60,
            suffix: 'M+',
            title: 'Monthly API Requests',
            desc: 'Across mission-critical digital platforms where uptime and sub-second speed are imperative.',
          },
          {
            value: 19,
            suffix: '',
            title: 'Countries worldwide',
            desc: 'Global engineering teams and client deployments delivered with uncompromising reliability.',
          },
        ]
      : [
          {
            value: 150,
            suffix: '+',
            title: 'Prodotti Rilasciati',
            desc: 'Sviluppati tra piattaforme SaaS, sistemi enterprise cloud e app mobile AI.',
          },
          {
            value: 60,
            suffix: 'M+',
            title: 'Richieste API Mensili',
            desc: 'Su piattaforme digitali critiche dove affidabilità e velocità sono essenziali.',
          },
          {
            value: 19,
            suffix: '',
            title: 'Paesi nel mondo',
            desc: 'Deploy globali e team distribuiti gestiti con massima qualità e rigore.',
          },
        ];

  const heroCopy =
    language === 'en'
      ? {
          eyebrow: 'ABOUT NEXZORA SOFTWARES',
          title: 'ENGINEERING DIGITAL PRODUCTS THAT SCALE',
          desc: 'We engineer custom web platforms, mobile apps, and AI automation systems built for speed and scale.',
          cta: 'START A PROJECT',
        }
      : {
          eyebrow: 'CHI È NEXZORA SOFTWARES',
          title: 'SVILUPPIAMO PRODOTTI DIGITALI CHE SCALANO',
          desc: 'Progettiamo piattaforme web, app mobile e sistemi AI su misura pensati per velocità e scalabilità.',
          cta: 'INIZIA UN PROGETTO',
        };

  return (
    <section className="bg-[#C4B8AE] text-[#141210] pt-28 sm:pt-32 pb-20 sm:pb-28 overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top About Hero Split: Text + CTA Left, Transparent Workstation Cutout Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#4b443e]">
              {heroCopy.eyebrow}
            </p>

            <h1 className="mt-3 font-sans font-bold uppercase text-[34px] sm:text-[42px] lg:text-[46px] leading-[1.06] tracking-[-0.02em] text-[#110f0d]">
              {heroCopy.title}
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-[#352f2a] max-w-[490px]">
              {heroCopy.desc}
            </p>

            <div className="mt-8">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#110f0d] px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_28px_rgba(17,15,13,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#24201c]"
              >
                <span>{heroCopy.cta}</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex justify-center lg:justify-end"
          >
            <img
              src="https://ik.imagekit.io/9nkmdolzh/md-softwares/images/about/nexzora-workstation.png"
              alt="Nexzora Softwares Studio Workstation"
              className="w-full max-w-[740px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(20,16,12,0.2)]"
            />
          </motion.div>
        </div>

        {/* 3 KPI Metric Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {metrics.map((m, idx) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              className="rounded-lg border border-[#a99d93]/70 bg-[#c9bdb3]/50 p-7 sm:p-9 flex flex-col justify-between min-h-[220px]"
            >
              <div className="font-sans text-[48px] sm:text-[56px] leading-none text-[#110f0d] tracking-tight">
                <AnimatedCounter target={m.value} suffix={m.suffix} />
              </div>

              <div className="mt-10">
                <h2 className="text-[17px] sm:text-[18px] font-semibold text-[#181512]">{m.title}</h2>
                <p className="mt-2.5 text-[15.5px] sm:text-[16px] leading-[1.6] text-[#4b443e]">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Halftone Dotted World Footprint Map */}
        <WorldDotMap language={language} />
      </div>
    </section>
  );
};
