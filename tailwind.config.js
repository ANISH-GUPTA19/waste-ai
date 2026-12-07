/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#166534',
          dark: '#14532D',
          fresh: '#22C55E',
          mint: '#F0FDF4',
          ink: '#172B22',
          muted: '#64748B',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(20, 83, 45, 0.06), 0 1px 2px -1px rgba(20, 83, 45, 0.04)',
        elevated: '0 10px 25px -5px rgba(20, 83, 45, 0.08), 0 4px 10px -6px rgba(20, 83, 45, 0.04)',
      },
    },
  },
  plugins: [],
};
