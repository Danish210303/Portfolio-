/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#FAFAF8",
          dark: "#0A0A0B",
        },
        surface: {
          DEFAULT: "#F2F2EE",
          dark: "#141416",
        },
        ink: {
          DEFAULT: "#111113",
          dark: "#F5F5F4",
        },
        muted: {
          DEFAULT: "#6B6B6E",
          dark: "#9A9A9E",
        },
        line: {
          DEFAULT: "rgba(17,17,19,0.08)",
          dark: "rgba(245,245,244,0.10)",
        },
        accent: {
          DEFAULT: "#5B5BEF",
          soft: "#EEEEFD",
          dark: "#7C7CF5",
        },
        signal: {
          DEFAULT: "#12B76A",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        "hero-h1": ["clamp(2.5rem, 5.5vw, 4.5rem)", { lineHeight: "1.05", letterSpacing: "-0.035em" }],
        "section-h2": ["clamp(2.125rem, 4vw, 3.25rem)", { lineHeight: "1.12", letterSpacing: "-0.025em" }],
        "card-h3": ["clamp(1.25rem, 1.8vw, 1.5rem)", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
        "body-lg": ["clamp(1.0625rem, 0.4vw + 0.95rem, 1.1875rem)", { lineHeight: "1.7", letterSpacing: "-0.005em" }],
        eyebrow: ["12.5px", { lineHeight: "1.2", letterSpacing: "3px" }],
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17,17,19,0.04), 0 8px 24px -12px rgba(17,17,19,0.10)",
        "soft-dark": "0 1px 2px rgba(0,0,0,0.3), 0 8px 24px -12px rgba(0,0,0,0.5)",
        glow: "0 0 0 1px rgba(91,91,239,0.15), 0 8px 30px -8px rgba(91,91,239,0.35)",
      },
      backgroundImage: {
        "dot-grid": "radial-gradient(circle, currentColor 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: 0.6 },
          "50%": { opacity: 1 },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
