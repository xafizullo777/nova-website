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
          "navy-deep": "#070E1D",
          "navy-light": "#1A2B4C",
          blue: "#3156A3",
          "blue-light": "#4670C7",
          electric: "#3B82F6",
          cyan: "#22D3EE",
          violet: "#6366F1",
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
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        academic: "0 10px 35px -12px rgba(16, 27, 50, 0.14)",
        "academic-lg": "0 24px 60px -18px rgba(7, 14, 29, 0.35)",
        "gold-glow": "0 0 28px -6px rgba(214, 173, 85, 0.42)",
        "spatial-glow": "0 0 42px -12px rgba(59, 130, 246, 0.32)",
      },
      backgroundImage: {
        "nova-grid":
          "radial-gradient(circle at 1px 1px, rgba(49, 86, 163, 0.14) 1px, transparent 0)",
        "nova-grid-dark":
          "radial-gradient(circle at 1px 1px, rgba(214, 173, 85, 0.13) 1px, transparent 0)",
      },
      backgroundSize: {
        "grid-28": "28px 28px",
      },
    },
  },
  plugins: [],
};

export default config;
