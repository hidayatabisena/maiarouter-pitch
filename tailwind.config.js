/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "maia-base": "#0B1215",
        "maia-panel": "#0F1A24",
        "maia-accent": "#8AC44B"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.35)"
      },
      borderRadius: {
        xl: "0.75rem"
      }
    },
    fontFamily: {
      sans: [
        "-apple-system",
        "system-ui",
        "SF Pro Text",
        "SF Pro Display",
        "Segoe UI",
        "Roboto",
        "Inter",
        "Helvetica Neue",
        "Arial",
        "Noto Sans",
        "Apple Color Emoji",
        "Segoe UI Emoji",
        "sans-serif"
      ]
    }
  },
  plugins: []
};
