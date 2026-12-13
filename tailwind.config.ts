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
          "navy-deep": "#0B1324",
          "navy-light": "#1A2B4C",
          blue: "#3156A3",
          "blue-light": "#4670C7",
          gold: "#D6AD55",
          "gold-soft": "#E8CA86",
          "gold-deep": "#B38A35",
          white: "#F5F6FA",
          surface: "#FFFFFF",
          "dark-surface": "#0E182D",
          "dark-elevated": "#152340",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        academic: "0 10px 30px -12px rgba(16, 27, 50, 0.10)",
        "academic-lg": "0 20px 50px -16px rgba(16, 27, 50, 0.16)",
        dock: "0 14px 40px -10px rgba(16, 27, 50, 0.18), 0 0 0 1px rgba(16, 27, 50, 0.06)",
        "gold-glow": "0 8px 24px -6px rgba(214, 173, 85, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
