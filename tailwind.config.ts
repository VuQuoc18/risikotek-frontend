import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#071421",
        navy: {
          DEFAULT: "#0b2033",
          50: "#eaf1f7",
          100: "#d0e0ed",
          200: "#a3c2db",
          300: "#719fc4",
          400: "#447baa",
          500: "#1e588a",
          600: "#14426b",
          700: "#102b42",
          800: "#0b2033",
          900: "#071421",
        },
        panel: "#123149",
        cyan: {
          DEFAULT: "#66e3dc",
          light: "#9af3ee",
          dark: "#2fb0a8",
        },
        orange: {
          DEFAULT: "#ff6b35",
          light: "#ff8a5b",
          dark: "#e0531f",
        },
        paper: "#f5f7f8",
        muted: "#9fb0bd",
        line: "rgba(255, 255, 255, 0.12)",
        "line-light": "rgba(7, 20, 33, 0.08)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 25px rgba(102, 227, 220, 0.25)",
        "glow-orange": "0 0 25px rgba(255, 107, 53, 0.3)",
        card: "0 20px 40px -15px rgba(3, 16, 28, 0.35)",
        elevated: "0 24px 70px rgba(3, 16, 28, 0.18)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "signal-flow": "signal 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        signal: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
