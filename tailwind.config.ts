import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#090b10",
        surface: "#0f1117",
        "surface-2": "#141720",
        "accent-cyan": "#00d4ff",
        "accent-blue": "#3b82f6",
        "accent-violet": "#8b5cf6",
        "accent-white": "#f0f4ff",
        "text-primary": "#e8eaf2",
        "text-muted": "#6b7280",
        "text-subtle": "#9ca3af",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "glow-cyan": "radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)",
        "glow-blue": "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)",
        "glow-violet": "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
        "grid-pattern": "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "hero-gradient": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,212,255,0.08) 0%, transparent 60%)",
        "noise-gradient": "linear-gradient(135deg, rgba(0,212,255,0.05) 0%, rgba(139,92,246,0.05) 50%, rgba(59,130,246,0.05) 100%)",
      },
      backgroundSize: {
        "grid": "60px 60px",
      },
      boxShadow: {
        "glow-cyan": "0 0 30px rgba(0,212,255,0.2), 0 0 60px rgba(0,212,255,0.1)",
        "glow-blue": "0 0 30px rgba(59,130,246,0.2), 0 0 60px rgba(59,130,246,0.1)",
        "glow-violet": "0 0 30px rgba(139,92,246,0.2), 0 0 60px rgba(139,92,246,0.1)",
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
        "card": "0 4px 24px rgba(0,0,0,0.3), 0 1px 4px rgba(0,0,0,0.2)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "scan": "scan 2s linear infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "orbit": "orbit 8s linear infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(400%)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(120px) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(120px) rotate(-360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
