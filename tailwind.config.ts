import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        quantum: {
          glass: "rgba(26,22,42,0.6)",
          glassBorder: "rgba(212,175,55,0.12)",
          neon: "#d4af37",
          neonAlt: "#4a3a6a",
          bg: "#0c0a14",
          surface: "#14121e",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-neon": "linear-gradient(135deg, #d4af37 0%, #4a3a6a 100%)",
      },
      boxShadow: {
        neon: "0 0 24px rgba(212, 175, 55, 0.28)",
        neonGlow: "0 0 48px rgba(212, 175, 55, 0.12)",
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(212, 175, 55, 0.45)" },
          "50%": { opacity: "0.85", boxShadow: "0 0 14px 4px rgba(212, 175, 55, 0.2)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
