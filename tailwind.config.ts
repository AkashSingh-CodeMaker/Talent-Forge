import type { Config } from "tailwindcss";

/**
 * TalentForge Design System — Tailwind Configuration
 *
 * Tailwind CSS v4 uses CSS-first configuration via @theme in globals.css.
 * This file provides IDE autocomplete, documentation, and tooling integration.
 */
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        surface: {
          DEFAULT: "hsl(var(--surface) / <alpha-value>)",
          elevated: "hsl(var(--surface-elevated) / <alpha-value>)",
          overlay: "hsl(var(--surface-overlay) / <alpha-value>)",
        },
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover) / <alpha-value>)",
          foreground: "hsl(var(--popover-foreground) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        success: {
          DEFAULT: "hsl(var(--success) / <alpha-value>)",
          foreground: "hsl(var(--success-foreground) / <alpha-value>)",
        },
        warning: {
          DEFAULT: "hsl(var(--warning) / <alpha-value>)",
          foreground: "hsl(var(--warning-foreground) / <alpha-value>)",
        },
        info: {
          DEFAULT: "hsl(var(--info) / <alpha-value>)",
          foreground: "hsl(var(--info-foreground) / <alpha-value>)",
        },
        border: {
          DEFAULT: "hsl(var(--border) / <alpha-value>)",
          subtle: "hsl(var(--border-subtle) / <alpha-value>)",
          strong: "hsl(var(--border-strong) / <alpha-value>)",
        },
        input: "hsl(var(--input) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        sidebar: {
          DEFAULT: "hsl(var(--sidebar) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-foreground) / <alpha-value>)",
          border: "hsl(var(--sidebar-border) / <alpha-value>)",
          accent: "hsl(var(--sidebar-accent) / <alpha-value>)",
          "accent-foreground":
            "hsl(var(--sidebar-accent-foreground) / <alpha-value>)",
        },
        brand: {
          purple: {
            50: "hsl(var(--tf-purple-50) / <alpha-value>)",
            100: "hsl(var(--tf-purple-100) / <alpha-value>)",
            200: "hsl(var(--tf-purple-200) / <alpha-value>)",
            300: "hsl(var(--tf-purple-300) / <alpha-value>)",
            400: "hsl(var(--tf-purple-400) / <alpha-value>)",
            500: "hsl(var(--tf-purple-500) / <alpha-value>)",
            600: "hsl(var(--tf-purple-600) / <alpha-value>)",
            700: "hsl(var(--tf-purple-700) / <alpha-value>)",
            800: "hsl(var(--tf-purple-800) / <alpha-value>)",
            900: "hsl(var(--tf-purple-900) / <alpha-value>)",
          },
          blue: {
            50: "hsl(var(--tf-blue-50) / <alpha-value>)",
            100: "hsl(var(--tf-blue-100) / <alpha-value>)",
            200: "hsl(var(--tf-blue-200) / <alpha-value>)",
            300: "hsl(var(--tf-blue-300) / <alpha-value>)",
            400: "hsl(var(--tf-blue-400) / <alpha-value>)",
            500: "hsl(var(--tf-blue-500) / <alpha-value>)",
            600: "hsl(var(--tf-blue-600) / <alpha-value>)",
            700: "hsl(var(--tf-blue-700) / <alpha-value>)",
            800: "hsl(var(--tf-blue-800) / <alpha-value>)",
            900: "hsl(var(--tf-blue-900) / <alpha-value>)",
          },
        },
        chart: {
          1: "hsl(var(--chart-1) / <alpha-value>)",
          2: "hsl(var(--chart-2) / <alpha-value>)",
          3: "hsl(var(--chart-3) / <alpha-value>)",
          4: "hsl(var(--chart-4) / <alpha-value>)",
          5: "hsl(var(--chart-5) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": ["var(--font-size-display-xl)", { lineHeight: "var(--line-height-display)", letterSpacing: "var(--letter-spacing-tight)" }],
        "display-lg": ["var(--font-size-display-lg)", { lineHeight: "var(--line-height-display)", letterSpacing: "var(--letter-spacing-tight)" }],
        "display-md": ["var(--font-size-display-md)", { lineHeight: "var(--line-height-display)", letterSpacing: "var(--letter-spacing-tight)" }],
        "display-sm": ["var(--font-size-display-sm)", { lineHeight: "var(--line-height-heading)", letterSpacing: "var(--letter-spacing-tight)" }],
        "heading-xl": ["var(--font-size-heading-xl)", { lineHeight: "var(--line-height-heading)", letterSpacing: "var(--letter-spacing-tight)" }],
        "heading-lg": ["var(--font-size-heading-lg)", { lineHeight: "var(--line-height-heading)", letterSpacing: "var(--letter-spacing-normal)" }],
        "heading-md": ["var(--font-size-heading-md)", { lineHeight: "var(--line-height-compact)", letterSpacing: "var(--letter-spacing-normal)" }],
        "heading-sm": ["var(--font-size-heading-sm)", { lineHeight: "var(--line-height-compact)", letterSpacing: "var(--letter-spacing-normal)" }],
        "body-lg": ["var(--font-size-body-lg)", { lineHeight: "var(--line-height-body)" }],
        "body-md": ["var(--font-size-body-md)", { lineHeight: "var(--line-height-body)" }],
        "body-sm": ["var(--font-size-body-sm)", { lineHeight: "var(--line-height-body)" }],
        "body-xs": ["var(--font-size-body-xs)", { lineHeight: "var(--line-height-compact)" }],
        label: ["var(--font-size-label)", { lineHeight: "var(--line-height-compact)", letterSpacing: "var(--letter-spacing-wide)" }],
        caption: ["var(--font-size-caption)", { lineHeight: "var(--line-height-compact)", letterSpacing: "var(--letter-spacing-wider)" }],
      },
      spacing: {
        "0.5": "var(--space-0-5)",
        "1.5": "var(--space-1-5)",
        "2.5": "var(--space-2-5)",
        "3.5": "var(--space-3-5)",
        "4.5": "var(--space-4)",
        "13": "var(--space-14)",
        "15": "var(--space-16)",
        "18": "var(--space-20)",
        "22": "var(--space-24)",
      },
      borderRadius: {
        xs: "var(--radius-xs)",
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        "3xl": "var(--radius-3xl)",
      },
      boxShadow: {
        xs: "var(--shadow-xs)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        "2xl": "var(--shadow-2xl)",
        inner: "var(--shadow-inner)",
        "glow-purple": "var(--shadow-glow-purple)",
        "glow-blue": "var(--shadow-glow-blue)",
        "glow-brand": "var(--shadow-glow-brand)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        normal: "var(--duration-normal)",
        slow: "var(--duration-slow)",
        slower: "var(--duration-slower)",
      },
      transitionTimingFunction: {
        spring: "var(--ease-spring)",
        smooth: "var(--ease-smooth)",
      },
      maxWidth: {
        "container-sm": "var(--container-sm)",
        "container-md": "var(--container-md)",
        "container-lg": "var(--container-lg)",
        "container-xl": "var(--container-xl)",
        "container-2xl": "var(--container-2xl)",
      },
      height: {
        header: "var(--header-height)",
      },
      width: {
        sidebar: "var(--sidebar-width)",
        "sidebar-collapsed": "var(--sidebar-width-collapsed)",
      },
      animation: {
        "fade-in": "tf-fade-in var(--duration-normal) var(--ease-out) forwards",
        "slide-up": "tf-slide-up var(--duration-normal) var(--ease-out) forwards",
        "scale-in": "tf-scale-in var(--duration-normal) var(--ease-spring) forwards",
        "glow-pulse": "tf-glow-pulse 3s var(--ease-in-out) infinite",
      },
      keyframes: {
        "tf-fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "tf-slide-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "tf-scale-in": {
          from: { opacity: "0", transform: "scale(0.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "tf-glow-pulse": {
          "0%, 100%": { boxShadow: "var(--shadow-glow-brand)" },
          "50%": { boxShadow: "var(--shadow-glow-purple)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
