'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

const SERVICE_DROPDOWN_ITEMS = [
  {
    id: 'web-dev',
    labelEn: 'Web Development',
    labelIt: 'Sviluppo Web',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-saas.jpg',
    href: '/services/web-development',
  },
  {
    id: 'mobile-apps',
    labelEn: 'Mobile Apps',
    labelIt: 'App Mobile',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-mobile.jpg',
    href: '/services/mobile-apps',
  },
  {
    id: 'ai-automation',
    labelEn: 'AI & Automation',
    labelIt: 'AI & Automazione',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-ai.jpg',
    href: '/services/ai-automation',
  },
  {
    id: 'software-dev',
    labelEn: 'Software Development',
    labelIt: 'Sviluppo Software',
    image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/engineer-desk.jpg',
    href: '/services/software-development',
  },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname() || '/';
  const { language } = useLanguage();
  const t = translations[language].nav;

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const diff = latest - lastY.current;
    if (latest < 45) {
      setHidden(false);
    } else if (diff > 4 && latest > 70 && !mobileOpen) {
      setHidden(true);
      setServicesOpen(false);
    } else if (diff < -4) {
      setHidden(false);
    }
    lastY.current = latest;
  });

  const links = [
    { label: t.home, href: '/' },
    { label: t.services, href: '/services' },
    { label: language === 'en' ? 'Our Work' : 'I Nostri Lavori', href: '/projects' },
    { label: language === 'en' ? 'Our Blogs' : 'I Nostri Blog', href: '/blogs' },
    { label: t.about, href: '/about' },
  ];

  const isActive = (href: string) => {
    if (href === '/projects') {
      return (
        pathname === '/projects' ||
        pathname.startsWith('/projects/') ||
        pathname === '/work' ||
        pathname.startsWith('/work/')
      );
    }
    if (href === '/services') {
      return pathname === '/services' || pathname.startsWith('/services/');
    }
    if (href === '/blogs') {
      return pathname === '/blogs' || pathname.startsWith('/blogs/');
    }
    return pathname === href;
  };

  if (pathname === '/' || pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{
          opacity: hidden ? 0 : 1,
          y: hidden ? -84 : 0,
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed top-0 left-0 right-0 z-50 w-full border-b border-white/15 bg-[#0d0c0b]/45 backdrop-blur-sm shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 py-2.5"
        >
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center hover:opacity-85 transition-opacity shrink-0"
          >
            <img
              src="/images/nexzora-logo.png"
              alt="Nexzora"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            {links.map((item) => {
              if (item.href === '/services') {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className={`inline-flex items-center gap-1.5 text-[14.5px] lg:text-[15px] tracking-[0.02em] transition-colors ${
                        isActive(item.href) || servicesOpen
                          ? 'text-white font-medium'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.97 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 top-full pt-3.5 z-50"
                        >
                          <div className="w-[310px] rounded-2xl bg-white p-2.5 text-[#0B0B0A] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-black/5">
                            {SERVICE_DROPDOWN_ITEMS.map((sub) => (
                              <Link
                                key={sub.id}
                                href={sub.href}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-center gap-3.5 rounded-xl px-2.5 py-2.5 transition-colors duration-150 hover:bg-[#F5F5F5]"
                              >
                                <div className="h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[#F5F5F5]">
                                  <img
                                    src={sub.image}
                                    alt={language === 'en' ? sub.labelEn : sub.labelIt}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                </div>
                                <span className="text-[14.5px] font-medium text-[#171717] group-hover:text-black">
                                  {language === 'en' ? sub.labelEn : sub.labelIt}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[14.5px] lg:text-[15px] tracking-[0.02em] transition-colors ${
                    isActive(item.href)
                      ? 'text-white font-medium'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className={`rounded-[3px] border px-5 py-2 text-[12px] font-medium tracking-[0.12em] uppercase transition-all ${
                pathname === '/contact'
                  ? 'border-white bg-white text-[#050505]'
                  : 'border-white/25 bg-white/[0.04] text-[#F5F5F5] hover:bg-white hover:text-[#050505]'
              }`}
            >
              {t.contact}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden text-white p-2 -mr-1.5 rounded-md hover:bg-white/10 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-[68px] z-50 max-h-[calc(100vh-84px)] overflow-y-auto rounded-md border border-white/15 bg-[#0A0A0A]/95 p-6 backdrop-blur-lg shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {links.map((item) => {
                if (item.href === '/services') {
                  return (
                    <div key={item.href} className="flex flex-col">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`text-left text-base tracking-wide ${
                            isActive(item.href) ? 'text-white font-medium' : 'text-[#9A9A9A]'
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          aria-label="Toggle Services Submenu"
                          className="p-1 text-[#9A9A9A] hover:text-white"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileServicesOpen ? 'rotate-180 text-white' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden mt-2.5 rounded-xl bg-white p-2 space-y-1"
                          >
                            {SERVICE_DROPDOWN_ITEMS.map((sub) => (
                              <Link
                                key={sub.id}
                                href={sub.href}
                                onClick={() => {
                                  setMobileServicesOpen(false);
                                  setMobileOpen(false);
                                }}
                                className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-[#F5F5F5]"
                              >
                                <img
                                  src={sub.image}
                                  alt={language === 'en' ? sub.labelEn : sub.labelIt}
                                  className="h-9 w-12 shrink-0 rounded-md object-cover border border-black/10"
                                />
                                <span className="text-[13.5px] font-medium text-[#171717]">
                                  {language === 'en' ? sub.labelEn : sub.labelIt}
                                </span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-left text-base tracking-wide ${
                      isActive(item.href) ? 'text-white font-medium' : 'text-[#9A9A9A]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-1 border-t border-white/10 flex justify-end">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[3px] border border-white/30 bg-white text-[#050505] px-4 py-2 text-xs font-medium tracking-[0.12em] hover:bg-[#E5E5E5] transition-colors"
                >
                  {t.contact}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
