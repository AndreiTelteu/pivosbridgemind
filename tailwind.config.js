/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        void: {
          950: '#05030a',
          900: '#0a0614',
          800: '#120b22',
          700: '#1a1230',
          600: '#241a40',
        },
        nebula: {
          50: '#f5f0ff',
          100: '#ebe0ff',
          200: '#d4bfff',
          300: '#b894ff',
          400: '#9b6bff',
          500: '#7c3aed',
          600: '#6d28d9',
          700: '#5b21b6',
        },
        plasma: {
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
        ember: {
          400: '#fb7185',
          500: '#f43f5e',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(124, 58, 237, 0.55)',
        'glow-cyan': '0 0 40px -8px rgba(34, 211, 238, 0.45)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'cosmic-grid':
          'linear-gradient(rgba(155, 107, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(155, 107, 255, 0.06) 1px, transparent 1px)',
        'aurora':
          'radial-gradient(ellipse 80% 50% at 20% -10%, rgba(124, 58, 237, 0.35), transparent 55%), radial-gradient(ellipse 60% 40% at 90% 10%, rgba(6, 182, 212, 0.22), transparent 50%), radial-gradient(ellipse 50% 30% at 50% 100%, rgba(244, 63, 94, 0.12), transparent 55%)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-glow': 'pulseGlow 3.5s ease-in-out infinite',
        float: 'float 8s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};
