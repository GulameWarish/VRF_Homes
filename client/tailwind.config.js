/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '400px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        editorial: {
          navy: '#101B32',
          blue: '#0865E8',
          'blue-dark': '#0652BF',
          surface: '#F7F8FA',
          border: '#E5E7EB',
          muted: '#5B6475',
        },
        hvac: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#3b82f6',
          500: '#0865E8',
          600: '#0865E8',
          700: '#0652BF',
          800: '#1e40af',
          900: '#101B32',
        },
        navy: {
          800: '#1a2947',
          900: '#101B32',
          950: '#0B1426',
        }
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -4px rgba(16, 27, 50, 0.06)',
        'premium-hover': '0 10px 30px -6px rgba(8, 101, 232, 0.12)',
      }
    },
  },
  plugins: [],
}
