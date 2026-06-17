/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        darkBg: '#0A0A0F',
        cardBg: 'rgba(17, 24, 39, 0.8)',
        accentCyan: '#00E5FF',
        accentPurple: '#A855F7',
        textPrimary: '#FFFFFF',
        textSecondary: '#94A3B8',
        indigoDefault: '#6366F1',
        purpleDefault: '#8B5CF6',
        cyanDefault: '#06B6D4',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradientX 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'shine': 'shine 1.5s ease-out infinite',
      },
      keyframes: {
        gradientX: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        shine: {
          '100%': { left: '125%' },
        }
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 229, 255, 0.15)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.15)',
        'glow-dual': '0 0 25px rgba(99, 102, 241, 0.2), 0 0 25px rgba(6, 182, 212, 0.2)',
      }
    },
  },
  plugins: [],
}
