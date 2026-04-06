export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Bluestock Brand Colors
        primary: {
          50: '#D9E2FF',
          100: '#C2D9FF',
          200: '#BFCFE7',
          300: '#7752FE',
          400: '#525CEB',
          500: '#414BEA',
          600: '#190482',
          700: '#222222',
        },
        secondary: {
          50: '#F8EDFF',
          100: '#DDF2FD',
          200: '#F6F5F5',
          300: '#3D3B40',
          400: '#F05537',
          500: '#FFFFFF',
        },
        accent: {
          success: '#10B981',
          warning: '#F59E0B',
          error: '#F05537',
          info: '#414BEA',
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'opensans': ['Open Sans', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'gradient': 'gradient 6s ease infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}