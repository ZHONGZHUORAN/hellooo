/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blood-dark': '#8b0000',
        'blood-red': '#ff2222',
        'blood-light': '#ff6b6b',
        'backrooms': '#0a0a0a',
        'glitch-cyan': '#00ffff',
        'glitch-magenta': '#ff00ff',
      },
      fontFamily: {
        'mono': ['Courier New', 'monospace'],
        'horror': ['Creepster', 'cursive'],
      },
      animation: {
        'blood-flow': 'bloodFlow 3s linear infinite',
        'glitch': 'glitch 0.3s infinite',
        'water-fog': 'waterFog 120s ease-out forwards',
      },
      keyframes: {
        bloodFlow: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(100px)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        waterFog: {
          '0%': { opacity: '0.8', filter: 'blur(2px)' },
          '100%': { opacity: '0', filter: 'blur(0px)' },
        },
      },
    },
  },
  plugins: [],
}
