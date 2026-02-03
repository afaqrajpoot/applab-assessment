/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Effra", "Helvetica Neue", "Arial", "sans-serif"],
      aktiv: ["Aktiv Grotesk Corp", "Effra", "sans-serif"]
    },
    extend: {
      colors: {
        background: "#f6f6f6",
        card: "#ffffff",
        primary: "#0095da",
        primaryDark: "#013b82",
        muted: "#f2f2f5",
        border: "#d4d4d4",
        placeholder: "#777777",
        helper: "#aaaaaa",
        danger: "#cb1e63"
      }
    }
  },
  plugins: []
};
