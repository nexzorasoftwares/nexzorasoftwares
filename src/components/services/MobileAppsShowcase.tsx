'use client';

import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  BellRing,
  CalendarCheck,
  Fingerprint,
  Rocket,
  ShoppingBag,
  WifiOff,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface MobileFeature {
  id: string;
  num: string;
  icon: LucideIcon;
  image: string;
  titleEn: string;
  titleIt: string;
  descEn: string;
  descIt: string;
}

const MOBILE_FEATURES: MobileFeature[] = [
  {
    id: 'commerce',
    num: '01',
    icon: ShoppingBag,
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/n-flowers-app.png',
    titleEn: 'Consumer & Commerce Apps',
    titleIt: 'App Consumer & Shopping',
    descEn: 'One-tap checkout, wishlist sync, order tracking, and personalized product feeds.',
    descIt: 'Checkout rapido, lista desideri sincronizzata, tracking ordini e feed personalizzati.',
  },
  {
    id: 'booking',
    num: '02',
    icon: CalendarCheck,
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/night-pub-app.png',
    titleEn: 'Booking & Hospitality Apps',
    titleIt: 'App Prenotazioni & Eventi',
    descEn: 'Table/event booking, digital passes, QR check-in, and real-time availability.',
    descIt: 'Prenotazione tavoli o eventi, pass digitali, QR check-in e disponibilità live.',
  },
  {
    id: 'offline',
    num: '03',
    icon: WifiOff,
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/mobile-apps-showcase.png',
    titleEn: 'Offline-First Data Sync',
    titleIt: 'Sincronizzazione Offline-First',
    descEn: 'Local encrypted caching so users stay productive even on unstable mobile networks.',
    descIt: 'Cache locale cifrata per lavorare senza interruzioni anche con rete debole.',
  },
  {
    id: 'push',
    num: '04',
    icon: BellRing,
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/mobile-apps-showcase.png',
    titleEn: 'Push & In-App Messaging',
    titleIt: 'Notifiche Push & Chat',
    descEn: 'Targeted transactional alerts, order updates, and real-time WebSocket chat threads.',
    descIt: 'Notifiche transazionali mirate, aggiornamenti ordini e chat in tempo reale.',
  },
  {
    id: 'biometric',
    num: '05',
    icon: Fingerprint,
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/seerat-cloths-app.png',
    titleEn: 'Biometric Auth & Payments',
    titleIt: 'Accesso Biometrico & Pagamenti',
    descEn: 'FaceID / TouchID onboarding, Apple Pay, Google Pay, UPI, and Stripe mobile SDKs.',
    descIt: 'Accesso FaceID / TouchID, Apple Pay, Google Pay e SDK di pagamento sicuri.',
  },
  {
    id: 'store',
    num: '06',
    icon: Rocket,
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/n-flowers-app.png',
    titleEn: 'App Store & Play Publishing',
    titleIt: 'Pubblicazione Store',
    descEn: 'End-to-end store compliance, TestFlight/beta pipelines, and automated OTA updates.',
    descIt: 'Gestione completa review App Store / Play Store, beta testing e aggiornamenti OTA.',
  },
];

export const MobileAppsShowcase: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState<string>('commerce');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 22,
    mass: 0.7,
  });

  const phoneFloatY = useTransform(smoothScroll, [0, 1], [32, -32]);
  const phoneRotate = useTransform(smoothScroll, [0, 0.5, 1], [-2, 0, 2]);

  const activeFeature =
    MOBILE_FEATURES.find((item) => item.id === activeId) || MOBILE_FEATURES[0];

  return (
    <section
      ref={sectionRef}
      className="relative bg-white text-[#0B0B0A] py-16 sm:py-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Centered Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0B0B0A]/60">
            {language === 'en' ? 'INCLUDED IN MOBILE APPS' : 'INCLUSO IN APP MOBILE'}
          </p>
          <h2 className="mt-3 font-sans font-bold text-[30px] sm:text-[40px] lg:text-[44px] leading-[1.1] tracking-[-0.025em] text-[#0B0B0A]">
            {language === 'en'
              ? 'Tactile Mobile Experiences Built to Retain'
              : 'Esperienze Mobile Progettate per Fidelizzare'}
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16.5px] leading-[1.7] text-[#3B3E42]">
            {language === 'en'
              ? 'Hover or tap any capability below to preview how our iOS and Android engineering comes together in production.'
              : 'Passa sopra o seleziona una funzionalità per vedere come prendono forma le nostre app iOS e Android.'}
          </p>
        </motion.div>

        {/* Split Stage: Frameless Transparent Phone Left + Interactive Capability Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Frameless Scroll-Floating Transparent App Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              style={{ y: phoneFloatY, rotate: phoneRotate }}
              className="relative w-full max-w-[300px] sm:max-w-[360px] h-[360px] sm:h-[520px] flex items-center justify-center will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeFeature.id + activeFeature.image}
                  src={activeFeature.image}
                  alt={language === 'en' ? activeFeature.titleEn : activeFeature.titleIt}
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.03, y: -12 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-full max-w-full w-auto h-auto object-contain drop-shadow-[0_26px_42px_rgba(11,11,10,0.18)]"
                />
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right: 6 Interactive Staggered Capability Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {MOBILE_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              const isActive = item.id === activeId;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className={`group text-left rounded-2xl border p-6 transition-all duration-300 ${
                    isActive
                      ? 'border-[#0B0B0A] bg-[#0B0B0A] text-white shadow-[0_18px_42px_rgba(11,11,10,0.18)] -translate-y-1'
                      : 'border-[#0B0B0A]/10 bg-[#FAFAFA] text-[#0B0B0A] hover:border-[#0B0B0A]/35 hover:bg-white hover:shadow-[0_10px_28px_rgba(11,11,10,0.06)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isActive
                          ? 'bg-gradient-to-br from-[#008AE6] via-[#014EFC] to-[#A602F5] text-white'
                          : 'bg-white border border-[#0B0B0A]/10 text-[#0B0B0A] group-hover:bg-[#014EFC]/15'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                    </span>

                    <span
                      className={`font-sans tabular-nums text-[11px] font-semibold ${
                        isActive ? 'text-[#00D4FF]' : 'text-[#0B0B0A]/40'
                      }`}
                    >
                      {item.num}
                    </span>
                  </div>

                  <h3
                    className={`text-[16.5px] font-semibold tracking-[-0.01em] ${
                      isActive ? 'text-white' : 'text-[#0B0B0A]'
                    }`}
                  >
                    {language === 'en' ? item.titleEn : item.titleIt}
                  </h3>

                  <p
                    className={`mt-2 text-[13.5px] leading-[1.6] ${
                      isActive ? 'text-[#C8CDD2]' : 'text-[#4B4E52]'
                    }`}
                  >
                    {language === 'en' ? item.descEn : item.descIt}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
