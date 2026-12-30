'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react';
import { translations } from '@/i18n/translations';
import { useLanguage } from '@/context/LanguageContext';

const FAQ_ITEMS = [
  {
    qEn: 'How quickly can a Nexzora Softwares engineering pod start?',
    qIt: 'In quanto tempo può iniziare un team di ingegneria Nexzora Softwares?',
    aEn: 'Discovery & architecture workshops usually kick off within 5–7 business days after scope sign-off, with full-stack sprint velocity established in week one.',
    aIt: 'I workshop di discovery e architettura iniziano di norma entro 5–7 giorni lavorativi dalla conferma, con sprint full-stack attivi già dalla prima settimana.',
  },
  {
    qEn: 'Do we retain 100% intellectual property and source code ownership?',
    qIt: 'Manteniamo il 100% della proprietà intellettuale e del codice sorgente?',
    aEn: 'Yes. Every repository, design token, Terraform module, and architectural artifact is built directly inside your organization and owned 100% by you.',
    aIt: 'Sì. Ogni repository, design token, modulo infrastrutturale e documentazione tecnica viene sviluppato direttamente nei vostri account con piena proprietà intellettuale.',
  },
  {
    qEn: 'Can we start with a fixed-scope Architecture & Prototype Sprint?',
    qIt: 'Possiamo iniziare con uno Sprint di Architettura e Prototipazione a scope fisso?',
    aEn: 'Absolutely. Most partners begin with a 2-week Blueprint Sprint delivering validated UX flows, cloud topology, and a transparent delivery estimate before scaling.',
    aIt: 'Certamente. Molti partner iniziano con un Blueprint Sprint di 2 settimane che produce flussi UX validati, topologia cloud e stima trasparente prima dello sviluppo esteso.',
  },
];

export default function ContactPage() {
  const { language } = useLanguage();
  const t = translations[language].contact;

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('nexzorasoftwares@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored for restricted clipboard contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const code = `MD-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          referenceId: code,
          source: 'Contact Form',
        }),
      });
    } catch {
      // Allow graceful confirmation if offline
    } finally {
      setReferenceId(code);
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const roadmapSteps = [
    {
      step: '01',
      titleEn: 'Architecture Sync (25 Min)',
      titleIt: 'Call di Architettura (25 Min)',
      descEn:
        'Meet directly with a Principal Solutions Architect to map scope, technical constraints, and team fit.',
      descIt:
        'Incontrate un Principal Solutions Architect per definire scope, vincoli tecnici e composizione del team.',
      metaEn: 'Within 24h',
      metaIt: 'Entro 24h',
    },
    {
      step: '02',
      titleEn: 'Blueprint & Pod Proposal',
      titleIt: 'Blueprint & Piano Operativo',
      descEn:
        'Receive a modular system diagram, delivery milestones, and dedicated senior pod allocation.',
      descIt:
        'Ricevete diagramma di sistema, milestone di rilascio e allocazione del team senior dedicato.',
      metaEn: 'Day 2–3',
      metaIt: 'Giorno 2–3',
    },
    {
      step: '03',
      titleEn: 'First Sprint Kickoff',
      titleIt: 'Avvio Primo Sprint',
      descEn:
        'Private repo setup, automated CI/CD foundations, and clickable progress demos from week one.',
      descIt:
        'Setup repository privato, pipeline CI/CD automatizzate e prime demo interattive già dalla settimana 1.',
      metaEn: 'Week 1',
      metaIt: 'Settimana 1',
    },
  ];

  return (
    <main className="relative bg-white text-[#0B0B0A] min-h-screen">
      {/* Full-Width Dark Hero Banner (matching Our Work & Our Blogs) */}
      <section className="relative overflow-hidden bg-[#121315] text-white pt-28 sm:pt-32 pb-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 85% at 50% 52%, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.015) 45%, transparent 72%)',
          }}
        />

        <div
          aria-hidden="true"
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-[1340px] px-5 sm:px-8 text-center"
        >
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-white/55">
            {language === 'en' ? 'DIRECT ENGINEERING DESK' : 'DESK INGEGNERIA DIRETTA'}
          </p>

          <h1 className="mt-2.5 font-sans font-black uppercase text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.02] tracking-[-0.02em] text-white">
            {t.title}
          </h1>

          <p className="mt-3.5 mx-auto max-w-xl text-[14.5px] sm:text-[15.5px] leading-[1.65] text-white/70 font-light">
            {t.subtitle}
          </p>
        </motion.div>
      </section>

      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 pt-12 sm:pt-14 pb-24">

        {/* Main 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-5 space-y-4"
          >
            {/* Primary Direct Email & Phone Card */}
            <div className="rounded-2xl border border-[#0B0B0A]/12 bg-white p-5 sm:p-6 shadow-[0_12px_34px_rgba(11,11,10,0.05)]">
              <div className="flex items-start justify-between gap-2.5 sm:gap-4">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.2em] text-[#5A5D62] font-semibold">
                    <Mail className="w-3.5 h-3.5 text-[#0B0B0A]" />
                    {language === 'en' ? 'Direct Engineering Desk' : 'Desk Ingegneria Diretta'}
                  </span>
                  <a
                    href="mailto:nexzorasoftwares@gmail.com"
                    className="mt-2 block text-[13.5px] sm:text-[19px] font-semibold text-[#0B0B0A] tracking-[-0.01em] hover:text-[#3B3E42] transition-colors"
                  >
                    nexzorasoftwares@gmail.com
                  </a>
                </div>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileTap={{ scale: 0.94 }}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold transition-all duration-200 ${
                    copiedEmail
                      ? 'border-emerald-600/35 bg-emerald-50 text-emerald-700'
                      : 'border-[#0B0B0A]/15 bg-[#FAFAFA] text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      {language === 'en' ? 'Copied' : 'Copiata'}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      {language === 'en' ? 'Copy' : 'Copia'}
                    </>
                  )}
                </motion.button>
              </div>

              <a
                href="tel:6201069758"
                className="mt-4 inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#0B0B0A] hover:text-[#3B3E42] transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B0B0A] text-white">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span>+91 62010 69758</span>
              </a>

              <div className="mt-5 pt-4 border-t border-[#0B0B0A]/10 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/916201069758"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0A] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#222220] transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>{language === 'en' ? 'WhatsApp Fast Desk' : 'Chat Rapida WhatsApp'}</span>
                </a>

                <a
                  href="tel:6201069758"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0B0B0A]/15 bg-[#FAFAFA] px-5 py-2.5 text-[14px] font-semibold text-[#0B0B0A] hover:border-[#0B0B0A] hover:bg-white transition-all"
                >
                  <Phone className="w-4 h-4 text-[#0B0B0A]" />
                  <span>{language === 'en' ? 'Call Directly' : 'Chiama Ora'}</span>
                </a>
              </div>
            </div>

            {/* Business Online & Digital Growth Editorial Copy */}
            <div className="pt-4 space-y-5 px-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5A5D62]">
                {language === 'en'
                  ? 'BRING YOUR BUSINESS ONLINE'
                  : 'PORTA IL TUO BUSINESS ONLINE'}
              </p>

              <h3 className="font-sans font-bold text-[22px] sm:text-[25px] leading-[1.2] tracking-[-0.015em] text-[#0B0B0A]">
                {language === 'en'
                  ? 'Turn your offline business into a 24/7 digital growth engine.'
                  : 'Trasforma la tua attività in un motore di crescita digitale attivo 24/7.'}
              </h3>

              <p className="text-[15px] leading-[1.7] text-[#3B3E42]">
                {language === 'en'
                  ? 'Putting your business on the internet opens your brand to customers searching every minute of the day. With a fast custom website, seamless mobile app, and automated inquiry flows, you build instant trust, capture qualified leads, and scale revenue beyond local boundaries.'
                  : 'Portare la tua azienda su internet significa intercettare nuovi clienti in ogni momento della giornata. Con un sito veloce, un’app mobile intuitiva e flussi automatizzati trasformi le visite in contatti e vendite reali.'}
              </p>

              <ul className="space-y-2.5 pt-1 text-[14.5px] font-medium text-[#0B0B0A]">
                <li>
                  *{' '}
                  {language === 'en'
                    ? 'Reach customers worldwide around the clock'
                    : 'Raggiungi clienti ovunque 24 ore su 24'}
                </li>
                <li>
                  *{' '}
                  {language === 'en'
                    ? 'Convert website traffic into direct calls and orders'
                    : 'Converti il traffico in richieste e ordini diretti'}
                </li>
                <li>
                  *{' '}
                  {language === 'en'
                    ? 'Automate follow-ups with modern software & AI workflows'
                    : 'Automatizza gestione e follow-up con software e AI'}
                </li>
              </ul>

              {/* Mini-Line Scannable Audience & Solution Lists */}
              <div className="pt-8 space-y-11">
                <div className="space-y-7">
                  <h4 className="font-sans font-bold text-[15.5px] uppercase tracking-[0.02em] text-[#0B0B0A]">
                    {language === 'en' ? 'PERFECT FOR:' : 'PERFETTO PER:'}
                  </h4>
                  <ul className="space-y-4 text-[15px] text-[#3B3E42]">
                    <li>* {language === 'en' ? 'Fashion Brands' : 'Brand di Moda'}</li>
                    <li>* {language === 'en' ? 'Restaurants' : 'Ristoranti'}</li>
                    <li>* {language === 'en' ? 'Beauty Businesses' : 'Centri Estetici & Beauty'}</li>
                    <li>* {language === 'en' ? 'Health & Wellness' : 'Salute & Benessere'}</li>
                    <li>* {language === 'en' ? 'Food Brands' : 'Aziende Food'}</li>
                    <li>* {language === 'en' ? 'Lifestyle Businesses' : 'Attività Lifestyle'}</li>
                  </ul>
                </div>

                <div className="space-y-7">
                  <h4 className="font-sans font-bold text-[15.5px] uppercase tracking-[0.02em] text-[#0B0B0A]">
                    {language === 'en' ? 'DIGITAL SOLUTIONS:' : 'SOLUZIONI DIGITALI:'}
                  </h4>
                  <ul className="space-y-4 text-[15px] text-[#3B3E42]">
                    <li>* {language === 'en' ? 'Custom Business Websites' : 'Siti Web Su Misura'}</li>
                    <li>* {language === 'en' ? 'Mobile Apps (iOS & Android)' : 'App Mobile (iOS & Android)'}</li>
                    <li>* {language === 'en' ? 'Online Ordering & Bookings' : 'Ordini & Prenotazioni Online'}</li>
                    <li>* {language === 'en' ? 'AI Customer Automation' : 'Automazione Clienti con AI'}</li>
                  </ul>
                </div>

                <div className="space-y-7">
                  <h4 className="font-sans font-bold text-[15.5px] uppercase tracking-[0.02em] text-[#0B0B0A]">
                    {language === 'en' ? 'IDEAL FOR:' : 'IDEALE PER:'}
                  </h4>
                  <ul className="space-y-4 text-[15px] text-[#3B3E42]">
                    <li>* {language === 'en' ? 'Local Businesses' : 'Attività Locali'}</li>
                    <li>* {language === 'en' ? 'E-Commerce Stores' : 'Negozi E-Commerce'}</li>
                    <li>* {language === 'en' ? 'Service Providers' : 'Fornitori di Servizi'}</li>
                    <li>* {language === 'en' ? 'Growing Startups' : 'Startup in Crescita'}</li>
                  </ul>
                </div>

                <div className="space-y-5 pt-2">
                  <h4 className="font-sans font-bold text-[15.5px] uppercase tracking-[0.02em] text-[#0B0B0A]">
                    {language === 'en' ? 'READY TO GROW ONLINE?' : 'PRONTO A CRESCERE ONLINE?'}
                  </h4>
                  <p className="text-[15px] leading-[1.7] text-[#3B3E42]">
                    {language === 'en'
                      ? 'Whether you are launching your first business website, upgrading an existing platform, or building a custom mobile app, our engineering team handles design, development, and launch end-to-end.'
                      : 'Che tu stia lanciando il tuo primo sito aziendale, aggiornando una piattaforma o realizzando un’app su misura, il nostro team segue design, sviluppo e rilascio completo.'}
                  </p>
                  <p className="text-[15.5px] font-bold leading-[1.65] text-[#0B0B0A]">
                    {language === 'en'
                      ? 'Reach out today and let NEXZORA SOFTWARES build a digital presence that turns visitors into long-term customers.'
                      : 'Contattaci oggi e costruiamo insieme una presenza digitale capace di trasformare le visite in clienti.'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Sticky 3-Field Contact Form (Name, Email, Phone Number) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-7 lg:sticky lg:top-28"
          >
            <div className="relative rounded-[24px] border border-[#0B0B0A]/12 bg-white p-6 sm:p-9 lg:p-10 shadow-[0_24px_64px_rgba(11,11,10,0.06)] overflow-hidden">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted-state"
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="py-10 sm:py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.08 }}
                      className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-600/25 bg-emerald-50"
                    >
                      <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </motion.div>

                    <span className="inline-block rounded-full border border-[#0B0B0A]/15 bg-[#FAFAFA] px-3.5 py-1 font-sans tabular-nums text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B0B0A] mb-4">
                      REF · {referenceId}
                    </span>

                    <h2 className="font-sans font-bold text-[26px] sm:text-[30px] tracking-[-0.015em] text-[#0B0B0A]">
                      {t.submittedTitle}
                    </h2>
                    <p className="mt-3 text-[15px] text-[#5A5D62] max-w-[440px] mx-auto leading-[1.65]">
                      {t.submittedDesc}
                    </p>

                    <div className="mt-8 mx-auto max-w-[440px] rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] p-5 text-left space-y-2.5 text-[13.5px]">
                      <div className="flex justify-between gap-4 border-b border-[#0B0B0A]/10 pb-2">
                        <span className="text-[#5A5D62]">
                          {language === 'en' ? 'Name' : 'Nome'}
                        </span>
                        <span className="text-[#0B0B0A] font-semibold">{formState.name}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#0B0B0A]/10 pb-2">
                        <span className="text-[#5A5D62]">
                          {language === 'en' ? 'Email' : 'Email'}
                        </span>
                        <span className="text-[#0B0B0A] font-medium">{formState.email}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#5A5D62]">
                          {language === 'en' ? 'Phone' : 'Telefono'}
                        </span>
                        <span className="text-[#0B0B0A] font-semibold">{formState.phone}</span>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSubmitted(false)}
                      className="mt-8 inline-flex items-center justify-center rounded-full bg-[#0B0B0A] px-8 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-[#222220]"
                    >
                      {t.another}
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="simple-contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#0B0B0A]/10 pb-5">
                      <h2 className="font-sans font-bold text-[22px] sm:text-[26px] tracking-[-0.02em] text-[#0B0B0A]">
                        {language === 'en' ? 'Get in Touch' : 'Contattaci'}
                      </h2>
                      <p className="mt-1.5 text-[14px] text-[#5A5D62]">
                        {language === 'en'
                          ? 'Leave your contact details and our engineering team will call or email you within 24 hours.'
                          : 'Lascia i tuoi recapiti e il nostro team ti contatterà entro 24 ore.'}
                      </p>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5D62] font-semibold mb-2"
                      >
                        {t.name} *
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0B0B0A]/45" />
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder={language === 'en' ? 'Enter your full name' : 'Il tuo nome completo'}
                          className="w-full rounded-xl bg-[#FAFAFA] border border-[#0B0B0A]/15 pl-11 pr-4 py-3.5 text-[14.5px] text-[#0B0B0A] placeholder:text-[#0B0B0A]/35 focus:outline-none focus:border-[#0B0B0A] focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5D62] font-semibold mb-2"
                      >
                        {language === 'en' ? 'Email Address' : 'Indirizzo Email'} *
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0B0B0A]/45" />
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          placeholder="you@company.com"
                          className="w-full rounded-xl bg-[#FAFAFA] border border-[#0B0B0A]/15 pl-11 pr-4 py-3.5 text-[14.5px] text-[#0B0B0A] placeholder:text-[#0B0B0A]/35 focus:outline-none focus:border-[#0B0B0A] focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5D62] font-semibold mb-2"
                      >
                        {language === 'en' ? 'Phone Number' : 'Numero di Telefono'} *
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0B0B0A]/45" />
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl bg-[#FAFAFA] border border-[#0B0B0A]/15 pl-11 pr-4 py-3.5 text-[14.5px] text-[#0B0B0A] placeholder:text-[#0B0B0A]/35 focus:outline-none focus:border-[#0B0B0A] focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Submit Row */}
                    <div className="pt-2">
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.015 }}
                        whileTap={{ scale: 0.985 }}
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B0B0A] px-9 py-4 text-[11.5px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_12px_28px_rgba(11,11,10,0.16)] transition-all duration-300 hover:bg-[#1E1C18] disabled:opacity-70"
                      >
                        <span>
                          {isSubmitting
                            ? language === 'en'
                              ? 'DISPATCHING...'
                              : 'INVIO IN CORSO...'
                            : t.submit}
                        </span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section 1: Connected 3-Step Engagement Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 pt-14 border-t border-[#0B0B0A]/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#5A5D62] mb-2">
                {language === 'en' ? 'ENGAGEMENT ROADMAP' : 'PERCORSO DI COLLABORAZIONE'}
              </p>
              <h2 className="font-sans font-bold text-[26px] sm:text-[34px] tracking-[-0.02em] text-[#0B0B0A]">
                {language === 'en'
                  ? 'What happens after you send your brief'
                  : 'Cosa succede dopo l’invio del brief'}
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#5A5D62]">
              <Clock className="w-3.5 h-3.5 text-[#0B0B0A]" />
              <span>
                {language === 'en'
                  ? 'Average kickoff: 5 business days'
                  : 'Avvio medio: 5 giorni lavorativi'}
              </span>
            </div>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
            {roadmapSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] p-6 sm:p-7 hover:border-[#0B0B0A]/30 hover:bg-white hover:shadow-[0_14px_34px_rgba(11,11,10,0.06)] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-sans tabular-nums text-[12px] font-bold uppercase tracking-[0.2em] text-[#0B0B0A] bg-white border border-[#0B0B0A]/15 px-3 py-1 rounded-full">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                    {language === 'en' ? item.metaEn : item.metaIt}
                  </span>
                </div>

                <h3 className="text-[17.5px] font-semibold text-[#0B0B0A]">
                  {language === 'en' ? item.titleEn : item.titleIt}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#5A5D62]">
                  {language === 'en' ? item.descEn : item.descIt}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Section 2: Centered Header + Compact Executive FAQ Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-20 pt-14 border-t border-[#0B0B0A]/10"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#5A5D62] mb-2">
              {language === 'en' ? 'COMMON QUESTIONS' : 'DOMANDE FREQUENTI'}
            </p>
            <h3 className="font-sans font-bold text-[26px] sm:text-[32px] tracking-[-0.02em] text-[#0B0B0A] leading-tight">
              {language === 'en'
                ? 'Clear terms before the first commit.'
                : 'Termini chiari prima del primo commit.'}
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5A5D62]">
              {language === 'en'
                ? 'Transparent IP ownership, predictable sprint cadence, and direct architect access.'
                : 'Proprietà IP trasparente, cadenza sprint prevedibile e accesso diretto agli architect.'}
            </p>
          </div>

          <div className="mx-auto max-w-[920px] rounded-2xl border border-[#0B0B0A]/10 bg-[#FAFAFA] p-6 sm:p-8 divide-y divide-[#0B0B0A]/10">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.qEn} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left py-1 group"
                  >
                    <span className="text-[15.5px] font-semibold text-[#0B0B0A] group-hover:text-[#3B3E42] transition-colors">
                      {language === 'en' ? faq.qEn : faq.qIt}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#0B0B0A] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2.5 pr-6 text-[14px] leading-[1.7] text-[#5A5D62]">
                          {language === 'en' ? faq.aEn : faq.aIt}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
