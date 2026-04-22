
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        brand: {
          rose: '#D4A0A0',
          cream: '#FFF8F0',
          mauve: '#8B4B6B',
          charcoal: '#2D2D2D',
          light: '#FDFBF9',
          muted: '#9CA3AF'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(139, 75, 107, 0.08)',
        'device': '0 0 0 12px #1A1A1A, 0 0 0 14px #333333, 0 20px 40px rgba(0,0,0,0.2)',
      }
    },
  },
  plugins: [],
}
