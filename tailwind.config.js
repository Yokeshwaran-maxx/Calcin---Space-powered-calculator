/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: "rgba(255, 255, 255, 0.03)",
        "surface-hover": "rgba(255, 255, 255, 0.08)",
        "surface-active": "rgba(255, 255, 255, 0.12)",
        "primary-grad-start": "#ff8c00",
        "primary-grad-end": "#ff5100",
        "equals-grad-start": "#00d2ff",
        "equals-grad-end": "#3a7bd5",
        "ac-color": "#ff3b30",
        "sci-color": "rgba(255, 255, 255, 0.05)",
      },
      backgroundImage: {
        'operator-gradient': 'linear-gradient(135deg, #ff8c00 0%, #ff5100 100%)',
        'equals-gradient': 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)',
        'ac-gradient': 'linear-gradient(135deg, #ff4d4d 0%, #e60000 100%)',
      },
      animation: {
        'twinkle': 'twinkle 4s ease-in-out infinite',
        'float': 'float 20s linear infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-20px)' },
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
