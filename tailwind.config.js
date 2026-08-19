/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: {
            DEFAULT: '#0d9488', // Primary teal
            50: '#f0fdfa',
            100: '#ccfbf1',
            200: '#99f6e4',
            500: '#14b8a6',
            600: '#0d9488',
            700: '#0f766e',
            800: '#115e59',
            900: '#134e4a',
          },
          navy: {
            DEFAULT: '#0f172a', // Deep navy text
            700: '#334155',
            800: '#1e293b',
            900: '#0f172a',
            950: '#020617',
          },
          offline: {
            DEFAULT: '#16a34a', // Green for offline-ready/success
            light: '#f0fdf4',
            border: '#bbf7d0',
            text: '#15803d',
          },
          warning: {
            DEFAULT: '#d97706', // Amber for warnings
            light: '#fffbeb',
            border: '#fde68a',
            text: '#b45309',
          },
          emergency: {
            DEFAULT: '#dc2626', // Red ONLY for emergency states
            light: '#fef2f2',
            border: '#fecaca',
            hover: '#b91c1c',
            text: '#991b1b',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
