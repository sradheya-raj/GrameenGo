/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1e3a8a", // Dark Blue
        secondary: "#3b82f6", // Blue accent
        dark: "#000000", // Black
        success: "#10b981", // Emerald 500
        surface: "#ffffff", // White
      }
    },
  },
  plugins: [],
}
