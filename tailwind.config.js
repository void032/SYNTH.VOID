/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          950: '#050508',
          900: '#0a0a12',
          800: '#12121e',
          700: '#1a1a2e',
          600: '#252545',
        },
        neon: {
          pink: '#ff006e',
          cyan: '#00f5d4',
          purple: '#8338ec',
          orange: '#fb5607',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'monospace'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 0, 110, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 0, 110, 0.6)' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
};