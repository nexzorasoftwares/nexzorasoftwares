'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Database, Lock, Mail, Phone, ShieldCheck, UserCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function PrivacyPolicyPage() {
  const { language } = useLanguage();

  const sections =
    language === 'en'
      ? [
          {
            num: '01',
            icon: Database,
            title: 'Information We Collect',
            paragraphs: [
              'When you submit a project inquiry, contact brief, or consultation request through our website, we collect only the contact and project details you voluntarily provide—such as your full name, email address, phone number, and project scope notes.',
              'We do not purchase third-party data broker lists or collect unrelated personal background profiles.',
            ],
          },
          {
            num: '02',
            icon: UserCheck,
            title: 'How We Use Your Information',
            paragraphs: [
              'Your inquiry data is used strictly to evaluate technical requirements, prepare architecture estimates, schedule engineering discovery calls, and communicate regarding active or prospective software projects.',
              'We never sell, rent, or trade your email address or phone number to external marketing networks.',
            ],
          },
          {
            num: '03',
            icon: Lock,
            title: 'NDA & Intellectual Property Confidentiality',
            paragraphs: [
              'Any product specifications, Figma designs, architecture briefs, repositories, or proprietary business workflows shared with Nexzora Softwares are treated as strictly confidential and handled under mutual NDA standards from day one.',
              'Upon project completion and agreed settlement, 100% of custom-built intellectual property and source repositories belong exclusively to the client.',
            ],
          },
          {
            num: '04',
            icon: ShieldCheck,
            title: 'Storage, Security & Retention',
            paragraphs: [
              'Project inquiries are stored securely using encrypted database infrastructure and role-restricted internal studio access. Media assets and project records are isolated with modern transport encryption (HTTPS/TLS) and session-signed administrative controls.',
              'We retain inquiry records only as long as necessary to support active client communications, legal accounting obligations, or ongoing engineering partnerships.',
            ],
          },
          {
            num: '05',
            icon: UserCheck,
            title: 'Your Rights (GDPR & Global Standards)',
            paragraphs: [
              'In accordance with the EU General Data Protection Regulation (GDPR) and international privacy frameworks, you have the right to request access to, correction of, export of, or complete deletion of any personal inquiry data we hold about you.',
              'To exercise any privacy right, contact our engineering desk directly and we will respond within 48 business hours.',
            ],
          },
        ]
      : [
          {
            num: '01',
            icon: Database,
            title: 'Dati Raccolti',
            paragraphs: [
              'Quando invii una richiesta di progetto o consulenza tramite il nostro sito, raccogliamo esclusivamente i dati forniti volontariamente, come nome, indirizzo email, numero di telefono e descrizione del progetto.',
              'Non acquistiamo liste da terze parti né raccogliamo profili personali non pertinenti.',
            ],
          },
          {
            num: '02',
            icon: UserCheck,
            title: 'Finalità del Trattamento',
            paragraphs: [
              'I dati raccolti vengono utilizzati esclusivamente per valutare i requisiti tecnici, preparare stime architetturali, pianificare call conoscitive e gestire le comunicazioni relative ai progetti software.',
              'Non vendiamo né cediamo i tuoi recapiti a reti pubblicitarie esterne.',
            ],
          },
          {
            num: '03',
            icon: Lock,
            title: 'Riservatezza & Tutela della Proprietà Intellettuale',
            paragraphs: [
              'Ogni specifica di prodotto, design Figma, brief architetturale o codice sorgente condiviso con Nexzora Softwares è trattato con la massima riservatezza e protetto da standard NDA fin dal primo contatto.',
              'Al completamento del progetto, la proprietà intellettuale del codice personalizzato appartiene interamente al cliente.',
            ],
          },
          {
            num: '04',
            icon: ShieldCheck,
            title: 'Sicurezza e Conservazione dei Dati',
            paragraphs: [
              'Le richieste vengono archiviate su infrastrutture cifrate con accesso riservato esclusivamente al team autorizzato tramite protocolli HTTPS/TLS e autenticazione firmata.',
              'Conserviamo i dati solo per il tempo necessario alle comunicazioni progettuali o agli obblighi di legge applicabili.',
            ],
          },
          {
            num: '05',
            icon: UserCheck,
            title: 'I Tuoi Diritti (GDPR)',
            paragraphs: [
              'Ai sensi del Regolamento (UE) 2016/679 (GDPR), hai diritto di richiedere in qualsiasi momento l’accesso, la rettifica, la portabilità o la cancellazione completa dei tuoi dati.',
              'Per qualsiasi richiesta privacy puoi contattarci direttamente ai recapiti indicati qui sotto.',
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
              'radial-gradient(ellipse 60% 60% at 50% 25%, rgba(1,78,252,0.22) 0%, rgba(166,2,245,0.12) 45%, transparent 75%)',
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
              {language === 'en' ? 'Privacy Policy' : 'Informativa sulla Privacy'}
            </h1>

            <p className="mt-4 max-w-2xl text-[15.5px] sm:text-[17px] leading-[1.68] text-[#B4C0D4]">
              {language === 'en'
                ? 'Nexzora Softwares processes project inquiry and client contact data strictly in accordance with international data protection standards and GDPR.'
                : 'Nexzora Softwares tratta i dati relativi alle richieste progettuali nel pieno rispetto del Regolamento (UE) 2016/679 (GDPR).'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[12px] text-[#8E9BB2]">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
                {language === 'en' ? 'Effective Date: December 2026' : 'Aggiornamento: Dicembre 2026'}
              </span>
              <Link
                href="/cookie-policy"
                className="rounded-full border border-[#00D4FF]/25 bg-[#091229]/70 px-3.5 py-1.5 font-semibold text-[#00D4FF] hover:border-[#00D4FF]/60 transition-colors"
              >
                {language === 'en' ? 'View Cookie Policy' : 'Vedi Cookie Policy'}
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
                {language === 'en' ? 'DATA PROTECTION DESK' : 'CONTATTO PRIVACY'}
              </p>
              <h3 className="mt-2 text-[20px] sm:text-[22px] font-semibold text-white">
                {language === 'en'
                  ? 'Questions about your privacy or data?'
                  : 'Domande su privacy o dati personali?'}
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-[14px] text-[#DCE4F2]">
                <a
                  href="mailto:nexzorasoftwares@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#00D4FF]" />
                  <span>nexzorasoftwares@gmail.com</span>
                </a>
                <a
                  href="tel:6201069758"
                  className="inline-flex items-center gap-2 hover:text-[#00D4FF] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#00D4FF]" />
                  <span>+91 62010 69758</span>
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
