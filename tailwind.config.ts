import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        /* Verde-água da mão/logo: cor principal, botões e seções escuras (900–950 = verde-escuro do "Bem"). */
        brand: {
          50: "#EEFBF9",
          100: "#CFF4EF",
          200: "#A0E8DF",
          300: "#63D5CA",
          400: "#22BBAF",
          500: "#009B91",
          600: "#008178",
          700: "#006861",
          800: "#04524E",
          900: "#054541",
          950: "#022B29",
        },
        /* Verde-grafite: seções escuras neutras. */
        navy: {
          50: "#F3F7F7",
          100: "#E3ECEB",
          200: "#C6D6D5",
          300: "#9DB7B5",
          400: "#6E918F",
          500: "#527573",
          600: "#3F5E5C",
          700: "#2F4A48",
          800: "#1F3735",
          900: "#142725",
          950: "#0B1918",
        },
        /* Coral do coração e do "Vê": destaques secundários. */
        accent: {
          50: "#FFF3F1",
          100: "#FFE3E0",
          200: "#FFCBC6",
          300: "#FFA79F",
          400: "#FA7C70",
          500: "#F26157",
          600: "#DE4438",
          700: "#BA3329",
          800: "#992D25",
          900: "#7F2A24",
          950: "#45110D",
        },
        ink: {
          DEFAULT: "#0B302D",
          soft: "#3D5552",
          muted: "#5F716E",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,48,45,.04), 0 8px 24px -12px rgba(11,48,45,.14)",
        card: "0 2px 4px rgba(11,48,45,.04), 0 18px 40px -20px rgba(11,48,45,.22)",
        lift: "0 8px 12px rgba(11,48,45,.05), 0 32px 60px -28px rgba(0,129,120,.32)",
        glow: "0 0 0 1px rgba(0,129,120,.18), 0 22px 60px -24px rgba(0,129,120,.45)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(.85)", opacity: "0.7" },
          "80%,100%": { transform: "scale(1.6)", opacity: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseRing: "pulseRing 2.6s cubic-bezier(.24,.8,.4,1) infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
