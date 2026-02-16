/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // F1 Racing Colors from your PRD
        'racing-red': '#DC2626',
        'deep-black': '#000000',
        'pure-white': '#FFFFFF',
        'body-text': '#4B5563',
        'error-red': '#EF4444',
        'success-green': '#16A34A',
      },
      fontFamily: {
        // System fonts with F1-style weight and italic
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
}
