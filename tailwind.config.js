/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#18202f',
        line: '#d9e1ec',
        ocean: '#0f766e',
        berry: '#be185d'
      },
      boxShadow: {
        panel: '0 16px 45px rgba(24, 32, 47, 0.08)'
      }
    }
  },
  plugins: []
};
