/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        healthcare: {
          primary: '#79D7E3',
          secondary: '#AEEBF5',
          background: '#EEF9FC',
          accent: '#55C7D8',
        },
      },
      boxShadow: {
        premium: '0 30px 90px rgba(7, 54, 68, 0.28)',
        glow: '0 18px 45px rgba(85, 199, 216, 0.36)',
      },
      keyframes: {
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
      animation: {
        floatSoft: 'floatSoft 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
