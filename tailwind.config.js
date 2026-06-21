/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#050505',
          900: '#0a0a0a',
          800: '#121212',
          700: '#1a1a1a',
          600: '#242424',
        },
        accent: {
          gold: '#D4AF37',
          goldLight: '#F4E4BC',
          blue: '#4A90E2',
          blueLight: '#7BB3F0',
          white: '#FFFFFF',
        },
        mood: {
          calm: {
            DEFAULT: '#1E3A5F',
            light: '#2E5A8F',
            dark: '#0E2A4F',
          },
          warm: {
            DEFAULT: '#8B5A2B',
            light: '#CD9F5A',
            dark: '#5A3A1B',
          },
          cosmic: {
            DEFAULT: '#2C1654',
            light: '#4A2A84',
            dark: '#1A0A34',
          },
          emerald: {
            DEFAULT: '#1A4D2E',
            light: '#2A6D4E',
            dark: '#0A2D1E',
          },
          mono: {
            DEFAULT: '#1F1F1F',
            light: '#3F3F3F',
            dark: '#0F0F0F',
          },
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        quote: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      fontSize: {
        'hero': ['clamp(3rem, 8vw, 7rem)', '1.1'],
        'quote': ['clamp(1.5rem, 3vw, 2.5rem)', '1.6'],
        'author': ['clamp(1rem, 1.5vw, 1.25rem)', '1.4'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '128': '32rem',
        '144': '36rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'gradient': 'gradient 15s ease infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'aurora': 'aurora 20s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.6)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        aurora: {
          '0%': { backgroundPosition: '50% 50%, 50% 50%' },
          '100%': { backgroundPosition: '350% 50%, 350% 50%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-lg': '0 12px 48px 0 rgba(0, 0, 0, 0.5)',
        'glow-gold': '0 0 30px rgba(212, 175, 55, 0.4)',
        'glow-blue': '0 0 30px rgba(74, 144, 226, 0.4)',
        'glow-white': '0 0 30px rgba(255, 255, 255, 0.2)',
        'inner-glow': 'inset 0 0 20px rgba(255, 255, 255, 0.05)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce-soft': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
  plugins: [],
};
