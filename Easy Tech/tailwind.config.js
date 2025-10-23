module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6C63FF", // purple-500
          50: "#F3F2FF", // purple-50
          100: "#E8E6FF", // purple-100
          200: "#D1CCFF", // purple-200
          300: "#B9B3FF", // purple-300
          400: "#A199FF", // purple-400
          500: "#6C63FF", // purple-500
          600: "#5B52E6", // purple-600
          700: "#4A42CC", // purple-700
          800: "#3A33B3", // purple-800
          900: "#2A2499", // purple-900
        },
        secondary: {
          DEFAULT: "#3A86FF", // blue-500
          50: "#F0F7FF", // blue-50
          100: "#E0EFFF", // blue-100
          200: "#C2DFFF", // blue-200
          300: "#A3CFFF", // blue-300
          400: "#85BFFF", // blue-400
          500: "#3A86FF", // blue-500
          600: "#2E6BE6", // blue-600
          700: "#2350CC", // blue-700
          800: "#1735B3", // blue-800
          900: "#0C1A99", // blue-900
        },
        accent: {
          DEFAULT: "#00D4AA", // teal-400
          50: "#F0FDFA", // teal-50
          100: "#CCFBF1", // teal-100
          200: "#99F6E4", // teal-200
          300: "#5EEAD4", // teal-300
          400: "#00D4AA", // teal-400
          500: "#14B8A6", // teal-500
          600: "#0D9488", // teal-600
          700: "#0F766E", // teal-700
          800: "#115E59", // teal-800
          900: "#134E4A", // teal-900
        },
        background: "#FAFBFC", // gray-50
        surface: "#FFFFFF", // white
        text: {
          primary: "#1A1D29", // gray-900
          secondary: "#6B7280", // gray-500
        },
        success: {
          DEFAULT: "#10B981", // emerald-500
          50: "#ECFDF5", // emerald-50
          100: "#D1FAE5", // emerald-100
          500: "#10B981", // emerald-500
          600: "#059669", // emerald-600
        },
        warning: {
          DEFAULT: "#F59E0B", // amber-500
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          500: "#F59E0B", // amber-500
          600: "#D97706", // amber-600
        },
        error: {
          DEFAULT: "#EF4444", // red-500
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          500: "#EF4444", // red-500
          600: "#DC2626", // red-600
        },
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
        sans: ['Tajawal', 'sans-serif'],
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'heading-1': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-2': ['2rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'heading-3': ['1.5rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
      },
      boxShadow: {
        'cta': '0 4px 14px 0 rgba(108, 99, 255, 0.15)',
        'card': '0 2px 8px 0 rgba(0, 0, 0, 0.08)',
        'hover': '0 8px 25px 0 rgba(108, 99, 255, 0.25)',
        'focus': '0 0 0 3px rgba(108, 99, 255, 0.1)',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      transitionDuration: {
        '250': '250ms',
      },
      animation: {
        'pulse-urgency': 'pulse-urgency 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        'pulse-urgency': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-gradient': {
          background: 'linear-gradient(135deg, #6C63FF, #3A86FF)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        '.rtl': {
          direction: 'rtl',
          'text-align': 'right',
        },
        '.transition-250': {
          'transition-duration': '250ms',
          'transition-timing-function': 'ease-in-out',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}