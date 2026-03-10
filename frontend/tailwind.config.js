/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#111111',       // Hitam gelap untuk background/teks
        orange: '#e85d04',    // Oranye khas SILAPOR
        cream: '#f4f1ea',     // Putih tulang/krem
        bg: '#f4f1ea',        // Warna background utama
        mid: '#9ca3af',       // Abu-abu sedang
        faint: '#d1d5db',     // Abu-abu redup untuk border
        yellow: '#eab308'
      },
      fontFamily: {
        'bebas': ['"Bebas Neue"', 'sans-serif'],
        'barlow': ['"Barlow"', 'sans-serif'],
        'mono-custom': ['"Space Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}