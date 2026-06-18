/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0D9488',
          dark: '#0F766E',
          light: '#14B8A6',
        },
        secondary: '#2563EB',
        navy: '#0C1929',
        background: '#F4FAFA',
        surface: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgb(12 25 41 / 0.06), 0 8px 24px rgb(12 25 41 / 0.06)',
        'card-hover': '0 4px 12px rgb(13 148 136 / 0.12), 0 16px 40px rgb(12 25 41 / 0.08)',
        glow: '0 0 0 1px rgb(13 148 136 / 0.15), 0 8px 32px rgb(13 148 136 / 0.2)',
        hero: '0 24px 64px rgb(12 25 41 / 0.18)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #0D9488 0%, #2563EB 100%)',
        'gradient-dark': 'linear-gradient(160deg, #0C1929 0%, #134E4A 100%)',
        'mesh-light':
          'radial-gradient(at 40% 20%, rgb(13 148 136 / 0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, rgb(37 99 235 / 0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, rgb(13 148 136 / 0.05) 0px, transparent 50%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-soft': 'pulseSoft 2.5s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgb(13 148 136 / 0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgb(13 148 136 / 0)' },
        },
      },
    },
  },
  plugins: [],
};
