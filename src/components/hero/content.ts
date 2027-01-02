export const HERO_CONFIG = {
  // Motion & 3D tuning knobs (adjust here without touching scene logic)
  introDurationSec: 2.35,
  coreBreathingPeriodSec: 6,
  cageRotationPeriodSec: 40,
  ringLapPeriodsSec: [7, 11, 16] as const,
  coreRadius: 1.4,
  cageRadius: 1.85,
  ringRadii: [2.3, 2.65, 3.0] as const,
  ringThickness: 0.004,
  particleCountDesktop: 1500,
  particleCountMobile: 400,
  shardCountDesktop: 180,
  shardCountMobile: 70,
  bloomIntensity: 0.35,
  bloomThreshold: 0.9,
} as const;

export const HERO_CONTENT = {
  brand: {
    primary: 'NEXZORA',
    secondary: 'SOFTWARES',
  },
  navLinks: [
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/projects' },
    { label: 'Process', href: '/services/software-development' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  navCta: {
    label: 'Start a project',
    href: '/contact',
  },
  cornerCode: 'NXZ / 001',
  eyebrow: 'NEXZORA SOFTWARES: DIGITAL ENGINEERING STUDIO',
  headlineLines: ['WE BUILD', 'WHAT COMES', 'NEXT.'],
  paragraph:
    'Websites, apps and custom software, designed with care and engineered to grow with your business.',
  primaryCta: {
    label: 'Start your project',
    href: '/contact',
  },
  secondaryCta: {
    label: 'Explore our work',
    href: '/projects',
  },
  services: [
    'Web Development',
    'App Development',
    'UI and UX Design',
    'Custom Software',
  ],
  scrollLabel: 'Scroll',
} as const;
