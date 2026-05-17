/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        luxury: {
          black:    '#0B0B0B',
          anthracite: '#1C1C1E',
          graphite: '#2A2A2C',
          gold:     '#D4AF37',
          goldLight:'#E5C76B',
          goldDark: '#A8862A',
          platinum: '#E5E4E2',
          ivory:    '#F8F6F1',
          pearl:    '#FFFFFF',
          ash:      '#8E8E93',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.15em',
      },
      borderRadius: {
        'xl2': '1rem',
        'soft': '0.625rem',
      },
      boxShadow: {
        'gold': '0 0 24px rgba(212, 175, 55, 0.25)',
        'luxury': '0 10px 40px -10px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #E5C76B 50%, #A8862A 100%)',
        'dark-radial': 'radial-gradient(ellipse at top, #1C1C1E 0%, #0B0B0B 70%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}