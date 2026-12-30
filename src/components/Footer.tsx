'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone } from 'lucide-react';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';
import { SocialIcon } from '@/components/SocialIcon';
import { DEFAULT_SOCIAL_LINKS, SocialLinkItem } from '@/lib/social-links';

export const Footer: React.FC = () => {
  const pathname = usePathname() || '/';
  const { language } = useLanguage();
  const t = translations[language];
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>(DEFAULT_SOCIAL_LINKS);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    let active = true;
    fetch('/api/social-links', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.links)) {
          setSocialLinks(data.links);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const visibleSocialLinks = socialLinks.filter((item) => item.visible);

  return (
    <footer className="relative z-30 bg-[#05070F] text-white pt-16 sm:pt-20 pb-8 border-t border-white/[0.08] overflow-hidden">
      {/* Subtle Nexzora ambient radial glows & top accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 55% 60% at 15% 18%, rgba(0, 212, 255, 0.08), transparent 65%), radial-gradient(ellipse 50% 55% at 85% 22%, rgba(166, 2, 245, 0.08), transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14 pb-14">
          {/* Left Brand & Direct Contact Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block text-left group">
              <img
                src="/images/nexzora-logo.png"
                alt="Nexzora Softwares"
                className="h-12 sm:h-14 w-auto object-contain transition-opacity group-hover:opacity-85"
              />
            </Link>

            <p className="mt-5 max-w-[370px] text-[15px] sm:text-[15.5px] leading-[1.68] text-[#A4B0C4]">
              {t.footer.tagline}
            </p>

            <div className="mt-7 flex flex-col gap-3 max-w-[340px]">
              <a
                href="mailto:nexzorasoftwares@gmail.com"
                className="group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 text-[14.5px] sm:text-[15px] text-[#DCE3F0] transition-all duration-200 hover:border-[#00D4FF]/40 hover:bg-[#0A1328]/70 hover:text-white"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00D4FF]/25 bg-[#091229] text-[#00D4FF] transition-all duration-200 group-hover:border-[#00D4FF]/60 group-hover:shadow-[0_0_16px_rgba(0,212,255,0.22)]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="truncate">nexzorasoftwares@gmail.com</span>
              </a>

              <a
                href="tel:6201069758"
                className="group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 text-[14.5px] sm:text-[15px] text-[#DCE3F0] transition-all duration-200 hover:border-[#00D4FF]/40 hover:bg-[#0A1328]/70 hover:text-white"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#00D4FF]/25 bg-[#091229] text-[#00D4FF] transition-all duration-200 group-hover:border-[#00D4FF]/60 group-hover:shadow-[0_0_16px_rgba(0,212,255,0.22)]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>+91 62010 69758</span>
              </a>
            </div>
          </div>

          {/* Right Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-10 md:pt-2">
            <div>
              <h4 className="mb-5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-white">
                {t.footer.menu}
              </h4>
              <ul className="space-y-3 text-[15px] text-[#B8C2D4]">
                <li>
                  <Link href="/" className="hover:text-[#00D4FF] transition-colors">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#00D4FF] transition-colors">
                    {t.nav.services}
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-[#00D4FF] transition-colors">
                    {t.nav.work}
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="hover:text-[#00D4FF] transition-colors">
                    {language === 'en' ? 'Our Blogs' : 'I Nostri Blog'}
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#00D4FF] transition-colors">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#00D4FF] transition-colors">
                    {language === 'en' ? 'Contact' : 'Contatti'}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-white">
                {t.footer.legal}
              </h4>
              <ul className="space-y-3 text-[15px] text-[#B8C2D4]">
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#00D4FF] transition-colors">
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link href="/cookie-policy" className="hover:text-[#00D4FF] transition-colors">
                    {t.footer.cookies}
                  </Link>
                </li>
              </ul>
            </div>

            {visibleSocialLinks.length > 0 && (
              <div className="col-span-2 sm:col-span-1">
                <h4 className="mb-5 text-[11.5px] font-bold uppercase tracking-[0.2em] text-white">
                  {t.footer.social}
                </h4>
                <ul className="space-y-3 text-[15px] text-[#B8C2D4]">
                  {visibleSocialLinks.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2.5 hover:text-[#00D4FF] transition-colors"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#A4B0C4] transition-colors group-hover:border-[#00D4FF]/45 group-hover:text-[#00D4FF]">
                          <SocialIcon icon={item.icon} />
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#7D899E]">
        <span>{t.footer.copyright}</span>
        <span>{t.footer.credit}</span>
      </div>
    </footer>
  );
};
