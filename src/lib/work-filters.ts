export type ButtonIconName =
  | 'globe'
  | 'smartphone'
  | 'layers'
  | 'cpu'
  | 'sparkles'
  | 'code'
  | 'briefcase';

export const BUTTON_ICON_OPTIONS: { id: ButtonIconName; label: string }[] = [
  { id: 'globe', label: 'Globe (Web)' },
  { id: 'smartphone', label: 'Smartphone (App)' },
  { id: 'layers', label: 'Layers (SaaS)' },
  { id: 'cpu', label: 'CPU (AI)' },
  { id: 'sparkles', label: 'Sparkles (Featured)' },
  { id: 'code', label: 'Code (Software)' },
  { id: 'briefcase', label: 'Briefcase (Business)' },
];

export interface WorkPrimaryButton {
  id: string;
  labelEn: string;
  labelIt: string;
  icon: ButtonIconName;
  visible: boolean;
  keywords: string[];
}

export interface WorkCategoryPill {
  id: string;
  buttonId: string;
  labelEn: string;
  labelIt: string;
  keywords: string[];
  visible: boolean;
}

export interface WorkFilterSettings {
  buttons: WorkPrimaryButton[];
  categories: WorkCategoryPill[];
  showCardBadges: boolean;
  defaultWebBadge: string;
  defaultAppBadge: string;
  projectBadges: Record<string, string>;
}

export const DEFAULT_PRIMARY_BUTTONS: WorkPrimaryButton[] = [
  {
    id: 'web',
    labelEn: 'Web Development',
    labelIt: 'Sviluppo Web',
    icon: 'globe',
    visible: true,
    keywords: [],
  },
  {
    id: 'app',
    labelEn: 'App Development',
    labelIt: 'Sviluppo App',
    icon: 'smartphone',
    visible: true,
    keywords: [],
  },
];

export const WEB_SUBTYPES: WorkCategoryPill[] = [
  {
    id: 'ecommerce',
    buttonId: 'web',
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
    visible: true,
  },
  {
    id: 'home-auto',
    buttonId: 'web',
    labelEn: 'Home & Auto',
    labelIt: 'Casa & Auto',
    keywords: ['electric', 'repairing', 'fastservice'],
    visible: true,
  },
  {
    id: 'hospitality',
    buttonId: 'web',
    labelEn: 'Hospitality & Travel',
    labelIt: 'Hospitality & Viaggi',
    keywords: ['red pub', '5star', 'disneyland'],
    visible: true,
  },
  {
    id: 'real-estate',
    buttonId: 'web',
    labelEn: 'Real Estate',
    labelIt: 'Immobiliare',
    keywords: ['homevista', 'real estate'],
    visible: true,
  },
  {
    id: 'education',
    buttonId: 'web',
    labelEn: 'Education',
    labelIt: 'Formazione',
    keywords: ['itvtec', 'education'],
    visible: true,
  },
  {
    id: 'events',
    buttonId: 'web',
    labelEn: 'Events & Media',
    labelIt: 'Eventi & Media',
    keywords: ['dj music'],
    visible: true,
  },
  {
    id: 'industrial',
    buttonId: 'web',
    labelEn: 'Industrial B2B',
    labelIt: 'Industria B2B',
    keywords: ['bharatcem', 'manufacturing'],
    visible: true,
  },
  {
    id: 'portals',
    buttonId: 'web',
    labelEn: 'Portals & Matchmaking',
    labelIt: 'Portali & Community',
    keywords: ['nikaah', 'matrimony'],
    visible: true,
  },
];

export const APP_SUBTYPES: WorkCategoryPill[] = [
  {
    id: 'ios',
    buttonId: 'app',
    labelEn: 'iOS Apps',
    labelIt: 'App iOS',
    keywords: ['ios', 'react native', 'flutter'],
    visible: true,
  },
  {
    id: 'react-native',
    buttonId: 'app',
    labelEn: 'React Native',
    labelIt: 'React Native',
    keywords: ['react native'],
    visible: true,
  },
  {
    id: 'flutter',
    buttonId: 'app',
    labelEn: 'Flutter',
    labelIt: 'Flutter',
    keywords: ['flutter'],
    visible: true,
  },
  {
    id: 'commerce',
    buttonId: 'app',
    labelEn: 'Mobile Commerce',
    labelIt: 'Mobile Commerce',
    keywords: ['commerce', 'shopping', 'floral', 'fashion', 'drink', 'bag', 'photo', 'print'],
    visible: true,
  },
  {
    id: 'subscriptions',
    buttonId: 'app',
    labelEn: 'Subscriptions & Loyalty',
    labelIt: 'Abbonamenti & Loyalty',
    keywords: ['subscription', 'loyalty', 'coupon'],
    visible: true,
  },
  {
    id: 'booking',
    buttonId: 'app',
    labelEn: 'Booking & Events',
    labelIt: 'Prenotazioni & Eventi',
    keywords: ['booking', 'events', 'vip', 'dj'],
    visible: true,
  },
  {
    id: 'payments',
    buttonId: 'app',
    labelEn: 'Apple & Google Pay',
    labelIt: 'Apple & Google Pay',
    keywords: ['apple & google pay', 'stripe'],
    visible: true,
  },
  {
    id: 'push',
    buttonId: 'app',
    labelEn: 'Push & Real-Time',
    labelIt: 'Push & Real-Time',
    keywords: ['push', 'real-time', 'websockets'],
    visible: true,
  },
];

export const DEFAULT_WORK_FILTER_SETTINGS: WorkFilterSettings = {
  buttons: DEFAULT_PRIMARY_BUTTONS,
  categories: [...WEB_SUBTYPES, ...APP_SUBTYPES],
  showCardBadges: true,
  defaultWebBadge: 'SAAS & WEB',
  defaultAppBadge: 'MOBILE APP',
  projectBadges: {},
};

const VALID_ICONS = new Set<ButtonIconName>(BUTTON_ICON_OPTIONS.map((i) => i.id));

export function slugifyFilterId(value: string, fallbackPrefix = 'item'): string {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || `${fallbackPrefix}-${Date.now()}`;
}

export function parseKeywordsInput(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return Array.from(
      new Set(raw.map((k) => String(k).trim().toLowerCase()).filter(Boolean))
    );
  }
  if (typeof raw === 'string') {
    return Array.from(
      new Set(
        raw
          .split(',')
          .map((k) => k.trim().toLowerCase())
          .filter(Boolean)
      )
    );
  }
  return [];
}

function cloneDefaultSettings(): WorkFilterSettings {
  return {
    buttons: DEFAULT_PRIMARY_BUTTONS.map((b) => ({ ...b, keywords: [...b.keywords] })),
    categories: [...WEB_SUBTYPES, ...APP_SUBTYPES].map((c) => ({
      ...c,
      keywords: [...c.keywords],
    })),
    showCardBadges: true,
    defaultWebBadge: 'SAAS & WEB',
    defaultAppBadge: 'MOBILE APP',
    projectBadges: {},
  };
}

export function normalizeWorkFilterSettings(raw: unknown): WorkFilterSettings {
  if (!raw || typeof raw !== 'object') {
    return cloneDefaultSettings();
  }

  const obj = raw as Record<string, unknown>;

  // Backwards-compatible migration from legacy { showWebButton, showAppButton, visibleWebCategories, visibleAppCategories }
  if (!Array.isArray(obj.buttons) && !Array.isArray(obj.categories)) {
    const showWeb = typeof obj.showWebButton === 'boolean' ? obj.showWebButton : true;
    const showApp = typeof obj.showAppButton === 'boolean' ? obj.showAppButton : true;
    const webSet = Array.isArray(obj.visibleWebCategories)
      ? new Set(obj.visibleWebCategories.map(String))
      : null;
    const appSet = Array.isArray(obj.visibleAppCategories)
      ? new Set(obj.visibleAppCategories.map(String))
      : null;

    return {
      buttons: [
        { ...DEFAULT_PRIMARY_BUTTONS[0], visible: showWeb, keywords: [] },
        { ...DEFAULT_PRIMARY_BUTTONS[1], visible: showApp, keywords: [] },
      ],
      categories: [
        ...WEB_SUBTYPES.map((c) => ({
          ...c,
          keywords: [...c.keywords],
          visible: webSet ? webSet.has(c.id) : true,
        })),
        ...APP_SUBTYPES.map((c) => ({
          ...c,
          keywords: [...c.keywords],
          visible: appSet ? appSet.has(c.id) : true,
        })),
      ],
      showCardBadges: true,
      defaultWebBadge: 'SAAS & WEB',
      defaultAppBadge: 'MOBILE APP',
      projectBadges: {},
    };
  }

  const seenButtons = new Set<string>();
  const buttons: WorkPrimaryButton[] = [];
  if (Array.isArray(obj.buttons)) {
    for (const item of obj.buttons) {
      if (!item || typeof item !== 'object') continue;
      const rec = item as Record<string, unknown>;
      const labelEn = String(rec.labelEn ?? '').trim();
      if (!labelEn) continue;
      const id = slugifyFilterId(String(rec.id ?? labelEn), 'btn');
      if (seenButtons.has(id)) continue;
      seenButtons.add(id);
      const rawIcon = String(rec.icon ?? 'globe') as ButtonIconName;
      buttons.push({
        id,
        labelEn,
        labelIt: String(rec.labelIt ?? '').trim() || labelEn,
        icon: VALID_ICONS.has(rawIcon) ? rawIcon : 'globe',
        visible: typeof rec.visible === 'boolean' ? rec.visible : true,
        keywords: parseKeywordsInput(rec.keywords),
      });
    }
  }

  const seenCategories = new Set<string>();
  const categories: WorkCategoryPill[] = [];
  if (Array.isArray(obj.categories)) {
    for (const item of obj.categories) {
      if (!item || typeof item !== 'object') continue;
      const rec = item as Record<string, unknown>;
      const labelEn = String(rec.labelEn ?? '').trim();
      const buttonId = String(rec.buttonId ?? '').trim();
      if (!labelEn || !buttonId) continue;
      let id = slugifyFilterId(String(rec.id ?? labelEn), 'cat');
      if (seenCategories.has(`${buttonId}:${id}`)) {
        id = `${id}-${seenCategories.size + 1}`;
      }
      seenCategories.add(`${buttonId}:${id}`);
      categories.push({
        id,
        buttonId,
        labelEn,
        labelIt: String(rec.labelIt ?? '').trim() || labelEn,
        keywords: parseKeywordsInput(rec.keywords),
        visible: typeof rec.visible === 'boolean' ? rec.visible : true,
      });
    }
  }

  const showCardBadges =
    typeof obj.showCardBadges === 'boolean' ? obj.showCardBadges : true;
  const defaultWebBadge =
    typeof obj.defaultWebBadge === 'string' && obj.defaultWebBadge.trim()
      ? obj.defaultWebBadge.trim()
      : 'SAAS & WEB';
  const defaultAppBadge =
    typeof obj.defaultAppBadge === 'string' && obj.defaultAppBadge.trim()
      ? obj.defaultAppBadge.trim()
      : 'MOBILE APP';

  const projectBadges: Record<string, string> = {};
  if (obj.projectBadges && typeof obj.projectBadges === 'object' && !Array.isArray(obj.projectBadges)) {
    for (const [slug, val] of Object.entries(obj.projectBadges as Record<string, unknown>)) {
      const cleanSlug = String(slug ?? '').trim();
      const cleanVal = String(val ?? '').trim();
      if (cleanSlug && cleanVal) {
        projectBadges[cleanSlug] = cleanVal;
      }
    }
  }

  return {
    buttons,
    categories,
    showCardBadges,
    defaultWebBadge,
    defaultAppBadge,
    projectBadges,
  };
}
