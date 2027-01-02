'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Menu, X } from 'lucide-react';
import { HERO_CONTENT } from './content';
import { useDeviceTier } from './hooks/useDeviceTier';
import { usePointerAndTouch } from './hooks/usePointerAndTouch';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import type { HeroAnimationState } from './types';

const LazyScene = dynamic(() => import('./Scene').then((m) => m.Scene), {
  ssr: false,
});

const FONT_HEADLINE = '"Space Grotesk", system-ui, sans-serif';
const FONT_BODY = '"Inter", system-ui, sans-serif';
const FONT_MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

const MonochromeCoreFallback: React.FC<{
  className?: string;
  dimmed?: boolean;
}> = ({ className = '', dimmed = false }) => (
  <svg
    viewBox="0 0 420 420"
    fill="none"
    aria-hidden="true"
    className={`select-none pointer-events-none ${dimmed ? 'opacity-45' : 'opacity-90'} ${className}`}
  >
    <defs>
      <radialGradient id="nxzCoreGlow" cx="42%" cy="38%" r="55%">
        <stop offset="0%" stopColor="#F5F5F5" stopOpacity="0.9" />
        <stop offset="42%" stopColor="#525252" stopOpacity="0.55" />
        <stop offset="85%" stopColor="#141414" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#050505" stopOpacity="1" />
      </radialGradient>
    </defs>

    {/* Outer tilted orbital rings */}
    <ellipse
      cx="210"
      cy="210"
      rx="185"
      ry="62"
      transform="rotate(-24 210 210)"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="1"
    />
    <ellipse
      cx="210"
      cy="210"
      rx="166"
      ry="56"
      transform="rotate(32 210 210)"
      stroke="rgba(255,255,255,0.18)"
      strokeWidth="1"
    />
    <ellipse
      cx="210"
      cy="210"
      rx="145"
      ry="48"
      transform="rotate(72 210 210)"
      stroke="rgba(255,255,255,0.16)"
      strokeWidth="1"
    />

    {/* Data packet dots */}
    <circle cx="372" cy="144" r="3.5" fill="#F5F5F5" />
    <circle cx="72" cy="128" r="3" fill="#F5F5F5" />
    <circle cx="255" cy="348" r="3" fill="#F5F5F5" />

    {/* Geodesic wireframe cage */}
    <circle
      cx="210"
      cy="210"
      r="116"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="1"
    />
    <polygon
      points="210,94 310,152 310,268 210,326 110,268 110,152"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="1"
    />
    <polygon
      points="210,94 275,180 210,326 145,180"
      stroke="rgba(255,255,255,0.16)"
      strokeWidth="1"
    />
    <line x1="110" y1="152" x2="310" y2="152" stroke="rgba(255,255,255,0.14)" />
    <line x1="110" y1="268" x2="310" y2="268" stroke="rgba(255,255,255,0.14)" />

    {/* Geodesic vertex nodes */}
    {[
      [210, 94],
      [310, 152],
      [310, 268],
      [210, 326],
      [110, 268],
      [110, 152],
    ].map(([cx, cy], idx) => (
      <circle key={idx} cx={cx} cy={cy} r="2.6" fill="#F5F5F5" />
    ))}

    {/* Inner liquid chrome sphere */}
    <circle
      cx="210"
      cy="210"
      r="82"
      fill="url(#nxzCoreGlow)"
      stroke="rgba(255,255,255,0.24)"
      strokeWidth="1"
    />
  </svg>
);

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const headlineWrapRef = useRef<HTMLDivElement | null>(null);
  const bodyBlockRef = useRef<HTMLDivElement | null>(null);
  const navBarRef = useRef<HTMLElement | null>(null);
  const loaderOverlayRef = useRef<HTMLDivElement | null>(null);
  const loaderLineRef = useRef<HTMLDivElement | null>(null);
  const scrollDarkenRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const primaryBtnRef = useRef<HTMLAnchorElement | null>(null);
  const secondaryBtnRef = useRef<HTMLAnchorElement | null>(null);

  const device = useDeviceTier();
  const reducedMotion = usePrefersReducedMotion();
  const pointerRef = usePointerAndTouch(
    heroRef,
    reducedMotion || device.isMobile
  );

  const [webglReady, setWebglReady] = useState(true);
  const [webglLost, setWebglLost] = useState(false);
  const [shouldRenderCanvas, setShouldRenderCanvas] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const animRef = useRef<HeroAnimationState>({
    introGridOpacity: 1,
    shardAssembly: 1,
    cageDraw: 1,
    ringsSweep: 1,
    scrollProgress: 0,
  });

  // Detect WebGL & lazy-mount 3D canvas after initial text paint
  useEffect(() => {
    setWebglReady(detectWebGLSupport());
    const id = window.requestAnimationFrame(() => {
      setShouldRenderCanvas(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Navbar glass backdrop on scroll
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pause 3D rendering when hero is off-screen or tab is hidden
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    io.observe(el);

    const onVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  // Custom ring cursor + magnetic pull (up to 8px) on desktop
  useEffect(() => {
    if (reducedMotion || !device.isDesktop) return;

    let rafId = 0;
    let ringX = -100;
    let ringY = -100;
    let ringScale = 1;

    const applyMagnetic = (
      el: HTMLAnchorElement | null,
      clientX: number,
      clientY: number,
      inside: boolean
    ) => {
      if (!el) return;
      if (!inside) {
        el.style.transform = 'translate3d(0px, 0px, 0)';
        return;
      }
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      const radius = 110;

      if (dist < radius && dist > 0.01) {
        const pull = (1 - dist / radius) * 8;
        const tx = (dx / dist) * pull;
        const ty = (dy / dist) * pull;
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      } else {
        el.style.transform = 'translate3d(0px, 0px, 0)';
      }
    };

    const tick = () => {
      const p = pointerRef.current;
      const ring = cursorRingRef.current;
      if (ring) {
        if (p.isPointerInside) {
          ringX += (p.clientX - ringX) * 0.18;
          ringY += (p.clientY - ringY) * 0.18;
          const targetScale = p.hoveringInteractive ? 1.85 : 1;
          ringScale += (targetScale - ringScale) * 0.18;
          ring.style.opacity = '1';
          ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
        } else {
          ring.style.opacity = '0';
        }
      }

      applyMagnetic(primaryBtnRef.current, p.clientX, p.clientY, p.isPointerInside);
      applyMagnetic(secondaryBtnRef.current, p.clientX, p.clientY, p.isPointerInside);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (primaryBtnRef.current) primaryBtnRef.current.style.transform = '';
      if (secondaryBtnRef.current) secondaryBtnRef.current.style.transform = '';
    };
  }, [device.isDesktop, pointerRef, reducedMotion]);

  // GSAP Intro Timeline (once per session) + ScrollTrigger pinning on desktop/tablet
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const headlineLines = headlineWrapRef.current?.querySelectorAll('.hero-headline-line');

      if (reducedMotion) {
        animRef.current.introGridOpacity = 1;
        animRef.current.shardAssembly = 1;
        animRef.current.cageDraw = 1;
        animRef.current.ringsSweep = 1;
        animRef.current.scrollProgress = 0;

        if (loaderOverlayRef.current) loaderOverlayRef.current.style.display = 'none';
        if (headlineLines) gsap.set(headlineLines, { yPercent: 0, opacity: 1 });
        if (bodyBlockRef.current) gsap.set(bodyBlockRef.current, { y: 0, opacity: 1 });
        if (navBarRef.current) gsap.set(navBarRef.current, { opacity: 1 });
        return;
      }

      let alreadyPlayed = false;
      try {
        alreadyPlayed = sessionStorage.getItem('nxz_hero_intro_played') === '1';
      } catch {
        alreadyPlayed = false;
      }

      if (alreadyPlayed) {
        animRef.current.introGridOpacity = 1;
        animRef.current.shardAssembly = 1;
        animRef.current.cageDraw = 1;
        animRef.current.ringsSweep = 1;
        if (loaderOverlayRef.current) loaderOverlayRef.current.style.display = 'none';
        if (headlineLines) gsap.set(headlineLines, { yPercent: 0, opacity: 1 });
        if (bodyBlockRef.current) gsap.set(bodyBlockRef.current, { y: 0, opacity: 1 });
        if (navBarRef.current) gsap.set(navBarRef.current, { opacity: 1 });
      } else {
        try {
          sessionStorage.setItem('nxz_hero_intro_played', '1');
        } catch {
          // Ignore storage write restriction
        }

        animRef.current.introGridOpacity = 0;
        animRef.current.shardAssembly = 0;
        animRef.current.cageDraw = 0;
        animRef.current.ringsSweep = 0;

        if (headlineLines) gsap.set(headlineLines, { yPercent: 110, opacity: 1 });
        if (bodyBlockRef.current) gsap.set(bodyBlockRef.current, { y: 24, opacity: 0 });
        if (navBarRef.current) gsap.set(navBarRef.current, { opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
          onComplete: () => {
            if (loaderOverlayRef.current) {
              loaderOverlayRef.current.style.display = 'none';
            }
          },
        });

        // 0.0s: Black screen with thin white loading line
        if (loaderLineRef.current) {
          tl.fromTo(
            loaderLineRef.current,
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.45, ease: 'expo.out' },
            0
          );
        }
        if (loaderOverlayRef.current) {
          tl.to(
            loaderOverlayRef.current,
            { opacity: 0, duration: 0.4, ease: 'expo.out' },
            0.3
          );
        }

        // 0.3s: Grid and dust fade in
        tl.to(
          animRef.current,
          { introGridOpacity: 1, duration: 0.85, ease: 'expo.out' },
          0.3
        );

        // 0.5s: Shards assemble -> cage draws -> rings sweep into place (~2.2s sequence)
        tl.to(
          animRef.current,
          { shardAssembly: 1, duration: 1.35, ease: 'expo.out' },
          0.5
        );
        tl.to(
          animRef.current,
          { cageDraw: 1, duration: 0.85, ease: 'expo.out' },
          1.35
        );
        tl.to(
          animRef.current,
          { ringsSweep: 1, duration: 0.8, ease: 'expo.out' },
          1.85
        );

        // 1.2s: Headline lines rise from behind clipping mask, staggered 0.09s
        if (headlineLines) {
          tl.to(
            headlineLines,
            {
              yPercent: 0,
              duration: 0.95,
              stagger: 0.09,
              ease: 'expo.out',
            },
            1.2
          );
        }

        // 1.7s: Paragraph & buttons fade up 24px
        if (bodyBlockRef.current) {
          tl.to(
            bodyBlockRef.current,
            { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' },
            1.7
          );
        }

        // 2.1s: Navigation appears
        if (navBarRef.current) {
          tl.to(navBarRef.current, { opacity: 1, duration: 0.7, ease: 'expo.out' }, 2.1);
        }
      }

      // Scroll-driven motion & pinning on tablet/desktop (disabled on mobile & reduced motion)
      if (!device.isMobile && heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            animRef.current.scrollProgress = p;

            if (contentRef.current) {
              gsap.set(contentRef.current, {
                y: -p * 72,
                opacity: Math.max(0, 1 - p * 1.35),
              });
            }
            if (scrollDarkenRef.current) {
              gsap.set(scrollDarkenRef.current, {
                opacity: Math.min(0.92, p * 0.92),
              });
            }
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [device.isMobile, reducedMotion]);

  const showWebGL = shouldRenderCanvas && webglReady && !webglLost;

  return (
    <>
      {/* Top Bar Navigation (outside pinned hero so fixed backdrop works across full page scroll) */}
      <header
        ref={navBarRef}
        style={{ fontFamily: FONT_BODY }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navScrolled
            ? 'bg-[#050505]/80 backdrop-blur-md border-b border-[rgba(255,255,255,0.12)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 sm:h-[72px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          {/* Left Brand Logo */}
          <Link
            href="/"
            className="inline-flex items-center hover:opacity-85 transition-opacity shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] rounded-sm"
          >
            <img
              src="/images/nexzora-logo.png"
              alt="Nexzora Softwares"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Center Nav Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {HERO_CONTENT.navLinks.map((item) => {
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
                      className={`inline-flex items-center gap-1.5 text-[14.5px] lg:text-[15px] tracking-[0.02em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] rounded-sm px-1 py-0.5 ${
                        servicesOpen ? 'text-[#F5F5F5] font-medium' : 'text-[#9A9A9A] hover:text-[#F5F5F5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180 text-[#F5F5F5]' : ''
                        }`}
                      />
                    </Link>

                    {servicesOpen && (
                      <div className="absolute left-0 top-full pt-3.5 z-50">
                        <div className="w-[310px] rounded-2xl bg-white p-2.5 text-[#141210] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-black/5">
                          {HERO_CONTENT.serviceDropdown.map((sub) => (
                            <Link
                              key={sub.id}
                              href={sub.href}
                              onClick={() => setServicesOpen(false)}
                              className="group flex items-center gap-3.5 rounded-xl px-2.5 py-2.5 transition-colors duration-150 hover:bg-[#F2F1EF]"
                            >
                              <div className="h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[#f5f4f2]">
                                <img
                                  src={sub.image}
                                  alt={sub.label}
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              <span className="text-[14.5px] font-medium text-[#181512] group-hover:text-black">
                                {sub.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const isHome = item.href === '/';
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[14.5px] lg:text-[15px] tracking-[0.02em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] rounded-sm px-1 py-0.5 ${
                    isHome ? 'text-[#F5F5F5] font-medium' : 'text-[#9A9A9A] hover:text-[#F5F5F5]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Outline Button + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href={HERO_CONTENT.navCta.href}
              className="hidden lg:inline-flex items-center justify-center rounded-sm border border-[rgba(255,255,255,0.28)] px-4 py-2 text-[12px] font-medium tracking-[0.06em] text-[#F5F5F5] transition-colors hover:bg-[#F5F5F5] hover:text-[#050505] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
            >
              {HERO_CONTENT.navCta.label}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(255,255,255,0.18)] bg-[#0E0E0E]/80 text-[#F5F5F5] hover:border-[#F5F5F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          style={{ fontFamily: FONT_BODY }}
          className="fixed inset-0 z-[70] bg-[#050505] text-[#F5F5F5] flex flex-col justify-between p-6 sm:p-8 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.12)] pb-4">
            <img
              src="/images/nexzora-logo.png"
              alt="Nexzora Softwares"
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(255,255,255,0.2)] text-[#F5F5F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-4 py-8 overflow-y-auto">
            {HERO_CONTENT.navLinks.map((item, idx) => {
              if (item.href === '/services') {
                return (
                  <div
                    key={item.href}
                    className="border-b border-[rgba(255,255,255,0.08)] pb-3"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        style={{ fontFamily: FONT_HEADLINE }}
                        className="text-[26px] font-semibold tracking-tight text-[#F5F5F5] hover:text-[#9A9A9A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        aria-label="Toggle Services submenu"
                        className="p-2 text-[#9A9A9A] hover:text-[#F5F5F5]"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            mobileServicesOpen ? 'rotate-180 text-[#F5F5F5]' : ''
                          }`}
                        />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="mt-3 flex flex-col gap-2 pl-3 border-l border-[rgba(255,255,255,0.14)]">
                        {HERO_CONTENT.serviceDropdown.map((sub) => (
                          <Link
                            key={sub.id}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-1 text-[15px] text-[#9A9A9A] hover:text-[#F5F5F5]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontFamily: FONT_HEADLINE }}
                  className="flex items-baseline justify-between border-b border-[rgba(255,255,255,0.08)] pb-3 text-[26px] font-semibold tracking-tight text-[#F5F5F5] hover:text-[#9A9A9A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                >
                  <span>{item.label}</span>
                  <span
                    style={{ fontFamily: FONT_MONO }}
                    className="text-[11px] tracking-[0.18em] text-[#9A9A9A]"
                  >
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="space-y-4">
            <Link
              href={HERO_CONTENT.navCta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-sm bg-[#F5F5F5] py-3.5 text-[14px] font-semibold text-[#050505] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
            >
              {HERO_CONTENT.navCta.label}
            </Link>
          </div>
        </div>
      )}

      <section
        ref={heroRef}
        aria-label="Nexzora Softwares Hero"
        style={{ fontFamily: FONT_BODY }}
        className="relative w-full min-h-[640px] h-[100svh] overflow-hidden bg-[#050505] text-[#F5F5F5] select-none"
      >

      {/* 3D WebGL Canvas Layer (with Monochrome SVG Fallback if WebGL unavailable/loading) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-auto touch-pan-y"
      >
        {showWebGL ? (
          <LazyScene
            animRef={animRef}
            pointerRef={pointerRef}
            device={device}
            reducedMotion={reducedMotion}
            isActive={isInView && isTabVisible}
            onWebGLContextLost={() => setWebglLost(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#050505]">
            <MonochromeCoreFallback
              dimmed={device.isTablet}
              className={
                device.isDesktop
                  ? 'w-[540px] h-[540px] translate-x-[18%]'
                  : device.isTablet
                  ? 'w-[420px] h-[420px]'
                  : 'w-[250px] h-[250px] -translate-y-[26%]'
              }
            />
          </div>
        )}
      </div>

      {/* Soft dark gradient behind text for >= 4.5:1 contrast across 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: device.isMobile
            ? 'linear-gradient(180deg, rgba(5,5,5,0.28) 0%, rgba(5,5,5,0.72) 48%, rgba(5,5,5,0.95) 80%)'
            : 'linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.76) 44%, rgba(5,5,5,0.2) 72%, rgba(5,5,5,0.08) 100%)',
        }}
      />

      {/* Scroll Darkening Veil into Next Section */}
      <div
        ref={scrollDarkenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[#050505] opacity-0"
      />

      {/* Faint Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-[0.045] mix-blend-screen"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.55) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
      />

      {/* Foreground Layout Container */}
      <div className="relative z-30 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-5 sm:px-8 lg:px-12 pt-20 pb-5 sm:pt-24 sm:pb-7 pointer-events-none">
        {/* Main Content Grid (Compact Left Editorial Column on Desktop, Bottom Half on Mobile) */}
        <div
          ref={contentRef}
          className="flex flex-1 flex-col justify-end pb-4 xl:justify-center xl:pb-0"
        >
          <div className="w-full xl:w-[46%] pointer-events-auto">
            <p
              style={{ fontFamily: FONT_MONO }}
              className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] text-[#9A9A9A] mb-2.5 sm:mb-4"
            >
              {HERO_CONTENT.eyebrow}
            </p>

            {/* Single H1 with Clipping-Mask Line Reveals */}
            <div ref={headlineWrapRef}>
              <h1
                style={{
                  fontFamily: FONT_HEADLINE,
                  fontSize: 'clamp(2.25rem, 5.4vw, 5.25rem)',
                  lineHeight: 0.94,
                  letterSpacing: '-0.035em',
                }}
                className="font-bold uppercase text-[#F5F5F5] select-text"
              >
                {HERO_CONTENT.headlineLines.map((line) => (
                  <span key={line} className="block overflow-hidden pb-[0.06em]">
                    <span className="hero-headline-line block">{line}</span>
                  </span>
                ))}
              </h1>
            </div>

            <div ref={bodyBlockRef} className="mt-3.5 sm:mt-5 max-w-[430px]">
              <p className="text-[13.5px] sm:text-[15px] leading-[1.6] text-[#9A9A9A] select-text">
                {HERO_CONTENT.paragraph}
              </p>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                {/* Primary CTA: Solid white -> wipe to black with white border on hover */}
                <Link
                  ref={primaryBtnRef}
                  href={HERO_CONTENT.primaryCta.href}
                  className="group relative inline-flex h-10 sm:h-11 items-center justify-center overflow-hidden rounded-sm border border-[#F5F5F5] bg-[#F5F5F5] px-5 text-[12.5px] font-semibold text-[#050505] transition-[transform,color] duration-300 ease-out will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#050505] -translate-x-full transition-transform duration-300 ease-out group-hover:translate-x-0"
                  />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-[#F5F5F5]">
                    {HERO_CONTENT.primaryCta.label}
                  </span>
                </Link>

                {/* Secondary CTA: Transparent + 30% white border */}
                <Link
                  ref={secondaryBtnRef}
                  href={HERO_CONTENT.secondaryCta.href}
                  className="inline-flex h-10 sm:h-11 items-center justify-center rounded-sm border border-[rgba(255,255,255,0.3)] bg-transparent px-5 text-[12.5px] font-medium text-[#F5F5F5] transition-[transform,border-color,background-color] duration-300 ease-out hover:border-[#F5F5F5] hover:bg-[#0E0E0E]/60 will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                >
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Intro Loading Line Overlay (0.0s -> 0.45s) */}
      <div
        ref={loaderOverlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-[#050505]"
      >
        <div className="w-40 sm:w-56 h-px bg-[rgba(255,255,255,0.15)] overflow-hidden">
          <div ref={loaderLineRef} className="h-full w-full bg-[#F5F5F5]" />
        </div>
      </div>

      {/* Desktop Custom White Ring Cursor */}
      {!reducedMotion && device.isDesktop && (
        <div
          ref={cursorRingRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-[60] h-5 w-5 rounded-full border border-[#F5F5F5]/80 opacity-0 mix-blend-difference transition-opacity duration-200 will-change-transform"
        />
      )}
    </section>
    </>
  );
};
