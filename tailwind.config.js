/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#020617',
          950: '#0a192f',
        },
        emerald: {
          400: '#64ffda',
        }
      },
    },
  },
  plugins: [],
}