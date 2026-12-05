import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Twilight indigo — the clinic's primary colour. The clinic opens
        // in the afternoon and works into the evening, and "Dream Smile"
        // is an evening, aspirational name: deep indigo with a warm
        // butter-yellow star accent. Deliberately NOT the previous
        // clinics' teal, plum, navy, forest green, pine or terracotta.
        // (The token keeps the name `navy` so the shared components need
        // no changes; the values are indigo.)
        navy: {
          50: "#f1effa",
          100: "#e4def5",
          200: "#cbc2ec",
          300: "#ab9ddb",
          400: "#8b7cc6",
          500: "#6f61ad",
          600: "#584b94",
          700: "#473c79",
          800: "#383061",
          900: "#2b2557",
          950: "#1c1938",
        },
        // Deep rose — the accent (buttons, highlights). Reads clearly
        // with white text, unlike butter yellow.
        accent: {
          DEFAULT: "#a4244a",
          dark: "#7e1b39",
          light: "#fbe4e8",
        },
        ice: "#faf9f6",
        mist: "#ece9f6",
        gold: "#f2c14e",
        ink: "#211d33",
        muted: "#55506e",
      },
      fontFamily: {
        display: ['"DM Serif Display"', '"Inter"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
