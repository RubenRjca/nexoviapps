/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nexovia: {
          bg: '#060B19',
          surface: '#0B132B',
          card: '#0E1730',
          border: '#1E2A4A',
          purple: '#A855F7',
          purpleLight: '#C084FC',
          purpleDeep: '#7E22CE',
          gold: '#FACC15',
          goldWarm: '#F59E0B',
          text: '#F8FAFC',
          muted: '#94A3B8',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-purple': '0 0 36px -6px rgba(168, 85, 247, 0.45)',
        'glow-gold': '0 0 32px -6px rgba(250, 204, 21, 0.35)',
        'glow-card': '0 12px 44px -12px rgba(0, 0, 0, 0.65), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
        'glow-featured': '0 0 48px -10px rgba(168, 85, 247, 0.48), 0 0 24px -8px rgba(250, 204, 21, 0.25)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.95' },
        },
        shimmerLine: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6.5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4.5s ease-in-out infinite',
        'shimmer-line': 'shimmerLine 5s linear infinite',
      },
    },
  },
  plugins: [],
};
