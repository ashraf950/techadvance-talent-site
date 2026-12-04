/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F8FC',
        navy: { 950: '#06112B', 900: '#0B1B3F', 800: '#132A5E', 700: '#1D3B7A', 600: '#2B4E96', 100: '#E4EAF6', 50: '#F0F4FB' },
        teal: { DEFAULT: '#0FB5A6', 600: '#0A9488', 700: '#087A71', 100: '#C9F0EB', 50: '#E8F8F6' },
        gold: { DEFAULT: '#F2B33D', 600: '#D9952A', 100: '#FCE8C3', 50: '#FEF7E8' },
        slate: { mute: '#5B6B88', line: '#E3E8F2' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,27,63,.05), 0 12px 32px -12px rgba(11,27,63,.12)',
        float: '0 2px 6px rgba(11,27,63,.06), 0 30px 60px -20px rgba(11,27,63,.25)',
        teal: '0 12px 36px -10px rgba(15,181,166,.55)',
        navy: '0 12px 36px -10px rgba(11,27,63,.55)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'marquee-rev': { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        ring: { '0%': { transform: 'scale(.8)', opacity: '.7' }, '100%': { transform: 'scale(2.6)', opacity: '0' } },
        spin: { to: { transform: 'rotate(360deg)' } },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
        drift: { '0%,100%': { transform: 'translate(0,0)' }, '50%': { transform: 'translate(30px,-20px)' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'marquee-rev': 'marquee-rev 40s linear infinite',
        float: 'float 6s ease-in-out infinite',
        ring: 'ring 2.4s cubic-bezier(0,0,.2,1) infinite',
        'spin-slow': 'spin 40s linear infinite',
        'spin-rev': 'spin 60s linear infinite reverse',
        shimmer: 'shimmer 2.5s linear infinite',
        drift: 'drift 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
