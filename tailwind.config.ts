import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        bebas: ["var(--font-bebas)", "sans-serif"],
        outfit: ["var(--font-outfit)", "sans-serif"],
      },
      colors: {
        porsche: {
          red: "#D5001C",
          gold: "#C8A96E",
          grey: "#2B2B2B",
          light: "#E6E6E6",
          dark: "#0A0A0A",
        },
      },
    },
  },
  plugins: [],
};

export default config;