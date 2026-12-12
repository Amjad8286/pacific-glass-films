import type { Config } from "tailwindcss";

/**
 * Pacific Glass Films design tokens — "premium glass & gold".
 *
 * Every hue is sampled from the logo artwork (src/assets/brand/logo-source.png):
 * the black ground, the metallic gold of the P and the PACIFIC wordmark, the
 * chrome of the G and GLASS FILMS, and the glass-blue of the skyline in the mark.
 *
 *   ink    — near-black grounds (header, hero, dark bands, footer) and, on light
 *            surfaces, the heading/body/muted text greys (ink.body, ink.muted).
 *   ivory  — text on dark grounds.
 *   paper  — warm off-white light surfaces, so gold reads rich rather than yellow.
 *   gold   — the signature accent: CTAs, hairlines, numerals, icon strokes.
 *   chrome — large display text and dividers on dark.
 *   glass  — atmospheric/functional blue, used sparingly.
 *
 * Contrast (WCAG 2.x) of every text pairing in use — all AA or better:
 *   ink        on paper 18.6:1   on white 20.1:1   on paper-deep 16.9:1
 *   ink.body   on paper 10.5:1   on white 11.3:1   on paper-deep  9.5:1
 *   ink.muted  on paper  5.5:1   on white  6.0:1   on paper-deep  5.0:1
 *   gold.deep  on paper  5.6:1   on white  6.1:1   on paper-deep  5.1:1
 *   glass.deep on paper  6.6:1
 *   ivory       on ink 18.0:1    on ink.raised 15.9:1
 *   ivory.body  on ink 12.1:1    on ink.raised 10.6:1
 *   ivory.muted on ink  7.0:1    on ink.raised  6.2:1
 *   gold.light  on ink 14.1:1    gold on ink 9.0:1    glass.light on ink 10.7:1
 *   ink on the gold button gradient: 7.6:1 (darkest stop) to 16.8:1 (lightest)
 * Plain `gold` on paper is 2.1:1 — fills, lines and icons only, never text.
 * Rule of thumb: gold.deep for brand text on light surfaces, gold.light on dark.
 *
 * `tone.*` colours resolve through CSS variables set by [data-tone] in
 * globals.css, so a component reads correctly on light and dark bands without a
 * prop. They are defined from these same tokens via theme().
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#070708",
          soft: "#0F0F11",
          raised: "#18181B",
          line: "#2A2A2F",
          body: "#3D3A35",
          muted: "#67635B",
        },
        ivory: {
          DEFAULT: "#F5F2EB",
          body: "#CDC8BE",
          muted: "#9D988E",
        },
        paper: {
          DEFAULT: "#F8F6F1",
          deep: "#EFEBE3",
          line: "#E3DDD1",
        },
        gold: {
          light: "#F3D674",
          DEFAULT: "#D4A64B",
          deep: "#805C1D",
          dark: "#6F5425",
        },
        chrome: {
          light: "#F5F5F5",
          DEFAULT: "#C4C4C4",
          deep: "#8D8D8D",
        },
        glass: {
          light: "#78C6F0",
          DEFAULT: "#3B80C2",
          deep: "#285A8F",
          dark: "#183A5E",
        },
        tone: {
          heading: "var(--tone-heading)",
          body: "var(--tone-body)",
          muted: "var(--tone-muted)",
          accent: "var(--tone-accent)",
          line: "var(--tone-line)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        eyebrow: "0.24em",
        wordmark: "0.36em",
      },
      maxWidth: {
        page: "1240px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 16, 8, 0.04), 0 18px 40px -28px rgba(20, 16, 8, 0.32)",
        lift: "0 2px 4px rgba(20, 16, 8, 0.04), 0 34px 60px -30px rgba(20, 16, 8, 0.45)",
        panel: "0 40px 90px -40px rgba(0, 0, 0, 0.85)",
        gold: "0 14px 30px -14px rgba(212, 166, 75, 0.65)",
        "gold-lg": "0 22px 50px -20px rgba(212, 166, 75, 0.7)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "zoom-in": {
          "0%": { opacity: "0", transform: "scale(0.97)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-from-right": {
          "0%": { opacity: "0", transform: "translateX(28px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-from-left": {
          "0%": { opacity: "0", transform: "translateX(-28px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Very slow drift on hero imagery, like light moving across a pane.
        drift: {
          "0%": { transform: "scale(1.04) translate3d(0, 0, 0)" },
          "100%": { transform: "scale(1.12) translate3d(-1.5%, -1.5%, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        rise: "rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "fade-in": "fade-in 0.2s ease-out both",
        "zoom-in": "zoom-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) both",
        "slide-from-right": "slide-from-right 0.28s cubic-bezier(0.16, 1, 0.3, 1) both",
        "slide-from-left": "slide-from-left 0.28s cubic-bezier(0.16, 1, 0.3, 1) both",
        "slide-down": "slide-down 0.22s cubic-bezier(0.16, 1, 0.3, 1) both",
        drift: "drift 22s ease-in-out infinite alternate",
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
