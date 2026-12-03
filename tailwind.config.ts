import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#121110",
        charcoal: "#121110",
        cream: "#EAE5DC",
        champagne: "#D6C3B3",
        roseEditorial: "#B5636E",
        cyanNeon: "#EAE5DC",
        violetNeon: "#9E515C",
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
        serifEditorial: ["var(--font-editorial-serif)", "Georgia", "serif"],
        signature: ["var(--font-signature)", "cursive"],
      },
      backgroundImage: {
        "cyber-grid":
          "linear-gradient(to right, rgba(234, 229, 220, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(181, 99, 110, 0.04) 1px, transparent 1px)",
      },
      boxShadow: {
        "cyan-glow": "0 0 28px rgba(234, 229, 220, 0.2)",
        "violet-glow": "0 0 28px rgba(158, 81, 92, 0.3)",
      },
      animation: {
        "pulse-slow": "pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
