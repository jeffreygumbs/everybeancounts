import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: '#2B1714',
          dark: '#1D0F0D',
          light: '#4B2A26',
        },
        rose: {
          DEFAULT: '#A96770',
          dark: '#824B54',
          light: '#D9B4B8',
        },
        cream: '#FAF6F1',
        sand: '#F0E5DC',
        blush: '#E9D5D3',
        gold: '#C8965A',
        ink: '#211A18',
        muted: '#746561',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 24px 80px -32px rgba(43, 23, 20, 0.28)',
        card: '0 18px 55px -28px rgba(43, 23, 20, 0.22)',
        glow: '0 24px 70px -24px rgba(169, 103, 112, 0.5)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config
