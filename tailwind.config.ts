import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#1B1713",
        clay: {
          DEFAULT: "#BF5335",
          dark: "#8C3B26",
          light: "#D97A55",
        },
        sand: {
          DEFAULT: "#D8BE96",
          light: "#F1E7D4",
          pale: "#FAF5EB",
        },
        stone: "#4A4038",
      },
      fontFamily: {
        display: ["var(--font-almarai)", "sans-serif"],
        body: ["var(--font-tajawal)", "sans-serif"],
      },
      backgroundImage: {
        "tile-noise":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
export default config;
