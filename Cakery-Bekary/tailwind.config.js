/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Pacifico', 'cursive'],
        body: ['Nunito', 'ui-rounded', 'sans-serif'],
      },
      colors: {
        cream: { DEFAULT: '#FFF8F0', dark: '#FFE8CC' },
        pink: {
          50: '#FFF0F7', 100: '#FFD6EB', 200: '#FFB3D5',
          300: '#FF85BB', 400: '#FF5BA3', DEFAULT: '#FF2D87',
          600: '#E0006E',
        },
        choco: { light: '#8B5E3C', DEFAULT: '#5C3317', dark: '#3B1F0B' },
        caramel: { light: '#FFD580', DEFAULT: '#FFAB2E', dark: '#E08A00' },
        mint: { light: '#A8F0E8', DEFAULT: '#3ECFBF', dark: '#1A9E90' },
        berry: { light: '#D4A8F0', DEFAULT: '#9B59D0', dark: '#6B2FA0' },
        lemon: { DEFAULT: '#FFE03A', dark: '#E6C200' },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      boxShadow: {
        cake: '0 8px 32px -4px rgba(255,45,135,0.25)',
        warm: '0 8px 32px -4px rgba(92,51,23,0.15)',
        soft: '0 4px 24px -4px rgba(0,0,0,0.08)',
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'float-delay': 'float 3s ease-in-out 1s infinite',
        'spin-slow': 'spin 8s linear infinite',
        wiggle: 'wiggle 1s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
};
