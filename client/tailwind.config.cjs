/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        indigo: '#4F46E5',
        cyan: '#06B6D4',
        light: '#F9FAFB',
        dark: '#111827'
      },
      boxShadow: {
        card: '0 10px 20px rgba(17,24,39,0.08)'
      }
    }
  },
  plugins: []
};