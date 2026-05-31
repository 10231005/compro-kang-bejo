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
          DEFAULT: '#2d6a4f',
          light: '#40916c',
          dark: '#1b4332',
        },
        secondary: {
          DEFAULT: '#52b788',
          light: '#74c69d',
          dark: '#40916c',
        },
        accent: {
          DEFAULT: '#d4a373',
          light: '#e9c46a',
          dark: '#bc8a5f',
        },
        earth: {
          50: '#fefae0',
          100: '#fdf4c5',
          200: '#fce99a',
          300: '#f9da68',
          400: '#f3c03c',
          500: '#d4a373',
          600: '#bc8a5f',
          700: '#92674a',
          800: '#6b4c38',
          900: '#4a3528',
        },
        cream: '#f9f9f7',
        charcoal: '#1b263b',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'counter': 'counter 2s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
