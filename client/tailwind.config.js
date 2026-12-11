/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          50: '#F6F6F7',
          100: '#E2E3E5',
          200: '#C5C7CC',
          300: '#9B9EA7',
          400: '#6B6F7B',
          500: '#4A4D57',
          600: '#32353E',
          700: '#23252C',
          800: '#18191E',
          900: '#131315',
          950: '#0A0B0D',
        },
        ivory: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F4EFE6',
          300: '#EAE1D2',
          400: '#DECDB8',
          500: '#D2B797',
        },
        warmgray: {
          50: '#FAFAFA',
          100: '#F5F5F7',
          200: '#EAEAEA',
          300: '#D6D6D8',
          400: '#A3A3A6',
          500: '#737377',
        },
        walnut: {
          50: '#F7F3EE',
          100: '#EDE4DC',
          200: '#D5C2B2',
          300: '#B89B84',
          400: '#947257',
          500: '#73523B',
          600: '#5C3F2B',
          700: '#462E1D',
          800: '#2C1D13',
          900: '#1E140C',
        },
        gold: {
          50: '#FDFBF4',
          100: '#F9F5EB',
          200: '#EFE4C8',
          300: '#E2CE9C',
          400: '#D4B56C',
          500: '#C5A047',
          600: '#AD8733',
          700: '#8C6B25',
          800: '#6B4F1A',
          900: '#4F3910',
        },
        sand: {
          50: '#FAF8F5',
          100: '#F7F4EE',
          200: '#EFEAE1',
          300: '#E4DDD0',
          400: '#D1C6B3',
          500: '#BDB09A',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', '"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        'soft-card': '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
        'luxury': '0 20px 45px -12px rgba(16, 17, 21, 0.08)',
        'luxury-hover': '0 30px 60px -15px rgba(16, 17, 21, 0.14)',
        'floating': '0 25px 50px -12px rgba(0, 0, 0, 0.18)',
      },
      letterSpacing: {
        'widest-plus': '0.2em',
        'cinematic': '0.3em',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
