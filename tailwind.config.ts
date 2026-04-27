import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A0A0A",
        gold: "#D4AF37",
        softGold: "#F5D97E",
        darkCard: "#111111",
        borderGlow: "#2A2A2A",
      },
    },
  },
  plugins: [],
};

export default config;