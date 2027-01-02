'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Blocks, GitBranch, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const ARCHITECTURE_STANDARDS = [
  {
    icon: Blocks,
    num: '01',
    titleEn: 'Modular, Maintainable Codebases',
    titleIt: 'Codebase Modulari & Manutenibili',
    descEn:
      'Strongly typed TypeScript, Go, and Python architectures with clean domain boundaries so your internal team can onboard fast.',
    descIt:
      'Architetture tipizzate in TypeScript, Go e Python con confini di dominio puliti per facilitare l’ingresso di nuovi sviluppatori.',
  },
  {
    icon: GitBranch,
    num: '02',
    titleEn: 'Automated CI/CD & Testing',
    titleIt: 'CI/CD & Test Automatizzati',
    descEn:
      'Every commit passes automated unit, integration, and security checks before zero-downtime blue/green cloud deployment.',
    descIt:
      'Ogni commit supera test automatici di unità, integrazione e sicurezza prima del rilascio cloud senza interruzioni.',
  },
  {
    icon: ShieldCheck,
    num: '03',
    titleEn: 'Enterprise Security by Design',
    titleIt: 'Sicurezza Enterprise by Design',
    descEn:
      'End-to-end encryption, role-based access control, SOC2/GDPR readiness, and immutable audit logging built from day one.',
    descIt:
      'Crittografia end-to-end, controllo accessi basato sui ruoli, conformità GDPR/SOC2 e log di audit immutabili fin dal giorno uno.',
  },
  {
    icon: Users,
    num: '04',
    titleEn: 'Dedicated Senior Engineering Pods',
    titleIt: 'Team Senior Dedicati',
    descEn:
      'Work directly with principal architects and full-stack engineers in transparent 2-week sprints with full IP ownership.',
    descIt:
      'Collaborazione diretta con architetti senior e ingegneri full-stack in sprint bisettimanali con proprietà totale del codice.',
  },
];

const SOFTWARE_METRICS = [
  { value: '99.99%', labelEn: 'Cloud Uptime SLA', labelIt: 'Uptime Cloud SLA' },
  { value: '< 100ms', labelEn: 'Core API Latency', labelIt: 'Latenza API Core' },
  { value: '100%', labelEn: 'IP Code Ownership', labelIt: 'Proprietà IP Totale' },
  { value: '2-Wk', labelEn: 'Release Cadence', labelIt: 'Cicli di Rilascio' },
];

export const SoftwareDeliverablesDeck: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section className="bg-[#FAFAFA] text-[#0B0B0A] py-20 sm:py-28 border-t border-[#E5E5E5]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end pb-14 border-b border-[#0B0B0A]/10">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B0B0A]/60 mb-2.5">
              {language === 'en' ? 'ENGINEERING STANDARDS' : 'STANDARD INGEGNERISTICI'}
            </p>
            <h2 className="font-sans font-bold text-[30px] sm:text-[42px] lg:text-[46px] leading-[1.06] tracking-[-0.025em] text-[#0B0B0A]">
              {language === 'en'
                ? 'Built for Scale, Security & Long-Term Ownership'
                : 'Progettato per Scalabilità, Sicurezza e Controllo Totale'}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#3B3E42]">
              {language === 'en'
                ? 'Off-the-shelf software forces your operations into rigid templates. We architect bespoke platforms tailored around your business logic, compliance rules, and growth roadmap.'
                : 'I software standard costringono i processi in schemi rigidi. Progettiamo piattaforme su misura modellate sulla vostra logica aziendale e sui vostri obiettivi di crescita.'}
            </p>
          </div>
        </div>

        {/* Key Reliability Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 py-12 border-b border-[#0B0B0A]/10">
          {SOFTWARE_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.value}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="rounded-2xl border border-[#0B0B0A]/10 bg-white p-6 shadow-[0_8px_24px_rgba(11,11,10,0.04)]"
            >
              <p className="font-sans text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#0B0B0A]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B0B0A]/55">
                {language === 'en' ? metric.labelEn : metric.labelIt}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 4 Architectural Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 pt-12">
          {ARCHITECTURE_STANDARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                className="group rounded-2xl border border-[#0B0B0A]/10 bg-white p-7 sm:p-8 transition-all duration-300 hover:border-[#0B0B0A]/35 hover:shadow-[0_14px_34px_rgba(11,11,10,0.07)]"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B0B0A] text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <span className="font-sans tabular-nums text-[12px] font-semibold text-[#0B0B0A]/40">
                    {item.num}
                  </span>
                </div>

                <h3 className="text-[19px] sm:text-[20px] font-semibold tracking-[-0.015em] text-[#0B0B0A]">
                  {language === 'en' ? item.titleEn : item.titleIt}
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4B4E52]">
                  {language === 'en' ? item.descEn : item.descIt}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
