/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        soma: {
          espresso:    '#1A0A05',
          wine:        '#5C1A2E',
          'wine-dark': '#3D1020',
          'wine-light':'#7B2442',
          gold:        '#C9A84C',
          'gold-light':'#E2C170',
          cream:       '#F5EDD8',
          'cream-dark':'#E8DFCA',
          brown:       '#8B5E3C',
          sage:        '#6B8F71',
        },
      },
      fontFamily: {
        playfair:   ['"Playfair Display"', 'serif'],
        cormorant:  ['"Cormorant Garamond"', 'serif'],
        raleway:    ['Raleway', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(to bottom, rgba(26,10,5,0.65) 0%, rgba(92,26,46,0.55) 60%, rgba(26,10,5,0.85) 100%)",
        'section-dark':  "linear-gradient(135deg, #1A0A05 0%, #3D1020 100%)",
        'section-cream': "linear-gradient(135deg, #F5EDD8 0%, #E8DFCA 100%)",
        'gold-gradient': "linear-gradient(90deg, #C9A84C 0%, #E2C170 50%, #C9A84C 100%)",
      },
      animation: {
        'fade-in-up':  'fadeInUp 0.9s ease-out both',
        'fade-in':     'fadeIn 1.2s ease-out both',
        'slide-left':  'slideLeft 0.8s ease-out both',
        'slide-right': 'slideRight 0.8s ease-out both',
        'float':       'float 6s ease-in-out infinite',
        'shimmer':     'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideLeft: {
          '0%':   { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      boxShadow: {
        'soma': '0 8px 32px rgba(92,26,46,0.25)',
        'soma-lg': '0 20px 60px rgba(92,26,46,0.35)',
        'gold': '0 4px 20px rgba(201,168,76,0.4)',
      },
    },
  },
  plugins: [],
};
