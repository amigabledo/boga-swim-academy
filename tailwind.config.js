/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Stitch design tokens
        "primary": "#00163d",
        "on-primary": "#ffffff",
        "primary-container": "#0f2b5c",
        "on-primary-container": "#7c94cb",
        "primary-fixed": "#d9e2ff",
        "primary-fixed-dim": "#afc6ff",
        "on-primary-fixed": "#001944",
        "on-primary-fixed-variant": "#2d4678",
        "inverse-primary": "#afc6ff",

        "secondary": "#006398",
        "on-secondary": "#ffffff",
        "secondary-container": "#5bb8fe",
        "on-secondary-container": "#00476e",
        "secondary-fixed": "#cce5ff",
        "secondary-fixed-dim": "#93ccff",
        "on-secondary-fixed": "#001d31",
        "on-secondary-fixed-variant": "#004b73",

        "tertiary": "#251500",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#402800",
        "on-tertiary-container": "#c98700",
        "tertiary-fixed": "#ffddb2",
        "tertiary-fixed-dim": "#ffb94e",
        "on-tertiary-fixed": "#291800",
        "on-tertiary-fixed-variant": "#624000",

        "surface": "#faf8ff",
        "on-surface": "#131b2e",
        "surface-dim": "#d2d9f4",
        "surface-bright": "#faf8ff",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f2f3ff",
        "surface-container": "#eaedff",
        "surface-container-high": "#e2e7ff",
        "surface-container-highest": "#dae2fd",
        "on-surface-variant": "#44464f",
        "surface-variant": "#dae2fd",
        "surface-tint": "#465d91",
        "inverse-surface": "#283044",
        "inverse-on-surface": "#eef0ff",

        "background": "#faf8ff",
        "on-background": "#131b2e",

        "outline": "#747780",
        "outline-variant": "#c4c6d0",

        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",

        // Named Stitch accents
        "sun-amber": "#F59E0B",
        "coral-swimmer": "#F87171",
        "aquatic-emerald": "#22C55E",
        "surface-ice": "#F0F9FF",
        "surface-canvas": "#F8FAFC",

        // Compatibility legacy boga colors
        boga: {
          navy: {
            DEFAULT: '#124285',
            light: '#1d5cb0',
            dark: '#0a2754',
            deep: '#061733',
            muted: '#183660',
          },
          sky: {
            DEFAULT: '#00AEEF',
            light: '#E6F7FE',
            soft: '#BAE6FD',
            dark: '#008EC4',
          },
          yellow: {
            DEFAULT: '#FBB034',
            light: '#FEF0D4',
            dark: '#D99119',
          },
          coral: {
            DEFAULT: '#EE4036',
            light: '#FDECEB',
            dark: '#CC2E25',
          },
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-25%)' },
          '100%': { transform: 'translateX(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        wave: 'wave 18s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
