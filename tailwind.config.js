module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'light-bg': '#f8f9fb',
        'light-card': '#ffffff',
        'light-text': '#1a1a1a',
        'light-muted': '#666666',
        'dark-bg': '#0f0f0f',
        'dark-card': '#1a1a1a',
        'dark-text': '#f0f0f0',
        'dark-muted': '#999999',
        'accent-green': '#00c853',
        'accent-green-dark': '#00e054',
      },
      boxShadow: {
        'light': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'light-lg': '0 4px 16px rgba(0, 0, 0, 0.12)',
        'glow': '0 0 20px rgba(0, 200, 83, 0.3)',
        'glow-dark': '0 0 20px rgba(0, 224, 84, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
