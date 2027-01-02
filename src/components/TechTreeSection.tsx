'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

const TREE_IMAGE_URL =
  'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/tech-stack-tree-v3.png';
const DEV_IMAGE_URL =
  'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/tech-tree-developer.png';

export const TechTreeSection: React.FC = () => {
  const { language } = useLanguage();

  const shortGroups =
    language === 'en'
      ? [
          {
            heading: 'WHAT WE BUILD:',
            items: [
              'Custom Websites',
              'E-Commerce Stores',
              'Mobile Applications',
              'SaaS Platforms',
              'AI Automation',
            ],
          },
          {
            heading: 'FRONTEND & UI:',
            items: [
              'HTML5 Semantic Markup',
              'CSS3 & Modern Layouts',
              'Bootstrap Design Systems',
              'JavaScript Interactions',
              'React Web Interfaces',
            ],
          },
          {
            heading: 'BACKEND & DATABASES:',
            items: [
              'Node.js APIs & Services',
              'Python & AI Workflows',
              'Java Enterprise Systems',
              'MongoDB Cloud Databases',
            ],
          },
          {
            heading: 'CLOUD & DELIVERY:',
            items: [
              'AWS Cloud Infrastructure',
              'Docker Containerization',
              'Git Version Control',
              'High-Uptime Cloud Hosting',
            ],
          },
          {
            heading: 'IDEAL FOR:',
            items: [
              'Startups & Founders',
              'Retail & E-Commerce',
              'Healthcare & Clinics',
              'Real Estate & Hospitality',
              'Local & Service Businesses',
            ],
          },
          {
            heading: 'QUALITY & SECURITY:',
            items: [
              'Fast Page Load Speeds',
              'Mobile-First Experience',
              'SSL & Data Encryption',
              'Clean SEO Foundations',
            ],
          },
          {
            heading: 'SUPPORT & GROWTH:',
            items: [
              'Zero-Downtime Updates',
              'Custom Feature Scaling',
              'Dedicated Engineering Team',
              '24/7 Cloud Monitoring',
            ],
          },
        ]
      : [
          {
            heading: 'COSA REALIZZIAMO:',
            items: [
              'Siti Web Su Misura',
              'Store E-Commerce',
              'Applicazioni Mobile',
              'Piattaforme SaaS',
              'Automazione AI',
            ],
          },
          {
            heading: 'FRONTEND & UI:',
            items: [
              'HTML5 Semantico',
              'CSS3 & Layout Moderni',
              'Design System Bootstrap',
              'Interazioni JavaScript',
              'Interfacce Web React',
            ],
          },
          {
            heading: 'BACKEND & DATABASE:',
            items: [
              'API & Servizi Node.js',
              'Python & Flussi AI',
              'Sistemi Enterprise Java',
              'Database Cloud MongoDB',
            ],
          },
          {
            heading: 'CLOUD & DELIVERY:',
            items: [
              'Infrastruttura Cloud AWS',
              'Containerizzazione Docker',
              'Controllo Versione Git',
              'Hosting Cloud Affidabile',
            ],
          },
          {
            heading: 'IDEALE PER:',
            items: [
              'Startup & Founder',
              'Retail & E-Commerce',
              'Cliniche & Sanità',
              'Immobiliare & Hospitality',
              'Attività Locali & Servizi',
            ],
          },
          {
            heading: 'QUALITÀ & SICUREZZA:',
            items: [
              'Caricamento Ultra-Rapido',
              'Esperienza Mobile-First',
              'Crittografia SSL & Dati',
              'Basi SEO Ottimizzate',
            ],
          },
          {
            heading: 'SUPPORTO & CRESCITA:',
            items: [
              'Aggiornamenti Senza Fermo',
              'Sviluppo Nuove Funzioni',
              'Team Dedicato di Ingegneri',
              'Monitoraggio Cloud 24/7',
            ],
          },
        ];

  return (
    <section className="relative overflow-x-clip bg-white text-[#0B0B0A] border-t border-[#0B0B0A]/10 py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* LEFT SIDE: Scrollable Texts */}
          <div className="lg:col-span-6 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0B0B0A]/12 bg-[#FAFAFA] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B0B0A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0B0B0A]" />
                <span>
                  {language === 'en' ? 'TECHNOLOGY STACK' : 'STACK TECNOLOGICO'}
                </span>
              </div>

              <h2 className="font-sans uppercase text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.06] tracking-[0.015em] text-[#0B0B0A]">
                <span className="block">
                  {language === 'en'
                    ? 'ROOTED IN STRONG'
                    : 'RADICI SOLIDE PER'}
                </span>
                <span className="block">
                  {language === 'en'
                    ? 'MODERN TECHNOLOGIES'
                    : 'TECNOLOGIE MODERNE'}
                </span>
              </h2>

              <div className="space-y-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#5A5D62] max-w-[540px]">
                <p>
                  {language === 'en'
                    ? 'Every digital product we launch grows from clean, proven foundations—combining modern frontend craft, scalable backends, and reliable cloud deployment.'
                    : 'Ogni prodotto digitale che lanciamo nasce da fondamenta solide e collaudate: interfacce moderne, backend scalabili e infrastruttura cloud affidabile.'}
                </p>
                <p>
                  {language === 'en'
                    ? 'Bringing your business online requires more than an attractive layout. Speed, mobile responsiveness, search visibility, and rock-solid security work together to turn everyday visitors into loyal customers.'
                    : 'Portare la tua attività online richiede molto più di un bel design: velocità, ottimizzazione mobile, visibilità sui motori di ricerca e sicurezza lavorano insieme per trasformare i visitatori in clienti.'}
                </p>
                <p>
                  {language === 'en'
                    ? 'Whether you need a custom storefront, an enterprise workflow portal, or a full-scale mobile app, we select the right tools from our stack so your platform scales effortlessly as demand grows.'
                    : 'Che si tratti di un e-commerce su misura, un portale aziendale o un’app mobile completa, scegliamo le tecnologie più adatte affinché la tua piattaforma cresca insieme al tuo business.'}
                </p>
              </div>
            </motion.div>

            <div className="space-y-9 max-w-[540px]">
              {shortGroups.map((group, idx) => (
                <motion.div
                  key={group.heading}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.04 }}
                >
                  <h3 className="text-[13.5px] font-bold uppercase tracking-[0.08em] text-[#0B0B0A] mb-3.5">
                    {group.heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-[15.5px] leading-[1.48] text-[#3B3E42]"
                      >
                        * {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#5A5D62] max-w-[540px]">
              {language === 'en'
                ? 'From idea to deployment, every technology in our stack is chosen to keep your business fast, secure, and ready for tomorrow.'
                : 'Dall’idea al lancio, ogni tecnologia del nostro stack è scelta per rendere il tuo business veloce, sicuro e pronto per crescere.'}
            </p>
          </div>

          {/* RIGHT SIDE: Static / Sticky Tech Stack Tree + Developer at Base */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[600px] pb-6 sm:pb-8"
            >
              <img
                src={TREE_IMAGE_URL}
                alt="Nexzora Softwares Full-Stack Technology Tree (HTML5, CSS3, React, JavaScript, Python, Java, Node.js, MongoDB, Docker, AWS, Git, Cloud)"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain"
              />
              <img
                src={DEV_IMAGE_URL}
                alt="Nexzora Softwares Developer working with laptop"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute bottom-0 left-[48%] -translate-x-1/2 z-10 w-[40%] sm:w-[38%] h-auto object-contain drop-shadow-[0_14px_22px_rgba(11,11,10,0.2)]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
