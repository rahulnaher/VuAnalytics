/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00F5D4",
        secondary: "#0A0F1C",
        accent: "#1C1C1C",
        bg: "#0A0A0A",
        text: "#EAEAEA"
      },
      fontFamily: { sans: ["Inter", "sans-serif"] },
      boxShadow: { glow: "0 0 12px rgba(0,245,212,0.4)" }
    }
  },
  plugins: []
};
