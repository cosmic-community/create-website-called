/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: {
            DEFAULT: '#22a06b',
            dark: '#15784f',
            light: '#e6f6ee',
          },
          purple: {
            DEFAULT: '#7c3aed',
            dark: '#5b21b6',
            light: '#f1eafe',
          },
          yellow: {
            DEFAULT: '#facc15',
            dark: '#ca8a04',
            light: '#fef9db',
          },
          blue: {
            DEFAULT: '#2563eb',
            dark: '#1d4ed8',
            light: '#e6eeff',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}