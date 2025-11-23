/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern Saudi-inspired color palette
        primary: {
          50: '#f0f9f0',
          100: '#dcf2dc',
          200: '#bce4bc',
          300: '#8dd18d',
          400: '#5bb85b',
          500: '#1f7a1f', // Main Saudi green
          600: '#196d19',
          700: '#155515',
          800: '#144314',
          900: '#123812',
        },
        accent: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308', // Gold accent
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        sand: {
          50: '#fefbf3',
          100: '#fef7e7',
          200: '#fdecc4',
          300: '#fbdc97',
          400: '#f7c568',
          500: '#f4b544', // Desert sand
          600: '#e59d2a',
          700: '#be7b1f',
          800: '#986020',
          900: '#7c4f1d',
        },
        // Keep legacy colors for gradual migration
        'tinder-pink': '#1f7a1f',
        'tinder-orange': '#eab308',
        'tinder-red': '#155515',
        'tinder-blue': '#42CDD4',
        'tinder-purple': '#8B78FF',
        'tinder-gray': '#656E7B',
        'tinder-light-gray': '#F7F7F7',
      },
      fontFamily: {
        'arabic': ['Cairo', 'Tajawal', 'Arial', 'sans-serif'],
        'sans': ['Inter', 'Cairo', 'system-ui', 'sans-serif'],
        'proxima': ['Proxima Nova', 'sans-serif'],
      },
      animation: {
        'swipe-out-left': 'swipeOutLeft 0.3s ease-in forwards',
        'swipe-out-right': 'swipeOutRight 0.3s ease-in forwards',
        'bounce-in': 'bounceIn 0.4s ease-out',
      },
      keyframes: {
        swipeOutLeft: {
          '0%': { transform: 'translateX(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateX(-100vw) rotate(-30deg)', opacity: '0' }
        },
        swipeOutRight: {
          '0%': { transform: 'translateX(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateX(100vw) rotate(30deg)', opacity: '0' }
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}