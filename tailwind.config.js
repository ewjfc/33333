/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        planet: {
          ink: "#061626",
          panel: "#0b2134",
          line: "#23435a",
          mint: "#75f0ad",
          coral: "#ff7f68",
          sky: "#63b6ff",
          sun: "#ffd166"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(117, 240, 173, 0.18)"
      }
    },
  },
  plugins: [],
};
