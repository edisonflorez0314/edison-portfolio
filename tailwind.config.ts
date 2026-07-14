import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0b1020",
        bg2: "#111834",
        card: "#161f42",
        card2: "#1b2550",
        line: "#243056",
        txt: "#e8edff",
        sub: "#9fb0d8",
        gold: "#ffcf5c",
        iris: "#6a5cff",
        mint: "#00d3a7",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { grid: "1180px" },
    },
  },
  plugins: [],
};

export default config;
