// tailwind.config.js

export default {
  darkMode: "media", // or 'selector' in Tailwind v4
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0C7A8D",
        background: {
          light: "#fcfcfc",
          dark: "#0b0f14",
        },
        surface: {
          light: "#f4f7f9",
          dark: "#111827",
        },
        text: {
          light: "#1f2937",
          dark: "#ffffff",
        },
      },
    },
  },
  plugins: [],
};