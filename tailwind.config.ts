import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core palette
        primary: {
          DEFAULT: '#0A0F1C',
          50: '#F0F2F8',
          100: '#D4D9E8',
          200: '#A9B3D1',
          300: '#7D8DBA',
          400: '#5267A3',
          500: '#1B2B4B',
          600: '#152240',
          700: '#101A35',
          800: '#0A112A',
          900: '#0A0F1C',
          950: '#060912',
        },
        accent: {
          DEFAULT: '#D4A853',
          50: '#FDF8EC',
          100: '#FAF0D3',
          200: '#F2DDA7',
          300: '#E9CA7B',
          400: '#D4A853',
          500: '#C4943D',
          600: '#A67A2D',
          700: '#7D5C22',
          800: '#533D16',
          900: '#2A1F0B',
        },
        cta: {
          DEFAULT: '#FF5C35',
          50: '#FFF0EC',
          100: '#FFD9CF',
          200: '#FFB39F',
          300: '#FF8D6F',
          400: '#FF5C35',
          500: '#E54424',
          600: '#CC3418',
          700: '#992710',
          800: '#661A0A',
        },
        surface: {
          DEFAULT: '#0E1424',
          50: '#1A2238',
          100: '#141B2E',
          200: '#0E1424',
          300: '#080D1A',
        },
        light: '#F8F9FB',
        text: '#E8ECF4',
      },
      fontFamily: {
        heading: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
        'glow-accent': 'radial-gradient(ellipse at center, rgba(212,168,83,0.15) 0%, transparent 70%)',
        'glow-cta': 'radial-gradient(ellipse at center, rgba(255,92,53,0.12) 0%, transparent 70%)',
        'hero-vignette': 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(10,15,28,0.85) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)',
        'glass-hover': '0 16px 48px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
        'glow-accent': '0 0 40px rgba(212,168,83,0.2), 0 0 80px rgba(212,168,83,0.08)',
        'glow-cta': '0 0 40px rgba(255,92,53,0.25), 0 0 80px rgba(255,92,53,0.1)',
        'card': '0 4px 24px rgba(0,0,0,0.25)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.4)',
      },
      backdropBlur: {
        'glass': '20px',
        'glass-heavy': '40px',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212,168,83,0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(212,168,83,0.3)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
