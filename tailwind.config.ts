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
        cream: "#F5EDE5",
        rose: {
          DEFAULT: "#D9B7AD",
          light: "#EAD7D0",
          dark: "#C89F93",
        },
        espresso: {
          DEFAULT: "#382C29",
          light: "#4E3E3A",
          dark: "#261D1B",
        },
        ivory: "#FFFFFF",
        taupe: {
          DEFAULT: "#A99A90",
          light: "#C5BAB2",
          dark: "#84746A",
        },
        beige: {
          DEFAULT: "#EAE0D7",
          light: "#F2ECE6",
          dark: "#DACDC1",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.2em",
        ultra: "0.28em",
      },
      lineHeight: {
        tightest: "1.08",
      },
      maxWidth: {
        luxury: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
