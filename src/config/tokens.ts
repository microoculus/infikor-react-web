/**
 * INFIKOR Corporate Design Tokens
 * Institutional Healthcare & Pharmaceutical Investment Holding Design System
 */

export const tokens = {
  colors: {
    brand: {
      primary: '#3F4083',
      primaryHover: '#313272',
      primaryActive: '#252654',
      primaryLight: '#F2F3FA',
      primarySubtle: '#E8E9F6',
    },
    neutral: {
      950: '#0B0D17', // Pitch Dark
      900: '#141724', // Deep Corporate Navy/Slate
      800: '#1E2337', // Dark Card/Surface
      700: '#334155', // Slate Body Strong
      600: '#475569', // Slate Body Neutral
      500: '#64748B', // Slate Muted/Supporting
      400: '#94A3B8', // Placeholder/Inactive
      300: '#CBD5E1', // Border Medium
      200: '#E2E8F0', // Border Subtle
      100: '#F1F5F9', // Surface Alternate
      50: '#F8FAFC',  // Surface Default
      white: '#FFFFFF',
    },
    accent: {
      teal: '#0E7490',
      gold: '#C59B27',
      goldLight: '#FEF9C3',
      blue: '#2563EB',
    },
    state: {
      success: '#059669',
      error: '#DC2626',
      warning: '#D97706',
      info: '#2563EB',
    },
  },
  typography: {
    fonts: {
      display: 'var(--font-dm-serif), Georgia, serif',
      body: 'var(--font-roboto), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  containers: {
    narrow: 'max-w-4xl',
    default: 'max-w-7xl',
    wide: 'max-w-[1440px]',
  },
  radii: {
    none: '0px',
    sm: '4px',
    md: '6px',
    lg: '8px',
    xl: '12px',
    full: '9999px',
  },
  shadows: {
    none: 'none',
    subtle: '0 1px 3px 0 rgba(15, 23, 42, 0.05)',
    card: '0 4px 6px -1px rgba(15, 23, 42, 0.05), 0 2px 4px -2px rgba(15, 23, 42, 0.03)',
    elevated: '0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.04)',
    dropdown: '0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.04)',
  },
  transitions: {
    fast: '150ms cubic-bezier(0.16, 1, 0.3, 1)',
    normal: '250ms cubic-bezier(0.16, 1, 0.3, 1)',
    smooth: '350ms cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

export type DesignTokens = typeof tokens;
