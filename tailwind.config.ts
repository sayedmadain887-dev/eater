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
        graphite: {
          50: "#f6f6f7",
          100: "#e3e3e6",
          200: "#c7c8cc",
          300: "#a4a5ab",
          400: "#80818a",
          500: "#65666e",
          600: "#505158",
          700: "#414249",
          800: "#38393e",
          900: "#313236",
          950: "#1a1a1d",
        },
        metallic: {
          50: "#f8f8f9",
          100: "#efeff0",
          200: "#e0e0e2",
          300: "#c8c9cc",
          400: "#abacb0",
          500: "#96979c",
          600: "#82838a",
          700: "#6e6f75",
          800: "#5e5f64",
          900: "#525256",
          950: "#2c2c2e",
        },
        copper: {
          50: "#fdf8f6",
          100: "#faede8",
          200: "#f4d8ce",
          300: "#eabbab",
          400: "#de9580",
          500: "#d07358",
          600: "#c25a41",
          700: "#a24834",
          800: "#873e2f",
          900: "#70372b",
          950: "#3c1a13",
        },
      },
      fontFamily: {
        sans: ["var(--font-cairo)", "system-ui", "sans-serif"],
        display: ["var(--font-tajawal)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "slide-down": "slideDown 0.4s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
