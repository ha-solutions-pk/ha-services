/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EBF3FE",
          100: "#C5D9F9",
          200: "#9DBEF3",
          300: "#6BA0ED",
          400: "#3A81E7",
          500: "#0C59CF",
          600: "#0A4AB3",
          700: "#083A8F",
          800: "#062B6B",
          900: "#041C47",
          950: "#020E24",
        },
        accent: {
          50: "#E6F9FB",
          100: "#B3EDF2",
          200: "#80E1E9",
          300: "#4DD5E0",
          400: "#1CC3D5",
          500: "#18ADBF",
          600: "#1497A9",
          700: "#107E90",
          800: "#0C6577",
          900: "#084C5E",
        },
        surface: {
          50: "#FFFFFF",
          100: "#F8F9FA",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#717579",
          600: "#52525B",
          700: "#3F3F46",
          800: "#33363A",
          900: "#1F2937",
          950: "#111827",
        },
      },
      fontFamily: {
        sans: [
          "Outfit",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        "display-lg": ["3.5rem", { lineHeight: "1.1", fontWeight: "700" }],
        "display-md": ["2.5rem", { lineHeight: "1.15", fontWeight: "700" }],
        "display-sm": ["1.75rem", { lineHeight: "1.2", fontWeight: "600" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5", fontWeight: "400" }],
      },
      spacing: {
        section: "6rem",
        "section-lg": "8rem",
      },
      maxWidth: {
        site: "1280px",
        prose: "720px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(1.5rem)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
