/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          primary:   '#000000',
          secondary: '#0A0A0A',
        },
        brand: {
          gold:       '#D4AF37',
          'gold-lt':  '#F5D060',
          'gold-dk':  '#A0872A',
          'gold-dim': '#6B5A1E',
          white:      '#F5F0E8',
        },
      },
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        glow:    '0 0 25px rgba(212,175,55,0.30)',
        'glow-lg':'0 0 48px rgba(212,175,55,0.40)',
        'glow-sm':'0 0 12px rgba(212,175,55,0.25)',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%':      { transform: 'translateX(-4px)' },
          '75%':      { transform: 'translateX(4px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
      },
      animation: {
        shake:   'shake 0.3s ease-in-out',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
