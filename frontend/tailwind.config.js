/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1890ff',
        secondary: '#52c41a',
        warning: '#faad14',
        error: '#ff4d4f',
        'bg-dark': '#141414',
        'bg-card': 'rgba(255,255,255,0.1)',
      },
      boxShadow: {
        'card': '0 4px 12px rgba(0,0,0,0.3)',
        'glow': '0 0 20px rgba(24,144,255,0.3)',
      },
      backdropBlur: {
        'card': '12px',
      },
    },
  },
  plugins: [],
}
