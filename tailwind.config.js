/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"SF Pro Display"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"SF Pro Display"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        aerys: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c0d5ff',
          300: '#93b8ff',
          400: '#5f91ff',
          500: '#3a6bff',
          600: '#1e4aff',
          700: '#1236e8',
          800: '#0e28bb',
          900: '#0b1e8a',
        },
        night: {
          50:  '#eef0f6',
          100: '#d5d9e8',
          200: '#adb3d0',
          300: '#7e88b3',
          400: '#56608e',
          500: '#3a4270',
          600: '#2c3360',
          700: '#1e2448',
          800: '#141830',
          900: '#0a0c1a',
          950: '#06080f',
        }
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        widest: '0.2em',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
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
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      backgroundImage: {
        'radial-soft': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
