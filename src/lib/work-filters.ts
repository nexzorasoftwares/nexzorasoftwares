export interface SubTypeOption {
  id: string;
  labelEn: string;
  labelIt: string;
  keywords: string[];
}

export const WEB_SUBTYPES: SubTypeOption[] = [
  {
    id: 'ecommerce',
    labelEn: 'E-Commerce',
    labelIt: 'E-Commerce',
    keywords: [
      'woodfast',
      'cake',
      'urban thread',
      'farmly',
      'jannatul',
      'notebook',
      'icecream',
      'soda',
      'ammi',
      'sidra',
    ],
  },
  {
    id: 'home-auto',
    labelEn: 'Home & Auto',
    labelIt: 'Casa & Auto',
    keywords: ['electric', 'repairing', 'fastservice'],
  },
  {
    id: 'hospitality',
    labelEn: 'Hospitality & Travel',
    labelIt: 'Hospitality & Viaggi',
    keywords: ['red pub', '5star', 'disneyland'],
  },
  {
    id: 'real-estate',
    labelEn: 'Real Estate',
    labelIt: 'Immobiliare',
    keywords: ['homevista', 'real estate'],
  },
  {
    id: 'education',
    labelEn: 'Education',
    labelIt: 'Formazione',
    keywords: ['itvtec', 'education'],
  },
  {
    id: 'events',
    labelEn: 'Events & Media',
    labelIt: 'Eventi & Media',
    keywords: ['dj music'],
  },
  {
    id: 'industrial',
    labelEn: 'Industrial B2B',
    labelIt: 'Industria B2B',
    keywords: ['bharatcem', 'manufacturing'],
  },
  {
    id: 'portals',
    labelEn: 'Portals & Matchmaking',
    labelIt: 'Portali & Community',
    keywords: ['nikaah', 'matrimony'],
  },
];

export const APP_SUBTYPES: SubTypeOption[] = [
  { id: 'ios', labelEn: 'iOS Apps', labelIt: 'App iOS', keywords: ['ios', 'react native', 'flutter'] },
  { id: 'react-native', labelEn: 'React Native', labelIt: 'React Native', keywords: ['react native'] },
  { id: 'flutter', labelEn: 'Flutter', labelIt: 'Flutter', keywords: ['flutter'] },
  {
    id: 'commerce',
    labelEn: 'Mobile Commerce',
    labelIt: 'Mobile Commerce',
    keywords: ['commerce', 'shopping', 'floral', 'fashion', 'drink', 'bag', 'photo', 'print'],
  },
  {
    id: 'subscriptions',
    labelEn: 'Subscriptions & Loyalty',
    labelIt: 'Abbonamenti & Loyalty',
    keywords: ['subscription', 'loyalty', 'coupon'],
  },
  {
    id: 'booking',
    labelEn: 'Booking & Events',
    labelIt: 'Prenotazioni & Eventi',
    keywords: ['booking', 'events', 'vip', 'dj'],
  },
  {
    id: 'payments',
    labelEn: 'Apple & Google Pay',
    labelIt: 'Apple & Google Pay',
    keywords: ['apple & google pay', 'stripe'],
  },
  {
    id: 'push',
    labelEn: 'Push & Real-Time',
    labelIt: 'Push & Real-Time',
    keywords: ['push', 'real-time', 'websockets'],
  },
];

export interface WorkFilterSettings {
  showWebButton: boolean;
  showAppButton: boolean;
  visibleWebCategories: string[];
  visibleAppCategories: string[];
}

export const DEFAULT_WORK_FILTER_SETTINGS: WorkFilterSettings = {
  showWebButton: true,
  showAppButton: true,
  visibleWebCategories: WEB_SUBTYPES.map((s) => s.id),
  visibleAppCategories: APP_SUBTYPES.map((s) => s.id),
};

const VALID_WEB_IDS = new Set(WEB_SUBTYPES.map((s) => s.id));
const VALID_APP_IDS = new Set(APP_SUBTYPES.map((s) => s.id));

export function normalizeWorkFilterSettings(raw: unknown): WorkFilterSettings {
  if (!raw || typeof raw !== 'object') {
    return {
      ...DEFAULT_WORK_FILTER_SETTINGS,
      visibleWebCategories: [...DEFAULT_WORK_FILTER_SETTINGS.visibleWebCategories],
      visibleAppCategories: [...DEFAULT_WORK_FILTER_SETTINGS.visibleAppCategories],
    };
  }

  const obj = raw as Record<string, unknown>;
  const showWebButton =
    typeof obj.showWebButton === 'boolean'
      ? obj.showWebButton
      : DEFAULT_WORK_FILTER_SETTINGS.showWebButton;
  const showAppButton =
    typeof obj.showAppButton === 'boolean'
      ? obj.showAppButton
      : DEFAULT_WORK_FILTER_SETTINGS.showAppButton;

  const visibleWebCategories = Array.isArray(obj.visibleWebCategories)
    ? Array.from(
        new Set(obj.visibleWebCategories.map(String).filter((id) => VALID_WEB_IDS.has(id)))
      )
    : [...DEFAULT_WORK_FILTER_SETTINGS.visibleWebCategories];

  const visibleAppCategories = Array.isArray(obj.visibleAppCategories)
    ? Array.from(
        new Set(obj.visibleAppCategories.map(String).filter((id) => VALID_APP_IDS.has(id)))
      )
    : [...DEFAULT_WORK_FILTER_SETTINGS.visibleAppCategories];

  return {
    showWebButton,
    showAppButton,
    visibleWebCategories,
    visibleAppCategories,
  };
}
