import type { ThemeConfig } from '../types/portfolio';

/**
 * Centralized theme and institutional branding configuration.
 * Update colors, font stacks, or school crest/monogram here to rebrand
 * the entire portfolio for any school or educational institution.
 */
export const themeConfig: ThemeConfig = {
  palette: {
    deepNavy: '#14243A',
    deepNavyDark: '#0D1929',
    ivory: '#F8F7F3',
    white: '#FFFFFF',
    mutedGold: '#B69A63',
    accessibleGold: '#7D6333',
    charcoal: '#343A40',
    slate: '#555C63',
    borderLight: '#E3DDD0',
  },
  typography: {
    headingFont: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
    bodyFont: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  branding: {
    // Replace `null` with a verified crest path such as "/images/school-crest.png"
    schoolLogoSrc: null,
    schoolLogoAlt: '[School Name] Crest',
    // Displayed inside the subtle architectural seal when no image crest is supplied
    monogram: 'P',
    institutionContextLabel: '[Institution Type / Educational Context]',
  },
};

/**
 * Applies the theme tokens as CSS custom properties on :root so all components
 * dynamically inherit any palette or font customization.
 */
export function applyThemeVariables(config: ThemeConfig): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const { palette, typography } = config;

  root.style.setProperty('--color-navy', palette.deepNavy);
  root.style.setProperty('--color-navy-dark', palette.deepNavyDark);
  root.style.setProperty('--color-ivory', palette.ivory);
  root.style.setProperty('--color-white', palette.white);
  root.style.setProperty('--color-gold', palette.mutedGold);
  root.style.setProperty('--color-gold-accessible', palette.accessibleGold);
  root.style.setProperty('--color-charcoal', palette.charcoal);
  root.style.setProperty('--color-slate', palette.slate);
  root.style.setProperty('--color-border-light', palette.borderLight);

  root.style.setProperty('--font-serif', typography.headingFont);
  root.style.setProperty('--font-sans', typography.bodyFont);
}
