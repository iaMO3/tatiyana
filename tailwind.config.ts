import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#151515",
        coral: "#ff4f57",
        mist: "#edf7f8",
        aqua: "#79cbd3",
        rose: "#f6b0bd",
        sand: "#f7f2ed"
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Arial", "sans-serif"]
      },
      boxShadow: {
        soft: "0 16px 50px rgba(21, 21, 21, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
