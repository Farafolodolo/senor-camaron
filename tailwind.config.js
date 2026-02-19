/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FFC107',
          blue: '#003366',
          cyan: '#00BFFF',
          red: '#FF4500',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        senorcamaron: {
          "primary": "#FFC107",
          "secondary": "#00BFFF",
          "accent": "#FF4500",
          "neutral": "#003366",
          "base-100": "#ffffff",
          "info": "#00BFFF",
          "success": "#10b981",
          "warning": "#FFC107",
          "error": "#FF4500",
        },
      },
    ],
  },
}
