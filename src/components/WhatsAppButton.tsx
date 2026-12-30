'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export const WhatsAppButton: React.FC = () => {
  const pathname = usePathname() || '/';
  if (pathname.startsWith('/admin')) {
    return null;
  }
  return (
    <motion.a
      href="https://wa.me/916201069758"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0.9, scale: 0.95 }}
      animate={{
        opacity: [1, 0.76, 1],
        scale: [1, 1.045, 1],
      }}
      transition={{
        duration: 2.6,
        times: [0, 0.5, 1],
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      whileHover={{ scale: 1.1, opacity: 1 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex h-12 w-12 sm:h-[52px] sm:w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.24)] ring-2 ring-white/85 transition-shadow duration-500 hover:shadow-[0_12px_30px_rgba(37,211,102,0.55)]"
    >
      {/* Smooth Synchronized Pulse Ring */}
      <motion.span
        aria-hidden="true"
        animate={{
          scale: [1, 1.65],
          opacity: [0.55, 0],
        }}
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
      />

      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="relative z-10 h-6 w-6 sm:h-7 sm:w-7"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.67 8.636 2.67 16c0 2.35.614 4.644 1.781 6.667L2.667 29.333l6.835-1.792A13.28 13.28 0 0 0 16.004 29.333c7.363 0 13.333-5.97 13.333-13.333S23.367 2.667 16.004 2.667zm0 24.39a11.02 11.02 0 0 1-5.622-1.54l-.403-.24-4.056 1.064 1.082-3.954-.263-.418A11.014 11.014 0 0 1 4.94 16c0-6.103 4.962-11.064 11.064-11.064 6.103 0 11.064 4.961 11.064 11.064 0 6.102-4.961 11.057-11.064 11.057zm6.068-8.284c-.332-.166-1.966-.97-2.27-1.081-.305-.111-.527-.166-.749.166-.222.333-.86 1.082-1.054 1.304-.194.222-.388.25-.72.083-.333-.166-1.404-.518-2.675-1.651-.989-.882-1.656-1.971-1.85-2.304-.194-.332-.02-.512.146-.677.15-.15.332-.388.499-.582.166-.194.221-.333.332-.555.111-.222.055-.416-.028-.582-.083-.166-.749-1.805-1.026-2.47-.27-.649-.545-.561-.749-.571-.194-.01-.416-.012-.638-.012s-.582.083-.887.416c-.305.333-1.164 1.138-1.164 2.775s1.192 3.219 1.358 3.441c.167.222 2.346 3.583 5.683 5.024.794.343 1.414.548 1.897.701.797.253 1.522.217 2.096.132.64-.096 1.966-.804 2.243-1.58.277-.777.277-1.442.194-1.58-.083-.139-.305-.222-.638-.388z" />
      </svg>
    </motion.a>
  );
};
