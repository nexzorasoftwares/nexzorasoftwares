'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  type LucideIcon,
  Globe,
  Smartphone,
  Layers,
  Sparkles,
  Cloud,
  Building2,
  PenTool,
  PlugZap,
  Database,
  ShieldCheck,
  ShoppingBag,
  CreditCard,
  Blocks,
  TestTube2,
  Activity,
} from 'lucide-react';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

const iconMap: Record<string, LucideIcon> = {
  'web-apps': Globe,
  'mobile-apps': Smartphone,
  saas: Layers,
  'ai-ml': Sparkles,
  'cloud-devops': Cloud,
  enterprise: Building2,
  'ui-ux': PenTool,
  apis: PlugZap,
  'data-eng': Database,
  security: ShieldCheck,
  ecommerce: ShoppingBag,
  fintech: CreditCard,
  microservices: Blocks,
  qa: TestTube2,
  support: Activity,
};

export const CategoriesGrid: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].servicesPage;
  const [activeId, setActiveId] = useState<string>('ai-ml');

  return (
    <section className="bg-white text-[#0B0B0A] pt-14 sm:pt-20 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-16"
        >
          <h2 className="font-sans uppercase text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[0.015em] text-[#0B0B0A]">
            <span className="block">{t.categoriesTitle1}</span>
            <span className="block">{t.categoriesTitle2}</span>
          </h2>
          <p className="mt-5 text-[14.5px] leading-[1.65] text-[#4B4E52] max-w-[440px]">
            {t.categoriesSub}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {t.categories.map((cat, idx) => {
            const Icon = iconMap[cat.id] || Layers;
            const isActive = activeId === cat.id;

            return (
              <motion.button
                key={cat.id}
                type="button"
                onMouseEnter={() => setActiveId(cat.id)}
                onClick={() => setActiveId(cat.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.025 }}
                className={`group flex flex-col items-center justify-center gap-3.5 rounded-lg border px-4 py-9 sm:py-11 text-center transition-all duration-300 ${
                  isActive
                    ? 'border-[#0B0B0A]/65 bg-[#F5F6F7] shadow-[0_8px_24px_rgba(11,11,10,0.06)]'
                    : 'border-[#0B0B0A]/10 bg-[#FAFAFA] hover:border-[#0B0B0A]/30 hover:bg-[#F4F5F6]'
                }`}
              >
                <span
                  className={`transition-colors duration-300 ${
                    isActive ? 'text-[#0B0B0A]' : 'text-[#5A5D62] group-hover:text-[#0B0B0A]'
                  }`}
                >
                  <Icon size={24} strokeWidth={1.25} />
                </span>
                <span
                  className={`text-[12.5px] tracking-[0.02em] transition-colors duration-300 ${
                    isActive ? 'text-[#0B0B0A] font-medium' : 'text-[#2B2D30] group-hover:text-[#0B0B0A]'
                  }`}
                >
                  {cat.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
