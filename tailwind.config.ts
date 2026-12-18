import type { Config } from 'tailwindcss';

// Palette, taken from the Unitech logo
//   navy  - the logo's deep blue (#152985 = navy-800). Primary text-on-white brand color and
//           the base of dark sections (900/950).
//   leaf  - the logo's greens. leaf-600 (#00833a) passes AA on white for text; leaf-400 is the
//           bright logo green, for fills and accents only.
//   frost - cool cyan for anything cold chain (temperature, hold time). Decorative on white;
//           use frost-700 or darker for text on white.
//   ink   - neutrals for body text, borders and muted UI.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f1f4fd',
          100: '#e2e8fa',
          200: '#c6d1f4',
          300: '#9caeea',
          400: '#6c83db',
          500: '#4560cc',
          600: '#2f46b3',
          700: '#22379a',
          800: '#152985',
          900: '#101f63',
          950: '#0a1440',
        },
        leaf: {
          50: '#effaf1',
          100: '#d8f2dd',
          200: '#b2e4bd',
          300: '#7fcf93',
          400: '#7eba24',
          500: '#1f9d4b',
          600: '#00833a',
          700: '#066a32',
          800: '#0a542b',
          900: '#0a4525',
        },
        frost: {
          50: '#effbfe',
          100: '#d6f3fb',
          200: '#b1e7f7',
          300: '#7cd5f0',
          400: '#3fbbe3',
          500: '#1a9ecb',
          600: '#147fab',
          700: '#15668b',
          800: '#185572',
          900: '#194760',
        },
        ink: {
          950: '#070b19',
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
          600: '#475569',
          500: '#5b6b80',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#eef2f6',
          50: '#f7f9fc',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightish: '-0.012em',
        tighter: '-0.024em',
      },
      maxWidth: {
        site: '78rem',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(16, 31, 99, 0.14)',
        lift: '0 28px 60px -28px rgba(16, 31, 99, 0.35)',
        card: '0 1px 2px rgba(16, 31, 99, 0.06), 0 8px 24px -12px rgba(16, 31, 99, 0.12)',
        ring: '0 0 0 1px rgba(16, 31, 99, 0.08)',
      },
      backgroundImage: {
        'navy-night': 'linear-gradient(160deg, #0a1440 0%, #101f63 52%, #152985 100%)',
        'soft-sky': 'linear-gradient(180deg, #f1f4fd 0%, #ffffff 70%)',
        'leaf-line': 'linear-gradient(90deg, rgba(126,186,36,0) 0%, #7eba24 50%, rgba(126,186,36,0) 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out both',
        float: 'float 7s ease-in-out infinite',
        'dash-flow': 'dashFlow 2.8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        dashFlow: {
          to: { strokeDashoffset: '-48' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
