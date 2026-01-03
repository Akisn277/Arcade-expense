/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        arcadeBg: "#0b1220",
        arcadeCard: "#111827",
        arcadeYellow: "#facc15",
        arcadeRed: "#ef4444",
        arcadeGreen: "#22c55e",
      },
      boxShadow: {
        neon: "0 0 12px #facc15",
      },
    },
  },
  plugins: [],
};
