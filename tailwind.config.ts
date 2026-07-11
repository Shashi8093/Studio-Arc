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
        plaster: {
          50: "#FAF8F5",
          100: "#F5F1EB",
          200: "#EDE7DE",
          300: "#DFD5C7",
          400: "#CCBCA8",
          500: "#B5A28A",
          600: "#9A8670",
          700: "#7D6C5A",
          800: "#665849",
          900: "#554B40",
        },
        terracotta: {
          50: "#FDF5F0",
          100: "#FAE8DB",
          200: "#F4CEB8",
          300: "#E9AD8A",
          400: "#DC875E",
          500: "#D06B3E",
          600: "#C25430",
          700: "#A1422A",
          800: "#843727",
          900: "#6D3025",
        },
        sage: {
          50: "#F4F7F4",
          100: "#E4EBE4",
          200: "#CAD9CA",
          300: "#A4BEA4",
          400: "#7A9F7A",
          500: "#5B855B",
          600: "#476A47",
          700: "#3A553A",
          800: "#304530",
          900: "#293929",
        },
        charcoal: {
          50: "#F6F6F6",
          100: "#E7E7E7",
          200: "#D1D1D1",
          300: "#B0B0B0",
          400: "#888888",
          500: "#6D6D6D",
          600: "#5D5D5D",
          700: "#4F4F4F",
          800: "#454545",
          900: "#2D2D2D",
          950: "#1A1A1A",
        },
        cream: {
          50: "#FDFCFA",
          100: "#FBF9F4",
          200: "#F7F3EA",
          300: "#F1EBDE",
          400: "#E8DFCE",
          500: "#DCCFB8",
          600: "#C9B89C",
          700: "#B09E82",
          800: "#96846B",
          900: "#7D6D58",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.75rem, 4vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6" }],
        "caption": ["0.75rem", { lineHeight: "1.5", letterSpacing: "0.05em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "36": "9rem",
        "44": "11rem",
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scale-in": "scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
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
