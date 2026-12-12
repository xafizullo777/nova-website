import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nova: {
          navy: "#101B32",
          "navy-deep": "#0A1224",
          "navy-light": "#1A2B4C",
          blue: "#3156A3",
          "blue-light": "#4670C7",
          gold: "#D6AD55",
          "gold-soft": "#E5C67E",
          "gold-deep": "#B38A35",
          white: "#F5F6FA",
          surface: "#FFFFFF",
          "dark-surface": "#15223D",
          "dark-elevated": "#1C2D4F",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        academic: "0 10px 35px -12px rgba(16, 27, 50, 0.12)",
        "academic-lg": "0 24px 60px -18px rgba(16, 27, 50, 0.22)",
        "gold-glow": "0 0 28px -6px rgba(214, 173, 85, 0.35)",
      },
      backgroundImage: {
        "nova-grid":
          "radial-gradient(circle at 1px 1px, rgba(49, 86, 163, 0.14) 1px, transparent 0)",
        "nova-grid-dark":
          "radial-gradient(circle at 1px 1px, rgba(214, 173, 85, 0.14) 1px, transparent 0)",
      },
      backgroundSize: {
        "grid-28": "28px 28px",
      },
    },
  },
  plugins: [],
};

export default config;
