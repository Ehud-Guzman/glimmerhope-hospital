import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Primary clinical blue, anchored on #0D47A1
        primary: {
          DEFAULT: "#0D47A1",
          50: "#eef5ff",
          100: "#dbe9ff",
          200: "#bfd8ff",
          300: "#93beff",
          400: "#5f9bff",
          500: "#3a7bfa",
          600: "#245fe8",
          700: "#1c4bd4",
          800: "#1c3fae",
          900: "#0D47A1",
          950: "#0a2f6b",
        },
        // Supporting teal used for small accents only
        secondary: {
          DEFAULT: "#00ACC1",
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
        },
        accent: "#D32F2F",
        highlight: "#2E7D32",
        warning: "#F9A825",
      },
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        display: ['"Plus Jakarta Sans"', "Inter", ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(13, 71, 161, 0.35)",
        card: "0 24px 60px -32px rgba(15, 23, 42, 0.35)",
        glow: "0 0 0 1px rgba(13, 71, 161, 0.06), 0 30px 70px -30px rgba(13, 71, 161, 0.45)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

