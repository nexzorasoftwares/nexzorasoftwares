'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MonogramProps {
  className?: string;
  color?: string;
}

export const MonogramEmblem: React.FC<MonogramProps> = ({
  className = 'w-11 h-14',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 64 82"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="6"
      y="4"
      width="52"
      height="74"
      rx="22"
      stroke={color}
      strokeWidth="1.6"
      strokeOpacity="0.85"
    />
    <rect
      x="11"
      y="9"
      width="42"
      height="64"
      rx="17"
      stroke={color}
      strokeWidth="1.2"
      strokeOpacity="0.6"
    />
    <path
      d="M25 56V25C25 21.5 27.8 19 31.5 19H39"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path d="M20 37H35" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M34 26V52C34 55.8 36.8 58 40.5 58H44"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="43.5" cy="24.5" r="1.8" fill={color} />
  </svg>
);

export const BlueprintOverlay: React.FC = () => (
  <motion.svg
    viewBox="0 0 1440 820"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.2 }}
  >
    <g stroke="#E3894E" strokeOpacity="0.32" strokeWidth="0.85">
      {/* Outer Architectural Floorplan Walls */}
      <motion.path
        pathLength={1}
        strokeDasharray="1"
        d="M310 130 H1140 V670 H310 Z M310 385 H650 M790 130 V360 M790 480 V670 M1140 375 H985"
        initial={{ strokeDashoffset: 1, opacity: 0.2 }}
        animate={{ strokeDashoffset: 0, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Left Wing Suite & Door Swings */}
      <motion.path
        pathLength={1}
        strokeDasharray="1"
        d="M310 245 H485 V385 M395 130 V245 M485 180 H600 M485 270 A34 34 0 0 1 519 304 M650 385 A38 38 0 0 0 688 347"
        initial={{ strokeDashoffset: 1 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ duration: 2.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <rect x="342" y="160" width="90" height="58" strokeOpacity="0.22" />
      <rect x="355" y="168" width="28" height="16" strokeOpacity="0.22" />
      <rect x="392" y="168" width="28" height="16" strokeOpacity="0.22" />

      {/* Center Living Lounge L-Sectional Sofa + Coffee Table */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.45 }}
      >
        {/* L-sofa */}
        <rect x="630" y="378" width="115" height="32" />
        <rect x="630" y="378" width="32" height="120" />
        <line x1="668" y1="378" x2="668" y2="410" />
        <line x1="706" y1="378" x2="706" y2="410" />
        <line x1="630" y1="454" x2="662" y2="454" />
        {/* Coffee table & armchairs */}
        <rect x="688" y="434" width="54" height="34" strokeOpacity="0.28" />
        <rect x="666" y="518" width="84" height="30" />
        <rect x="768" y="424" width="26" height="26" />
        <rect
          x="708"
          y="258"
          width="28"
          height="28"
          transform="rotate(42 722 272)"
        />
        <rect
          x="748"
          y="258"
          width="28"
          height="28"
          transform="rotate(-42 762 272)"
        />
      </motion.g>

      {/* Right Dining Area: 8-Seat Table & Chairs */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.65 }}
      >
        <rect x="980" y="438" width="36" height="72" />
        {/* Chairs around table */}
        <rect x="958" y="446" width="14" height="14" />
        <rect x="958" y="468" width="14" height="14" />
        <rect x="958" y="490" width="14" height="14" />
        <rect x="1024" y="446" width="14" height="14" />
        <rect x="1024" y="468" width="14" height="14" />
        <rect x="1024" y="490" width="14" height="14" />
        <rect x="991" y="418" width="14" height="14" />
        <rect x="991" y="518" width="14" height="14" />

        {/* Terrace / Column Grid Circles */}
        <circle cx="535" cy="595" r="10" />
        <circle cx="745" cy="595" r="10" />
        <circle cx="980" cy="595" r="10" />
        <circle cx="1195" cy="595" r="10" />

        {/* Architectural Angular Accent Chairs */}
        <rect
          x="420"
          y="550"
          width="24"
          height="24"
          transform="rotate(45 432 562)"
        />
        <rect
          x="420"
          y="602"
          width="24"
          height="24"
          transform="rotate(45 432 614)"
        />
        <rect
          x="972"
          y="258"
          width="28"
          height="28"
          transform="rotate(42 986 272)"
        />
        <rect
          x="1012"
          y="258"
          width="28"
          height="28"
          transform="rotate(-42 1026 272)"
        />
      </motion.g>

      {/* Dimension ticks */}
      <line x1="250" y1="130" x2="250" y2="670" strokeDasharray="3 5" strokeOpacity="0.2" />
      <line x1="310" y1="715" x2="1140" y2="715" strokeDasharray="3 5" strokeOpacity="0.2" />
    </g>
  </motion.svg>
);

export const PaoloSignature: React.FC<{ className?: string }> = ({
  className = 'h-9 w-36',
}) => (
  <svg
    viewBox="0 0 210 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Paolo Curzi signature"
  >
    <motion.path
      pathLength={1}
      strokeDasharray="1"
      d="M12 41 C18 16, 26 9, 32 10 C38 11, 33 25, 21 26 C18 26, 26 39, 34 38 C40 37, 45 27, 49 27 C52 27, 51 37, 46 37 C43 37, 45 28, 52 29 C56 30, 58 37, 63 36 C68 35, 73 16, 75 11 C76 16, 70 36, 76 36 C81 36, 86 27, 90 28 C93 29, 92 36, 87 36 C85 36, 94 31, 102 27 C110 23, 118 11, 121 11 C124 11, 110 34, 114 37 C118 40, 127 33, 132 29 C136 26, 134 36, 139 35 C144 34, 148 27, 152 28 C155 29, 154 36, 160 34 C166 32, 173 24, 177 25 C181 26, 172 44, 168 48 C165 51, 174 37, 184 31 C190 27, 195 27, 200 28"
      stroke="#F4EFE7"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ strokeDashoffset: 1, opacity: 0.3 }}
      whileInView={{ strokeDashoffset: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
    />
  </svg>
);

export const MauroSignature: React.FC<{ className?: string }> = ({
  className = 'h-9 w-40',
}) => (
  <svg
    viewBox="0 0 240 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Mauro Casamatta signature"
  >
    <motion.path
      pathLength={1}
      strokeDasharray="1"
      d="M10 39 C15 21, 22 10, 26 11 C30 12, 26 32, 31 33 C36 34, 42 15, 46 15 C50 15, 44 35, 51 35 C56 35, 61 27, 65 28 C68 29, 66 36, 62 35 C60 34, 67 27, 73 29 C77 30, 76 36, 82 35 C87 34, 91 27, 96 27 C100 27, 99 35, 105 34 C112 33, 121 14, 129 14 C135 14, 122 33, 127 36 C132 39, 140 31, 146 28 C150 26, 148 35, 154 34 C159 33, 164 26, 168 27 C171 28, 170 35, 176 34 C182 33, 187 26, 192 27 C196 28, 194 35, 200 34 C206 33, 212 18, 216 14 C215 21, 211 33, 216 34 C221 35, 227 28, 232 27"
      stroke="#F4EFE7"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ strokeDashoffset: 1, opacity: 0.3 }}
      whileInView={{ strokeDashoffset: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.path
      pathLength={1}
      strokeDasharray="1"
      d="M188 21 L224 19"
      stroke="#F4EFE7"
      strokeWidth="1.2"
      strokeLinecap="round"
      initial={{ strokeDashoffset: 1 }}
      whileInView={{ strokeDashoffset: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45, delay: 1.65 }}
    />
  </svg>
);
