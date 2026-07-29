/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#14213D",
          light: "#1F2D50",
          soft: "#334066",
        },
        gold: {
          DEFAULT: "#C89B3C",
          light: "#E4C27A",
          dark: "#9C7826",
        },
        paper: "#F5F6F4",
        mist: "#EDEFEA",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        card: "0 20px 60px -20px rgba(20, 33, 61, 0.25)",
      },
    },
  },
  plugins: [],
};
