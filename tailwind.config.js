/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Freestyle Fanzine Official Palette
        zpaper: '#F7F1E5',
        zink: '#171717',
        zred: '#F04438',
        zyellow: '#FFD83D',
        zblue: '#3155D9',
        zpink: '#FF78AD',
        zlime: '#B8D957',
        // Legacy aliases mapped cleanly to Freestyle palette
        cvblack: '#171717',
        cvpanel: '#F7F1E5',
        cvcard: '#FFFFFF',
        cvpurple: '#3155D9',
        cvblue: '#3155D9',
        cvyellow: '#FFD83D',
        cvpink: '#FF78AD',
        cvwhite: '#F7F1E5',
      },
      fontFamily: {
        display: ['var(--font-display)', '"Anton"', 'Impact', 'sans-serif'],
        comic: ['var(--font-comic)', '"Bangers"', 'cursive'],
        marker: ['var(--font-marker)', '"Permanent Marker"', 'cursive'],
        sans: ['var(--font-sans)', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', '"Space Mono"', 'monospace'],
      },
      boxShadow: {
        'ink': '6px 6px 0px #171717',
        'ink-sm': '4px 4px 0px #171717',
        'ink-lg': '10px 10px 0px #171717',
        'paper': '6px 6px 0px #F7F1E5',
        'red': '6px 6px 0px #F04438',
        'yellow': '6px 6px 0px #FFD83D',
        'blue': '6px 6px 0px #3155D9',
        'comic-yellow': '6px 6px 0px #FFD83D',
        'comic-purple': '6px 6px 0px #171717',
        'comic-pink': '6px 6px 0px #FF78AD',
        'comic-blue': '6px 6px 0px #3155D9',
        'comic-white': '5px 5px 0px #F7F1E5',
        'comic-black': '6px 6px 0px #171717',
      },
    },
  },
  plugins: [],
};
