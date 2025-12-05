/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00E676', // Vibrant Green (Gen Y)
          light: '#69F0AE',
          dark: '#00C853',
        },
        secondary: {
          DEFAULT: '#FFD600', // Bright Yellow/Gold
          light: '#FFFF00',
          dark: '#FFAB00',
        },
        accent: {
          DEFAULT: '#FF3D00', // Deep Orange for CTA
          hover: '#DD2C00',
        },
        neutral: {
          100: '#FAFAFA', // Very light gray/white
          200: '#EEEEEE',
          800: '#212121', // Dark Gray (Not Black)
          900: '#000000',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Sarabun', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

