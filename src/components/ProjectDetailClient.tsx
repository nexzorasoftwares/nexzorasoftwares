'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { projects, ProjectItem } from '@/data/projects';
import { fetchProjectsFromSupabase } from '@/lib/cms';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';
import { CtaSection } from './CtaSection';

export const ProjectDetailClient: React.FC<{
  slug: string;
  basePath?: '/projects' | '/work';
  initialProjects?: ProjectItem[];
}> = ({ slug, basePath = '/work', initialProjects }) => {
  const { language } = useLanguage();
  const [projectList, setProjectList] = useState<ProjectItem[]>(initialProjects || projects);

  useEffect(() => {
    fetchProjectsFromSupabase().then(setProjectList);
  }, []);

  const projectIndex = projectList.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectList[projectIndex] : projectList[0];
  const nextProject = projectList[(projectIndex + 1) % projectList.length];
  const t = translations[language].work;

  const sectorLabel =
    project.sector === 'Residential'
      ? 'SaaS & Web'
      : project.sector === 'Commercial'
      ? 'Enterprise Cloud'
      : 'Mobile & AI';

  return (
    <div className="bg-[#050505] text-[#F5F5F5] pt-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-10 sm:py-16">
        <Link
          href={basePath}
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#9A9A9A] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>{t.backToWork}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5"
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#9A9A9A]">
              {project.code} — {sectorLabel}
            </span>
            <h1 className="font-sans uppercase text-[32px] sm:text-[48px] lg:text-[58px] leading-[1.04] mt-3 break-words text-white">
              {project.name}
            </h1>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#D4D4D4] font-light">
              {language === 'en' ? project.summaryEn : project.summaryIt}
            </p>

            {project.projectUrl && (
              <div className="mt-6">
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-white px-6 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#050505] hover:bg-[#050505] hover:text-white transition-colors"
                >
                  <span>{language === 'en' ? 'Visit Live Project' : 'Visita Progetto'}</span>
                </a>
              </div>
            )}

            <dl className="mt-9 space-y-4 border-t border-white/10 pt-6 text-[13.5px]">
              <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-[#9A9A9A] uppercase tracking-[0.1em] text-[11px]">
                  {t.locationLabel}
                </dt>
                <dd className="text-right text-[#F5F5F5]">{project.location}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-[#9A9A9A] uppercase tracking-[0.1em] text-[11px]">
                  {t.yearLabel}
                </dt>
                <dd className="text-right text-[#F5F5F5]">{project.year}</dd>
              </div>
              <div className="border-b border-white/10 pb-3">
                <dt className="text-[#9A9A9A] uppercase tracking-[0.1em] text-[11px] mb-1.5">
                  {t.scopeLabel}
                </dt>
                <dd className="text-[#F5F5F5]">
                  {language === 'en' ? project.scopeEn : project.scopeIt}
                </dd>
              </div>
              <div className="border-b border-white/10 pb-3">
                <dt className="text-[#9A9A9A] uppercase tracking-[0.1em] text-[11px] mb-2">
                  {t.materialsLabel}
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {project.materials.map((mat) => (
                    <span
                      key={mat}
                      className="rounded-[3px] border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[12px] text-[#E5E5E5]"
                    >
                      {mat}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-[#9A9A9A] uppercase tracking-[0.1em] text-[11px] mb-1.5">
                  {t.artisanRegionLabel}
                </dt>
                <dd className="text-white">{project.artisanRegions.join(' • ')}</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl aspect-[4/3.6]">
              <img
                src={project.image}
                alt={project.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-white/15 bg-[#0E0E0E] px-5 py-4 sm:px-6">
              <div>
                <span className="block text-[10.5px] uppercase tracking-[0.16em] text-[#9A9A9A]">
                  {language === 'en' ? 'Next Case Study' : 'Prossimo Progetto'}
                </span>
                <span className="font-sans text-[19px] sm:text-[22px] text-white">{nextProject.name}</span>
              </div>
              <Link
                href={`${basePath}/${nextProject.slug}`}
                className="inline-flex shrink-0 self-start sm:self-auto items-center gap-2 rounded-[3px] border border-white/25 px-4 py-2 text-[11px] uppercase tracking-[0.14em] hover:bg-white hover:text-[#050505] transition-colors"
              >
                <span>{t.viewProject}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <CtaSection />
    </div>
  );
};
