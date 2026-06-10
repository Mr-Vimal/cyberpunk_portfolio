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
        mono: ["JetBrains Mono", "monospace"],
        display: ["Bebas Neue", "sans-serif"],
        ui: ["Oxanium", "sans-serif"],
      },
      colors: {
        bg: {
          DEFAULT: "#030806",
          1: "#060e09",
          2: "#0a1410",
          3: "#0f1f18",
        },
        green: {
          DEFAULT: "#00ff88",
          dim: "#00cc66",
          muted: "#00ff8822",
        },
        cyan: {
          DEFAULT: "#00e5ff",
          dim: "#00b8cc",
          muted: "#00e5ff22",
        },
        amber: {
          DEFAULT: "#ffb300",
          dim: "#cc8c00",
          muted: "#ffb30022",
        },
        danger: "#ff3355",
        border: {
          DEFAULT: "#1a2e24",
          bright: "#2a4a38",
        },
        text: {
          DEFAULT: "#c8e8d8",
          dim: "#6a9070",
        },
      },
      animation: {
        "blink": "blink 1s step-end infinite",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
        "glitch1": "glitch1 4s infinite",
        "glitch2": "glitch2 4s infinite",
        "scanline": "scanline 8s linear infinite",
        "fadeup": "fadeup 0.6s ease forwards",
        "fadeup-slow": "fadeup 0.6s ease 0.3s forwards",
        "fadeup-slower": "fadeup 0.6s ease 0.6s forwards",
        "fadeup-slowest": "fadeup 0.6s ease 0.9s forwards",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 8px #00ff88" },
          "50%": { opacity: "0.3", boxShadow: "none" },
        },
        glitch1: {
          "0%, 90%, 100%": { transform: "translate(0)", opacity: "0" },
          "91%, 93%": { transform: "translate(-4px, 1px)", opacity: "0.8" },
          "92%": { transform: "translate(4px, -1px)", opacity: "0.8" },
        },
        glitch2: {
          "0%, 88%, 100%": { transform: "translate(0)", opacity: "0" },
          "89%, 91%": { transform: "translate(4px, -1px)", opacity: "0.8" },
          "90%": { transform: "translate(-4px, 1px)", opacity: "0.8" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        fadeup: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid": "40px 40px",
      },
    },
  },
  plugins: [],
};

export default config;
