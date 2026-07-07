/**
 * TalentForge Design Tokens — TypeScript exports for programmatic usage
 */

export const colors = {
  brand: {
    purple: {
      50: "hsl(270 100% 98%)",
      100: "hsl(269 100% 95%)",
      200: "hsl(269 100% 90%)",
      300: "hsl(270 95% 82%)",
      400: "hsl(271 91% 72%)",
      500: "hsl(271 81% 56%)",
      600: "hsl(272 72% 47%)",
      700: "hsl(273 67% 39%)",
      800: "hsl(274 66% 32%)",
      900: "hsl(274 66% 26%)",
    },
    blue: {
      50: "hsl(214 100% 97%)",
      100: "hsl(214 95% 93%)",
      200: "hsl(213 97% 87%)",
      300: "hsl(212 96% 78%)",
      400: "hsl(213 94% 68%)",
      500: "hsl(217 91% 60%)",
      600: "hsl(221 83% 53%)",
      700: "hsl(224 76% 48%)",
      800: "hsl(226 71% 40%)",
      900: "hsl(224 64% 33%)",
    },
  },
  semantic: {
    success: "hsl(var(--success))",
    warning: "hsl(var(--warning))",
    error: "hsl(var(--destructive))",
    info: "hsl(var(--info))",
  },
} as const;

export const typography = {
  display: {
    xl: { size: "4.5rem", lineHeight: "1.05", weight: 700 },
    lg: { size: "3.75rem", lineHeight: "1.05", weight: 700 },
    md: { size: "3rem", lineHeight: "1.05", weight: 700 },
    sm: { size: "2.25rem", lineHeight: "1.2", weight: 600 },
  },
  heading: {
    xl: { size: "1.875rem", lineHeight: "1.2", weight: 600 },
    lg: { size: "1.5rem", lineHeight: "1.2", weight: 600 },
    md: { size: "1.25rem", lineHeight: "1.4", weight: 600 },
    sm: { size: "1.125rem", lineHeight: "1.4", weight: 500 },
  },
  body: {
    lg: { size: "1.125rem", lineHeight: "1.6", weight: 400 },
    md: { size: "1rem", lineHeight: "1.6", weight: 400 },
    sm: { size: "0.875rem", lineHeight: "1.6", weight: 400 },
    xs: { size: "0.75rem", lineHeight: "1.4", weight: 400 },
  },
  label: { size: "0.8125rem", lineHeight: "1.4", weight: 500 },
  caption: { size: "0.6875rem", lineHeight: "1.4", weight: 500 },
} as const;

export const spacing = {
  0: "0px",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
} as const;

export const radius = {
  none: "0px",
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.25rem",
  "3xl": "1.5rem",
  full: "9999px",
} as const;

export const elevation = {
  xs: "var(--shadow-xs)",
  sm: "var(--shadow-sm)",
  md: "var(--shadow-md)",
  lg: "var(--shadow-lg)",
  xl: "var(--shadow-xl)",
  "2xl": "var(--shadow-2xl)",
  glowPurple: "var(--shadow-glow-purple)",
  glowBlue: "var(--shadow-glow-blue)",
  glowBrand: "var(--shadow-glow-brand)",
} as const;

export const motion = {
  duration: {
    instant: 0,
    fast: 150,
    normal: 250,
    slow: 400,
    slower: 600,
  },
  easing: {
    linear: "linear",
    in: "cubic-bezier(0.4, 0, 1, 1)",
    out: "cubic-bezier(0, 0, 0.2, 1)",
    inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    smooth: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  },
} as const;

export const layout = {
  container: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1440px",
  },
  sidebar: {
    width: "16rem",
    collapsed: "4.25rem",
  },
  header: {
    height: "4rem",
  },
} as const;

export type ThemeMode = "light" | "dark" | "system";
