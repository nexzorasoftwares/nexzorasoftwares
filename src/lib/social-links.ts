export type SocialPlatformIcon =
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'linkedin'
  | 'twitter'
  | 'github'
  | 'globe';

export const SOCIAL_ICON_OPTIONS: { id: SocialPlatformIcon; label: string }[] = [
  { id: 'instagram', label: 'Instagram' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'twitter', label: 'X / Twitter' },
  { id: 'github', label: 'GitHub' },
  { id: 'globe', label: 'Website / Other' },
];

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
  icon: SocialPlatformIcon;
  visible: boolean;
}

export const DEFAULT_SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/mdsoftware51068/',
    icon: 'instagram',
    visible: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61597071153425',
    icon: 'facebook',
    visible: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/',
    icon: 'youtube',
    visible: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/md-software-299975453/',
    icon: 'linkedin',
    visible: true,
  },
];

const VALID_SOCIAL_ICONS = new Set<SocialPlatformIcon>(
  SOCIAL_ICON_OPTIONS.map((opt) => opt.id)
);

export function slugifySocialId(value: string): string {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || `social-${Date.now()}`;
}

export function normalizeSocialUrl(raw: unknown): string {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function normalizeSocialLinks(raw: unknown): SocialLinkItem[] {
  if (!Array.isArray(raw)) {
    return DEFAULT_SOCIAL_LINKS.map((item) => ({ ...item }));
  }

  const seen = new Set<string>();
  const result: SocialLinkItem[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    const label = String(obj.label ?? '').trim();
    const url = normalizeSocialUrl(obj.url);
    if (!label || !url) continue;

    let id = slugifySocialId(String(obj.id ?? label));
    if (seen.has(id)) {
      id = `${id}-${seen.size + 1}`;
    }
    seen.add(id);

    const rawIcon = String(obj.icon ?? 'globe') as SocialPlatformIcon;
    result.push({
      id,
      label,
      url,
      icon: VALID_SOCIAL_ICONS.has(rawIcon) ? rawIcon : 'globe',
      visible: typeof obj.visible === 'boolean' ? obj.visible : true,
    });
  }

  return result;
}
