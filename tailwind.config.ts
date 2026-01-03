import type { Config } from "tailwindcss";

const config: Config = {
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
      fontFamily: {
        arcade: ["'Press Start 2P'", "cursive"],
      },
      boxShadow: {
        neon: "0 0 10px #facc15",
      },
    },
  },
  plugins: [],
};

export default config;
