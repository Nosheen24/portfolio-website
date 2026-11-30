import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark "DevHQ" palette — deep space background with teal/coral accents
        void: "#070A0F", // page background
        panel: "#0E141B", // cards
        mist: "#141C25", // elevated surfaces / alt sections
        edge: "rgba(255,255,255,0.08)", // hairline borders
        cloud: {
          DEFAULT: "#E8EFF6", // primary text
          soft: "#A4B2C0", // secondary text
          faint: "#7C8896", // muted / meta (contrast-safe on dark bg)
        },
        // Primary accent — teal (brightened for dark backgrounds)
        teal: {
          DEFAULT: "#18D6C2",
          deep: "#0FB3A3",
          soft: "#7FD6CD",
          wash: "rgba(24,214,194,0.12)",
        },
        // Secondary accent — warm coral
        coral: {
          DEFAULT: "#FF6B5B",
          deep: "#E5533F",
          wash: "rgba(255,107,91,0.12)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      backgroundImage: {
        dots: "radial-gradient(rgba(24,214,194,0.18) 1px, transparent 1px)",
        grid: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(24,214,194,0.45)",
        card: "0 10px 40px -20px rgba(0,0,0,0.8)",
        lift: "0 24px 60px -24px rgba(24,214,194,0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease forwards",
        float: "float 7s ease-in-out infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
