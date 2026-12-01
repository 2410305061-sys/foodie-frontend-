/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest:  '#173D32',
        green:   '#3B8C68',
        cream:   '#FAF7F0',
        charcoal:'#242424',
        orange:  '#E87945',
        gold:    '#D6AE69',
        // keep aliases for backwards compat
        primary:   '#173D32',
        secondary: '#242424',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Georgia', 'Times New Roman', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'card':  '0 2px 20px rgba(23,61,50,0.08)',
        'card-hover': '0 8px 40px rgba(23,61,50,0.14)',
        'float': '0 20px 60px rgba(23,61,50,0.15)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fade-up': 'fadeUp 0.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)'    },
        }
      },
    }
  },
  plugins: []
}
