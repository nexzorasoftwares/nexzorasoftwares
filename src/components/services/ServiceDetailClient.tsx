'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { SERVICES_DATA, ServiceDetailData, ServiceSlug } from '@/data/services';
import { fetchServicesFromSupabase } from '@/lib/cms';
import { useLanguage } from '@/context/LanguageContext';
import { CtaSection } from '@/components/CtaSection';
import { WebSolutionsWheel } from '@/components/services/WebSolutionsWheel';
import { MobileAppsShowcase } from '@/components/services/MobileAppsShowcase';
import { SoftwareDeliverablesDeck } from '@/components/services/SoftwareDeliverablesDeck';
import { DeliveryProcessFlow } from '@/components/services/DeliveryProcessFlow';

export const ServiceDetailClient: React.FC<{ slug: ServiceSlug }> = ({ slug }) => {
  const { language } = useLanguage();
  const [services, setServices] = useState<ServiceDetailData[]>(SERVICES_DATA);

  useEffect(() => {
    fetchServicesFromSupabase().then(setServices);
  }, []);

  const currentIndex = services.findIndex((s) => s.slug === slug);
  const service = currentIndex >= 0 ? services[currentIndex] : services[0];

  return (
    <main className="bg-white text-[#0B0B0A] min-h-screen">
      {/* Top Hero Band (clean full-bleed transparent hero or split layout) */}
      {service.heroFullBleed ? (
        <section className="relative min-h-[520px] sm:h-[80vh] lg:h-screen w-full overflow-hidden bg-transparent flex items-center">
          <motion.div
            initial={{ scale: 1.03, opacity: 0.92 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 z-0"
          >
            <img
              src={service.heroImage}
              alt={language === 'en' ? service.titleEn : service.titleIt}
              className="h-full w-full object-cover object-[75%_bottom] sm:object-right-bottom"
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-white/92 via-white/75 to-white/25 sm:hidden"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 sm:h-24 bg-gradient-to-t from-white via-white/65 to-transparent"
          />

          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1320px] items-center px-5 sm:px-8 pt-24 pb-12 sm:pt-20 sm:pb-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[390px]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B0B0A]/65">
                {language === 'en' ? service.eyebrowEn : service.eyebrowIt}
              </p>

              <h1 className="mt-3 font-sans font-bold uppercase text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.04] tracking-[-0.025em] text-[#0B0B0A]">
                {language === 'en' ? service.titleEn : service.titleIt}
              </h1>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#2B2D30] font-normal">
                {language === 'en' ? service.taglineEn : service.taglineIt}
              </p>

              <div className="mt-7">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B0B0A] px-6 py-3 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#F5EFE6] transition-all duration-300 hover:bg-[#1E1C18] hover:scale-[1.02] shadow-[0_10px_24px_rgba(11,11,10,0.16)]"
                >
                  <span>{language === 'en' ? 'Start This Project' : 'Inizia Questo Progetto'}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      ) : (
      <section className="emerald-satin-bg text-white relative overflow-hidden border-b border-white/[0.08] pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          {/* Back Breadcrumb + Quick Service Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.16em] text-[#b8b0a5] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#C49A6C]" />
              <span>{language === 'en' ? 'All Services' : 'Tutti i Servizi'}</span>
            </Link>

            <div className="flex flex-wrap gap-2">
              {SERVICES_DATA.map((item) => {
                const active = item.slug === service.slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className={`rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-all backdrop-blur-md ${
                      active
                        ? 'border-[#014EFC] bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] text-white font-semibold'
                        : 'border-white/20 bg-black/45 text-[#d7cfc5] hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {language === 'en' ? item.titleEn : item.titleIt}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Hero Split Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C49A6C]/35 bg-[#C49A6C]/15 px-3.5 py-1.5 mb-5 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-[#C49A6C]" />
                <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#e7cca9] font-medium">
                  {language === 'en' ? service.eyebrowEn : service.eyebrowIt}
                </span>
              </div>

              <h1 className="font-sans font-semibold uppercase text-[40px] sm:text-[54px] lg:text-[62px] leading-[0.98] tracking-[-0.025em] bg-gradient-to-b from-white via-[#F5EFE6] to-[#B7AEA3] bg-clip-text text-transparent">
                {language === 'en' ? service.titleEn : service.titleIt}
              </h1>

              <p className="mt-4 text-[18px] sm:text-[20px] leading-[1.45] text-[#F5EFE6] font-normal max-w-[560px]">
                {language === 'en' ? service.taglineEn : service.taglineIt}
              </p>

              <p className="mt-4 text-[15px] leading-[1.72] text-[#c2bab0] font-light max-w-[540px]">
                {language === 'en' ? service.descriptionEn : service.descriptionIt}
              </p>

              {/* Key Stats Strip */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-[460px]">
                {service.stats.map((stat) => (
                  <div
                    key={stat.value}
                    className="rounded-xl border border-white/[0.12] bg-black/45 backdrop-blur-md px-3.5 py-3 last:col-span-2 sm:last:col-span-1"
                  >
                    <p className="font-sans text-[18px] sm:text-[20px] font-semibold text-[#00D4FF]">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#a79f95]">
                      {language === 'en' ? stat.labelEn : stat.labelIt}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] px-7 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white transition-all hover:scale-[1.02] shadow-[0_12px_32px_rgba(1,78,252,0.32)]"
                >
                  <span>{language === 'en' ? 'Start This Project' : 'Inizia Questo Progetto'}</span>
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 backdrop-blur-md px-6 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#F5EFE6] hover:bg-white hover:text-[#0d0c0b] transition-all"
                >
                  <span>{language === 'en' ? 'View Our Work' : 'Vedi I Nostri Lavori'}</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#101211] shadow-[0_28px_80px_rgba(0,0,0,0.65)] aspect-[16/11]">
                <img
                  src={service.heroImage}
                  alt={language === 'en' ? service.titleEn : service.titleIt}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      )}

      {service.slug === 'web-development' && <WebSolutionsWheel />}
      {service.slug === 'mobile-apps' && <MobileAppsShowcase />}
      {service.slug === 'software-development' && <SoftwareDeliverablesDeck />}

      {/* Core Deliverables Grid (replaced by custom visual showcases on web, mobile & software) */}
      {service.slug === 'ai-automation' && (
        <div className="bg-white text-[#0B0B0A]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
            <section className="py-16">
              <div className="mb-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B0B0A]/60 mb-2">
                  {language === 'en' ? 'WHAT WE DELIVER' : 'COSA REALIZZIAMO'}
                </p>
                <h2 className="font-sans font-semibold text-[28px] sm:text-[36px] tracking-[-0.02em] text-[#0B0B0A]">
                  {language === 'en'
                    ? `Included in ${service.titleEn}`
                    : `Incluso in ${service.titleIt}`}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {service.deliverables.map((item, idx) => (
                  <motion.div
                    key={item.titleEn}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] p-6 hover:border-[#0B0B0A]/35 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0B0B0A] mb-4" />
                    <h3 className="text-[17px] font-medium text-[#0B0B0A]">
                      {language === 'en' ? item.titleEn : item.titleIt}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[#4B4E52]">
                      {language === 'en' ? item.descEn : item.descIt}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Dark Curved Cascade Delivery Process Flow */}
      <DeliveryProcessFlow workflow={service.workflow} language={language} />

      <div className="bg-white text-[#0B0B0A]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pb-24">
          {/* Related Showcase Previews */}
          <section className="pt-16">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <h2 className="font-sans font-semibold text-[24px] sm:text-[30px] text-[#0B0B0A]">
                {language === 'en' ? 'Recent Highlights' : 'Progetti Recenti'}
              </h2>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-[#0B0B0A]/70 hover:text-[#0B0B0A] transition-colors"
              >
                <span>{language === 'en' ? 'Our Work' : 'I Nostri Lavori'}</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.showcaseImages.map((img) => {
                const isDeviceMockup =
                  service.slug === 'web-development' || service.slug === 'mobile-apps';
                return (
                  <div
                    key={img.label}
                    className="group overflow-hidden rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA]"
                  >
                    <div
                      className={`aspect-[16/10] overflow-hidden ${
                        isDeviceMockup
                          ? 'bg-gradient-to-b from-[#e8eaef] via-[#e3e5ea] to-[#d9dce2]'
                          : 'bg-[#F0F1F3]'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.label}
                        className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                          isDeviceMockup ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    </div>
                    <div className="px-4 py-3 text-[13.5px] font-medium text-[#0B0B0A]">
                      {img.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <CtaSection />
    </main>
  );
};
