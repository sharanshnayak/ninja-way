export type InterfaceThemeId =
  | 'ember'
  | 'lightning'
  | 'rinnegan'
  | 'akatsuki'
  | 'forest'
  | 'gold';

export interface InterfaceThemePreset {
  id: InterfaceThemeId;
  name: string;
  subtitle: string;
  swatchHex: string;
  secondaryHex: string;
  bgHex: string;
  surfaceHex: string;
}

export const INTERFACE_THEMES: InterfaceThemePreset[] = [
  {
    id: 'ember',
    name: 'Obsidian Ember',
    subtitle: 'Classic Orange & Deep Void',
    swatchHex: '#EA580C',
    secondaryHex: '#DC2626',
    bgHex: '#08090D',
    surfaceHex: '#10121A',
  },
  {
    id: 'lightning',
    name: 'Chidori Cyan',
    subtitle: 'Electric Cyan & Deep Navy',
    swatchHex: '#0891B2',
    secondaryHex: '#2563EB',
    bgHex: '#060B12',
    surfaceHex: '#0D1522',
  },
  {
    id: 'rinnegan',
    name: 'Rinnegan Violet',
    subtitle: 'Astral Purple & Midnight',
    swatchHex: '#9333EA',
    secondaryHex: '#6366F1',
    bgHex: '#090712',
    surfaceHex: '#120F20',
  },
  {
    id: 'akatsuki',
    name: 'Akatsuki Crimson',
    subtitle: 'Imperial Rose Red & Charcoal',
    swatchHex: '#E11D48',
    secondaryHex: '#B91C1C',
    bgHex: '#0B070A',
    surfaceHex: '#150D12',
  },
  {
    id: 'forest',
    name: 'Senju Emerald',
    subtitle: 'Sage Emerald & Deep Pine',
    swatchHex: '#059669',
    secondaryHex: '#0D9488',
    bgHex: '#060D0A',
    surfaceHex: '#0D1914',
  },
  {
    id: 'gold',
    name: 'Minato Flash',
    subtitle: 'Solar Gold & Dark Graphite',
    swatchHex: '#D97706',
    secondaryHex: '#CA8A04',
    bgHex: '#0B0A06',
    surfaceHex: '#16140C',
  },
];

export function getThemePreset(themeId?: string): InterfaceThemePreset {
  return INTERFACE_THEMES.find((t) => t.id === themeId) || INTERFACE_THEMES[0];
}

export function applyInterfaceTheme(themeId?: InterfaceThemeId): void {
  if (typeof document === 'undefined') return;
  const preset = getThemePreset(themeId);
  document.documentElement.setAttribute('data-interface-theme', preset.id);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', preset.bgHex);
  }
}
