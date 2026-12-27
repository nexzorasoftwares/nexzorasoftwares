'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from 'framer-motion';
import { BookOpen, Search, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CtaSection } from '@/components/CtaSection';
import { BLOG_CATEGORIES, BLOG_POSTS, BlogCategory, BlogPost } from '@/data/blogs';
import { fetchBlogsFromSupabase } from '@/lib/cms';

const BlogGridCard: React.FC<{
  post: BlogPost;
  idx: number;
  language: string;
}> = ({ post, idx, language }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(11, 11, 10, 0.055), transparent 75%)`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.95 }}
      transition={{
        duration: 0.45,
        delay: Math.min(idx * 0.05, 0.35),
        ease: [0.22, 1, 0.36, 1],
        layout: { type: 'spring', stiffness: 280, damping: 26 },
      }}
      whileHover={{ y: -8, scale: 1.012 }}
      whileTap={{ scale: 0.985 }}
      onMouseMove={handleMouseMove}
      className="group relative flex overflow-hidden rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] hover:border-[#0B0B0A]/30 hover:bg-white hover:shadow-[0_18px_42px_rgba(11,11,10,0.09)] transition-colors duration-300"
    >
      {/* Dynamic cursor-follow spotlight sheen */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      {/* Animated accent border sweep along bottom */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] origin-left scale-x-0 bg-[#0B0B0A] transition-transform duration-500 ease-out group-hover:scale-x-100"
      />

      <Link
        href={`/blogs/${post.id}`}
        className="relative z-10 flex flex-1 flex-col justify-between p-4 sm:p-5"
      >
        <div>
          <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-[#ECEEF2] mb-4">
            <img
              src={post.image}
              alt={language === 'en' ? post.titleEn : post.titleIt}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#0B0B0A]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white opacity-0 translate-y-2 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <span>{language === 'en' ? 'Read Article' : 'Leggi'}</span>
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.16em] font-semibold">
            <span className="text-[#0B0B0A]/70">
              {language === 'en' ? post.category : post.categoryIt}
            </span>
            <span className="text-[#5A5D62] font-medium">{post.readTime}</span>
          </div>

          <h3 className="mt-2.5 text-[18px] sm:text-[19px] font-semibold leading-[1.3] text-[#0B0B0A] transition-colors duration-200 group-hover:text-black">
            {language === 'en' ? post.titleEn : post.titleIt}
          </h3>
        </div>

        <div className="mt-5 pt-4 border-t border-[#0B0B0A]/10 flex items-center justify-between text-[12px]">
          <span className="font-medium text-[#2B2D30]">{post.author}</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B0B0A] transition-transform duration-300 group-hover:translate-x-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'Read' : 'Leggi'}</span>
          </span>
        </div>
      </Link>
    </motion.article>
  );
};

export default function BlogsPage() {
  const { language } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetchBlogsFromSupabase().then((data) => {
      if (active && data.length > 0) setPosts(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const watermarkY = useTransform(heroScroll, [0, 1], [0, 48]);
  const watermarkScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25]);
  const heroContentY = useTransform(heroScroll, [0, 1], [0, 26]);

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => {
    if (selectedCategory !== 'All' && post.category !== selectedCategory) return false;
    if (!normalizedSearch) return true;
    const haystack = `${post.titleEn} ${post.titleIt} ${post.excerptEn} ${post.excerptIt} ${post.author} ${post.category} ${post.tags.join(' ')}`.toLowerCase();
    return haystack.includes(normalizedSearch);
  });

  return (
    <main className="relative bg-white text-[#0B0B0A] min-h-screen">
      {/* Full-Width Dark Journal Hero Banner (with Scroll Parallax & Ambient Glow) */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#121315] text-white pt-28 sm:pt-32 pb-14 sm:pb-16"
      >
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.65, 1, 0.65], scale: [1, 1.06, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 85% at 50% 52%, rgba(255,255,255,0.075) 0%, rgba(255,255,255,0.015) 45%, transparent 72%)',
          }}
        />

        <motion.div
          aria-hidden="true"
          style={{ y: watermarkY, scale: watermarkScale }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none pt-10 sm:pt-12"
        >
          <div className="mx-auto flex w-full max-w-[1340px] items-center justify-center px-5 sm:px-10 text-center">
            <span
              className="inline-block whitespace-nowrap font-sans font-black uppercase tracking-[0.04em] text-[clamp(24px,5.9vw,92px)] leading-none text-transparent"
              style={{
                WebkitTextStroke: '1px rgba(255, 255, 255, 0.06)',
              }}
            >
              NEXZORA SOFTWARES
            </span>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: heroContentOpacity, y: heroContentY }}
          className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-white/55"
          >
            {language === 'en' ? 'ENGINEERING JOURNAL' : 'JOURNAL TECNICO'}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 font-sans font-black uppercase text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.02] tracking-[-0.02em] text-white"
          >
            {language === 'en' ? 'OUR BLOGS' : 'I NOSTRI BLOG'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 mx-auto max-w-xl text-[14.5px] sm:text-[15.5px] leading-[1.65] text-white/70 font-light"
          >
            {language === 'en'
              ? 'Field notes on distributed systems, applied AI guardrails, SaaS velocity, and product engineering craft from our senior squads.'
              : 'Approfondimenti su sistemi distribuiti, guardrail AI in produzione, piattaforme SaaS e design di prodotto dal nostro team senior.'}
          </motion.p>
        </motion.div>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pt-10 sm:pt-12 pb-24">
        {/* Search + Category Filter Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="relative flex-1 lg:max-w-[420px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0B0B0A]/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'en' ? 'Search articles or topics...' : 'Cerca articoli o temi...'
              }
              className="h-12 w-full rounded-xl border border-[#0B0B0A]/15 bg-[#FAFAFA] pl-11 pr-9 text-[14px] text-[#0B0B0A] placeholder:text-[#0B0B0A]/45 transition-all duration-200 focus:border-[#0B0B0A] focus:bg-white focus:shadow-[0_4px_16px_rgba(11,11,10,0.06)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#0B0B0A]/50 hover:bg-[#0B0B0A]/10 hover:text-[#0B0B0A] transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              const label =
                cat === 'All'
                  ? language === 'en'
                    ? 'All Articles'
                    : 'Tutti'
                  : cat;
              return (
                <motion.button
                  key={cat}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCategory(cat)}
                  className="relative rounded-full border border-[#0B0B0A]/15 px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="blog-category-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0B0B0A]"
                    />
                  )}
                  <span
                    className={`relative z-10 font-semibold ${
                      isActive ? 'text-white' : 'text-[#3B3E42] hover:text-[#0B0B0A]'
                    }`}
                  >
                    {label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {filteredPosts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] py-16 px-6 text-center"
          >
            <p className="text-[16px] font-medium text-[#0B0B0A]">
              {language === 'en'
                ? 'No articles match your search or category.'
                : 'Nessun articolo corrisponde alla ricerca selezionata.'}
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 inline-flex items-center rounded-full bg-[#0B0B0A] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#1E1C18] transition-colors"
            >
              {language === 'en' ? 'Reset Filters' : 'Ripristina Filtri'}
            </motion.button>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, idx) => (
                <BlogGridCard key={post.id} post={post} idx={idx} language={language} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <CtaSection />
    </main>
  );
}
