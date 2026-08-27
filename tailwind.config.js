/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // Editorial container: content stays readable-width, not full-bleed.
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        MobileL: '1.5rem',
        tablet: '2.5rem',
        laptop: '3rem',
      },
    },
    extend: {
      colors: {
        // Thermal-receipt paper, not warm cream — cool, slightly olive-grey.
        paper: {
          DEFAULT: '#ECEDE7',
          raised: '#F7F7F3',
        },
        ink: {
          DEFAULT: '#1A1B17',
          muted: '#6B6D60',
          faint: '#9A9C8E',
        },
        line: '#D2D3C7',
        // Rubber-stamp red — the one accent, used the way a stamp is: sparingly, deliberately.
        stamp: {
          DEFAULT: '#B23A2E',
          soft: '#B23A2E14',
        },
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // A restrained editorial scale — headline down to caption.
        'display': ['clamp(2.75rem, 6vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'h2': ['clamp(2rem, 3.5vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        'h3': ['clamp(1.25rem, 1.6vw, 1.5rem)', { lineHeight: '1.25' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'caption': ['0.8125rem', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        'label': ['0.75rem', { lineHeight: '1', letterSpacing: '0.12em' }],
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '1px',
      },
      boxShadow: {
        'custom': '5px 5px 12px #00000035',
      },
      screens: {
        'MobileM': '375px',
        'MobileL': '425px',
        'tablet': '768px',
        'laptop': '1024px',
      },
    }
  },
  variants: {
    extend: {
      scrollBehavior: ['motion-reduce'],
    },
  },
  plugins: [],
}
