import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#09090B",
          50: "#F8FAFC",
          900: "#09090B",
        },
        surface: {
          DEFAULT: "#131018",
          light: "#1C1626",
        },
        violet: {
          DEFAULT: "#7C3AED",
          dark: "#4C1D95",
          light: "#A855F7",
          soft: "#7C3AEDcc",
        },
        danger: {
          DEFAULT: "#F43F5E",
          soft: "#F43F5Ecc",
        },
        bone: "#F8FAFC",
        mist: "#A1A1AA",
        line: "#241E30",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grade-gradient": "linear-gradient(135deg, #A855F7 0%, #131018 45%, #4C1D95 100%)",
        "grade-radial": "radial-gradient(circle at 20% 20%, rgba(124,58,237,0.22), transparent 45%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.16), transparent 45%)",
        "violet-sweep": "linear-gradient(90deg, #4C1D95 0%, #7C3AED 50%, #A855F7 100%)",
      },
      boxShadow: {
        glow: "0 0 24px rgba(124,58,237,0.35)",
        "glow-lg": "0 0 60px rgba(124,58,237,0.28)",
        "glow-soft": "0 0 40px rgba(168,85,247,0.18)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scrub": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        "pulse-rec": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        scrub: "scrub 6s linear infinite",
        "pulse-rec": "pulse-rec 1.6s ease-in-out infinite",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
