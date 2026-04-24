/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "hot-pink": "#FFC4D6", // Client Primary (Blush Pink)
        "doll-text": "#2B1A12", // Client Secondary (Espresso)
        "soft-pink": "#FCE7EC", // Lighter shade for subtle borders
        "cute-bg": "#FFF5F7", // Very pale tint for page backgrounds
        bubblegum: "#FFB0C7", // Slightly darker for hover states
      },
      fontFamily: {
        heading: ["Fredoka", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
