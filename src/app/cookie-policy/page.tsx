'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Cookie, EyeOff, Globe, Mail, Settings2, Shield } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function CookiePolicyPage() {
  const { language } = useLanguage();

  const sections =
    language === 'en'
      ? [
          {
            num: '01',
            icon: Cookie,
            title: 'What Are Cookies & Technical Storage',
            paragraphs: [
              'Cookies and browser storage (such as session cookies or local preferences) are small pieces of data stored by your browser so a website can remember functional choices and maintain secure sessions.',
              'Nexzora Softwares follows a minimal-storage architecture: we only store what is strictly required for core usability and studio security.',
            ],
          },
          {
            num: '02',
            icon: Globe,
            title: 'Strictly Necessary Technical Storage',
            paragraphs: [
              'We use essential client-side state to preserve your selected interface language (EN / IT) and smooth page transitions.',
              'For authorized administrators accessing the private Admin Studio (/admin), a strictly necessary HTTP-only signed session cookie is set solely to authenticate management actions.',
            ],
          },
          {
            num: '03',
            icon: EyeOff,
            title: 'Zero Advertising or Cross-Site Tracking',
            paragraphs: [
              'We do not deploy third-party ad-tech pixels, retargeting trackers, social media surveillance scripts, or behavioral profiling cookies across our public pages.',
              'Your browsing activity on Nexzora Softwares is never sold or shared with advertising brokers.',
            ],
          },
          {
            num: '04',
            icon: Settings2,
            title: 'Managing Browser Storage & Cookies',
            paragraphs: [
              'You can inspect, block, or clear cookies and site storage at any time through your browser settings (Chrome, Edge, Safari, or Firefox).',
              'Disabling strictly necessary storage will not block you from reading our public portfolio, services, or contacting our team, though language preferences may reset on reload.',
            ],
          },
          {
            num: '05',
            icon: Shield,
            title: 'Policy Updates & Questions',
            paragraphs: [
              'If we ever introduce optional analytics tools in the future, this Cookie Policy will be updated transparently with clear opt-in controls prior to activation.',
              'For any questions regarding technical storage or privacy practices, please reach out directly to our studio desk.',
            ],
          },
        ]
      : [
          {
            num: '01',
            icon: Cookie,
            title: 'Cosa Sono i Cookie e l’Archiviazione Tecnica',
            paragraphs: [
              'I cookie e i sistemi di archiviazione del browser sono piccoli dati memorizzati localmente per ricordare le preferenze funzionali e mantenere sessioni sicure.',
              'Nexzora Softwares adotta un’architettura essenziale: utilizziamo solo ciò che è strettamente necessario per il funzionamento del sito.',
            ],
          },
          {
            num: '02',
            icon: Globe,
            title: 'Archiviazione Strettamente Necessaria',
            paragraphs: [
              'Utilizziamo esclusivamente stato tecnico per ricordare la preferenza linguistica (EN / IT) e garantire una navigazione fluida.',
              'Per gli amministratori autenticati nell’area riservata (/admin), viene impostato un cookie di sessione HttpOnly firmato esclusivamente per motivi di sicurezza.',
            ],
          },
          {
            num: '03',
            icon: EyeOff,
            title: 'Nessun Tracciamento Pubblicitario',
            paragraphs: [
              'Non utilizziamo pixel pubblicitari di terze parti, sistemi di retargeting o cookie di profilazione comportamentale.',
              'La tua navigazione su Nexzora Softwares non viene mai ceduta o venduta a reti pubblicitarie.',
            ],
          },
          {
            num: '04',
            icon: Settings2,
            title: 'Gestione delle Preferenze dal Browser',
            paragraphs: [
              'Puoi visualizzare, bloccare o cancellare cookie e dati locali in qualsiasi momento dalle impostazioni del tuo browser.',
              'La disattivazione non impedisce la consultazione del portfolio, dei servizi o l’invio di richieste di contatto.',
            ],
          },
          {
            num: '05',
            icon: Shield,
            title: 'Aggiornamenti e Contatti',
            paragraphs: [
              'Eventuali futuri aggiornamenti tecnici verranno pubblicati in questa pagina prima dell’attivazione.',
              'Per ulteriori informazioni puoi scrivere direttamente al nostro team.',
            ],
          },
        ];

  return (
    <div className="bg-[#05070F] text-white min-h-screen">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-16 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 60% at 50% 25%, rgba(0,212,255,0.18) 0%, rgba(1,78,252,0.14) 45%, transparent 75%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#091229]/80 px-3.5 py-1.5 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00D4FF]" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#00D4FF]">
                {language === 'en' ? 'NEXZORA SOFTWARES · LEGAL' : 'NEXZORA SOFTWARES · LEGALE'}
              </span>
            </div>

            <h1 className="font-sans font-bold uppercase text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.04] tracking-[-0.02em] text-white">
              {language === 'en' ? 'Cookie Policy' : 'Informativa sui Cookie'}
            </h1>

            <p className="mt-4 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.68] text-[#B4C0D4]">
              {language === 'en'
                ? 'This site uses strictly necessary technical storage to remember your preferred language setting (EN / IT) and ensure smooth rendering—with zero third-party ad trackers.'
                : 'Questo sito utilizza esclusivamente archiviazione tecnica necessaria per ricordare la lingua preferita (EN / IT) e garantire una navigazione fluida, senza tracciamento pubblicitario.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[12px] text-[#8E9BB2]">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
                {language === 'en' ? 'Effective Date: December 2026' : 'Aggiornamento: Dicembre 2026'}
              </span>
              <Link
                href="/privacy-policy"
                className="rounded-full border border-[#00D4FF]/25 bg-[#091229]/70 px-3.5 py-1.5 font-semibold text-[#00D4FF] hover:border-[#00D4FF]/60 transition-colors"
              >
                {language === 'en' ? 'View Privacy Policy' : 'Vedi Privacy Policy'}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Structured Sections */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8 space-y-5">
          {sections.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <motion.article
                key={sec.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/[0.08] bg-[#0A0F1F]/80 p-6 sm:p-8 backdrop-blur-sm hover:border-[#00D4FF]/25 transition-colors"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/25 bg-[#091229] text-[#00D4FF]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <h2 className="font-sans text-[19px] sm:text-[22px] font-semibold text-white">
                      {sec.title}
                    </h2>
                  </div>
                  <span className="font-sans tabular-nums text-[12px] font-bold text-[#00D4FF]/80">
                    {sec.num}
                  </span>
                </div>

                <div className="space-y-3 pl-0 sm:pl-[54px] text-[14.5px] sm:text-[15.5px] leading-[1.72] text-[#B4C0D4]">
                  {sec.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </motion.article>
            );
          })}

          {/* Contact Desk Card */}
          <div className="mt-8 rounded-2xl border border-[#00D4FF]/25 bg-gradient-to-br from-[#0A142D]/90 via-[#080C1B]/90 to-[#140826]/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00D4FF]">
                {language === 'en' ? 'TRANSPARENCY & COMPLIANCE' : 'TRASPARENZA & CONFORMITÀ'}
              </p>
              <h3 className="mt-2 text-[20px] sm:text-[22px] font-semibold text-white">
                {language === 'en'
                  ? 'Need clarification on technical storage?'
                  : 'Hai domande sui cookie o sui dati tecnici?'}
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-[14px] text-[#DCE4F2]">
                <a
                  href="mailto:nexzorasoftwares@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#00D4FF]" />
                  <span>nexzorasoftwares@gmail.com</span>
                </a>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#008AE6] via-[#014EFC] to-[#A602F5] px-7 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_30px_rgba(1,78,252,0.3)] hover:opacity-95 transition-opacity"
            >
              {language === 'en' ? 'Contact Studio' : 'Contatta il Team'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
