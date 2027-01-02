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
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Our Work', href: '/projects' },
    { label: 'Our Blogs', href: '/blogs' },
    { label: 'About', href: '/about' },
  ],
  serviceDropdown: [
    {
      id: 'web-dev',
      label: 'Web Development',
      image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-saas.jpg',
      href: '/services/web-development',
    },
    {
      id: 'mobile-apps',
      label: 'Mobile Apps',
      image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-mobile.jpg',
      href: '/services/mobile-apps',
    },
    {
      id: 'ai-automation',
      label: 'AI & Automation',
      image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/project-ai.jpg',
      href: '/services/ai-automation',
    },
    {
      id: 'software-dev',
      label: 'Software Development',
      image: 'https://ik.imagekit.io/9nkmdolzh/md-softwares/images/software/engineer-desk.jpg',
      href: '/services/software-development',
    },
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
