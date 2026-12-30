'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Calendar, Clock, Mail, Phone, User } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '@/data/blogs';
import { fetchBlogsFromSupabase } from '@/lib/cms';
import { useLanguage } from '@/context/LanguageContext';
import { CtaSection } from '@/components/CtaSection';

export const BlogDetailClient: React.FC<{
  slug: string;
  initialPosts?: BlogPost[];
}> = ({ slug, initialPosts }) => {
  const { language } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts || BLOG_POSTS);

  useEffect(() => {
    fetchBlogsFromSupabase().then(setPosts);
  }, []);

  const postIndex = posts.findIndex((p) => p.id === slug);
  const post: BlogPost = postIndex >= 0 ? posts[postIndex] : posts[0];

  const introParagraphs = language === 'en' ? post.bodyEn : post.bodyIt;
  const points = language === 'en' ? post.pointsEn : post.pointsIt;
  const lists = language === 'en' ? post.listsEn : post.listsIt;
  const conclusionParagraphs = language === 'en' ? post.conclusionEn : post.conclusionIt;
  const relatedPosts = posts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <main className="bg-white text-[#0B0B0A] min-h-screen pt-28 sm:pt-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pb-24">
        {/* Back Breadcrumb */}
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0B0B0A]/65 hover:text-[#0B0B0A] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{language === 'en' ? 'Back to All Blogs' : 'Torna a Tutti i Blog'}</span>
        </Link>

        {/* Two-Column Article + Right Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_370px] gap-10 lg:gap-12 items-start">
          {/* Left Column: Main Article */}
          <article className="min-w-0">
            <motion.header
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0A] px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
                  <span>{language === 'en' ? post.category : post.categoryIt}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5A5D62]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5A5D62]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{language === 'en' ? post.dateEn : post.dateIt}</span>
                </span>
              </div>

              <h1 className="mt-5 font-sans font-bold text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.08] tracking-[-0.025em] text-[#0B0B0A]">
                {language === 'en' ? post.titleEn : post.titleIt}
              </h1>

              <p className="mt-5 text-[16.5px] sm:text-[18px] leading-[1.65] text-[#3B3E42]">
                {language === 'en' ? post.excerptEn : post.excerptIt}
              </p>

              <div className="mt-7 flex items-center gap-3.5 border-y border-[#0B0B0A]/10 py-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0B0A] text-[#00D4FF]">
                  <User className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold text-[#0B0B0A]">{post.author}</p>
                  <p className="text-[12px] text-[#5A5D62]">{post.role}</p>
                </div>
              </div>
            </motion.header>

            {/* Hero Cover Image */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 overflow-hidden rounded-2xl border border-[#0B0B0A]/10 bg-[#ECEEF2] aspect-[16/9]"
            >
              <img
                src={post.image}
                alt={language === 'en' ? post.titleEn : post.titleIt}
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Brief Intro */}
            <div className="mt-10 space-y-7 text-[16px] leading-[1.8] text-[#2B2D30]">
              {introParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Scannable Numbered Points */}
            <div className="mt-14 space-y-12">
              {points.map((point, index) => (
                <div key={index} className="space-y-4">
                  <h2 className="font-sans font-bold text-[15.5px] sm:text-[16.5px] uppercase tracking-[0.02em] text-[#0B0B0A]">
                    {point.title}
                  </h2>
                  <p className="text-[15.5px] sm:text-[16px] leading-[1.75] text-[#3B3E42]">
                    {point.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean Asterisk List Sections */}
            {lists && lists.length > 0 && (
              <div className="mt-14 space-y-14">
                {lists.map((group, idx) => (
                  <div key={idx} className="space-y-8">
                    <h3 className="font-sans font-bold text-[15.5px] sm:text-[16.5px] uppercase tracking-[0.02em] text-[#0B0B0A]">
                      {group.heading}
                    </h3>
                    <ul className="space-y-4 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#3B3E42]">
                      {group.items.map((item, itemIdx) => (
                        <li key={itemIdx}>* {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="space-y-8">
                  <h3 className="font-sans font-bold text-[15.5px] sm:text-[16.5px] uppercase tracking-[0.02em] text-[#0B0B0A]">
                    {language === 'en' ? 'WHY CHOOSE NEXZORA SOFTWARES:' : 'PERCHÉ SCEGLIERE NEXZORA SOFTWARES:'}
                  </h3>
                  <ul className="space-y-4 text-[15.5px] sm:text-[16px] leading-[1.65] text-[#3B3E42]">
                    {language === 'en' ? (
                      <>
                        <li>* Senior Full-Stack & AI Engineering Pods</li>
                        <li>* Production-First Security & Observability</li>
                        <li>* Transparent Sprint Roadmaps & Fast Delivery</li>
                        <li>* Scalable Cloud & Multi-Region Architecture</li>
                        <li>* Long-Term Maintenance & Dedicated Support</li>
                      </>
                    ) : (
                      <>
                        <li>* Team Senior Full-Stack & AI Engineering</li>
                        <li>* Sicurezza e Osservabilità Fin dal Primo Giorno</li>
                        <li>* Roadmap Trasparenti e Rilasci Rapidi</li>
                        <li>* Architetture Cloud Scalabili Multi-Regione</li>
                        <li>* Supporto Continuo e Manutenzione Dedicata</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            )}

            {/* Conclusion Section */}
            {conclusionParagraphs && conclusionParagraphs.length > 0 && (
              <div className="mt-14 space-y-7">
                <h3 className="font-sans font-bold text-[15.5px] sm:text-[16.5px] uppercase tracking-[0.02em] text-[#0B0B0A]">
                  {language === 'en' ? 'CONCLUSION:' : 'CONCLUSIONE:'}
                </h3>
                <div className="space-y-6 text-[15.5px] sm:text-[16px] leading-[1.75] text-[#3B3E42]">
                  {conclusionParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Partner Contact Block */}
            <div className="mt-16 space-y-9">
              <h3 className="font-sans font-extrabold text-[16.5px] sm:text-[17.5px] uppercase tracking-[0.02em] leading-[1.65] text-[#0B0B0A]">
                {language === 'en'
                  ? 'PARTNER WITH NEXZORA SOFTWARES TODAY JUST GIVE A CALL OR EMAIL AT GIVEN CREDENTIALS BELOW:'
                  : 'COLLABORA CON NEXZORA SOFTWARES OGGI STESSO: CHIAMACI O SCRIVICI AI RECAPITI QUI SOTTO:'}
              </h3>

              <div className="space-y-6 text-[16.5px] sm:text-[17.5px] font-extrabold text-[#0B0B0A]">
                <a
                  href="tel:6201069758"
                  className="flex items-center gap-3.5 hover:text-[#3B3E42] transition-colors w-fit"
                >
                  <Phone className="w-[18px] h-[18px] shrink-0 text-[#0B0B0A]" strokeWidth={2.4} />
                  <span>
                    {language === 'en' ? 'CALL US AT:- 6201069758' : 'CHIAMACI AL:- 6201069758'}
                  </span>
                </a>

                <a
                  href="mailto:nexzorasoftwares@gmail.com"
                  className="flex items-center gap-3.5 hover:text-[#3B3E42] transition-colors w-fit"
                >
                  <Mail className="w-[18px] h-[18px] shrink-0 text-[#0B0B0A]" strokeWidth={2.4} />
                  <span>
                    {language === 'en'
                      ? 'E-MAIL US AT:- nexzorasoftwares@gmail.com'
                      : 'SCRIVICI A:- nexzorasoftwares@gmail.com'}
                  </span>
                </a>
              </div>

              <p className="pt-3 flex items-start gap-3.5 text-[16.5px] sm:text-[17.5px] font-extrabold leading-[1.65] text-[#0B0B0A]">
                <Mail className="mt-1.5 w-[18px] h-[18px] shrink-0 text-[#0B0B0A]" strokeWidth={2.4} />
                <span>
                  {language === 'en'
                    ? 'Get in touch today and discover how NEXZORA SOFTWARES can accelerate your business growth!'
                    : 'Contattaci oggi e scopri come NEXZORA SOFTWARES può accelerare la crescita del tuo business!'}
                </span>
              </p>
            </div>

            {/* Tags */}
            <div className="mt-10 pt-6 border-t border-[#0B0B0A]/10 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#0B0B0A]/12 bg-[#FAFAFA] px-3.5 py-1.5 text-[12px] font-medium text-[#0B0B0A]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>

          {/* Right Sidebar: More Articles */}
          <aside className="lg:sticky lg:top-28 border-t border-[#0B0B0A]/10 pt-10 lg:border-t-0 lg:border-l lg:border-[#0B0B0A]/10 lg:pl-8 lg:pt-0">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="font-sans font-bold text-[20px] sm:text-[22px] tracking-[-0.02em] text-[#0B0B0A]">
                {language === 'en' ? 'More Articles' : 'Altri Articoli'}
              </h2>
              <Link
                href="/blogs"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B0B0A]/70 hover:text-[#0B0B0A] transition-colors"
              >
                {language === 'en' ? 'View All' : 'Vedi Tutti'}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blogs/${rel.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] p-4 hover:border-[#0B0B0A]/30 hover:bg-white hover:shadow-[0_12px_28px_rgba(11,11,10,0.06)] transition-all duration-300"
                >
                  <div>
                    <div className="overflow-hidden rounded-xl aspect-[16/9] bg-[#ECEEF2] mb-3.5">
                      <img
                        src={rel.image}
                        alt={language === 'en' ? rel.titleEn : rel.titleIt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] font-semibold">
                      <span className="text-[#0B0B0A]/70">
                        {language === 'en' ? rel.category : rel.categoryIt}
                      </span>
                      <span className="text-[#5A5D62] font-medium">{rel.readTime}</span>
                    </div>
                    <h3 className="mt-2 text-[15.5px] font-semibold leading-[1.35] text-[#0B0B0A]">
                      {language === 'en' ? rel.titleEn : rel.titleIt}
                    </h3>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-[#0B0B0A]/10 flex items-center justify-between text-[11.5px]">
                    <span className="font-medium text-[#2B2D30]">{rel.author}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0B0B0A] group-hover:translate-x-0.5 transition-transform">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Read' : 'Leggi'}</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <CtaSection />
    </main>
  );
};
