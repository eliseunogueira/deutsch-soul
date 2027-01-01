// src/styles/design-system.ts
// Design system tokens for Deutsch Soul - Premium Apple-inspired design

export const colors = {
  // Canvas & Surfaces
  canvas: {
    light: '#F5F5F7',
    dark: '#1C1C1E',
  },
  surface: {
    light: '#FFFFFF',
    dark: '#2C2C2E',
  },

  // Text
  text: {
    primary: {
      light: '#1C1C1E',
      dark: '#FAFAFA',
    },
    secondary: {
      light: '#6E6E73',
      dark: '#A1A1A6',
    },
    disabled: {
      light: '#C7C7CC',
      dark: '#6E6E73',
    },
  },

  // Brand & Actions
  brand: {
    // German-inspired green
    primary: '#007A5E',
    light: '#E6F4F1',
    dark: '#00624A',
  },
  action: {
    // Apple-like blue
    primary: '#0A84FF',
    light: '#E8F2FF',
    dark: '#0A78E8',
  },

  // Feedback states
  success: {
    primary: '#34C759',
    light: '#E6FFEC',
    dark: '#2ACC4A',
  },
  warning: {
    primary: '#FF9500',
    light: '#FFF4E5',
    dark: '#FFB347',
  },
  error: {
    primary: '#FF3B30',
    light: '#FFEAEA',
    dark: '#FF5F57',
  },

  // Gender colors (German articles)
  gender: {
    masculine: '#0A84FF',  // Blue
    feminine: '#FF5D62', // Coral pink
    neuter: '#34C759',    // Green
    plural: '#FF9500',    // Orange
  },

  // Borders & dividers
  border: {
    light: '#D1D1D6',
    dark: '#3A3A3C',
  },

  // Shadows
  shadow: {
    sm: '0px 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0px 4px 6px rgba(0, 0, 0, 0.08)',
    lg: '0px 8px 16px rgba(0, 0, 0, 0.10)',
    xl: '0px 12px 24px rgba(0, 0, 0, 0.12)',
  },
}

export const typography = {
  fontSans: `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
  fontSerif: `"EB Garamond", Georgia, serif`,
  fontMono: `"Fira Code", "SF Mono", Menlo, monospace`,

  sizes: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
  },

  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
}

export const spacing = {
  xs: '0.25rem',  // 4px
  sm: '0.5rem',   // 8px
  md: '0.75rem',  // 12px
  gap: '1rem',    // 16px
  lg: '1.25rem', // 20px
  xl: '1.5rem',  // 24px
  '2xl': '2rem', // 32px
  '3xl': '2.5rem', // 40px
  '4xl': '3rem',   // 48px
  '5xl': '4rem',   // 64px
}

export const radius = {
  sm: '0.375rem',  // 6px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.5rem', // 24px
  full: '9999px',
}

export const timing = {
  fast: '150ms',
  normal: '250ms',
  slow: '350ms',
}

export const breakpoints = {
  sm: 640,   // mobile landscape
  md: 768,   // tablet portrait
  lg: 1024,  // desktop small
  xl: 1280,  // desktop
  '2xl': 1536,
}

// Animation presets
export const animations = {
  easing: {
    in: 'cubic-bezier(0.4, 0, 0.2, 1)',
    out: 'cubic-bezier(0.4, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  duration: {
    fast: '150ms',
    normal: '250ms',
    slow: '350ms',
  },
}