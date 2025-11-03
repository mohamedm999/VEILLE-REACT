export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        react: {
          blue: '#61dafb',
          dark: '#20232a',
          darker: '#282c34',
        },
        // Ocean/Blue Theme Colors
        ocean: {
          deepest: '#0A1929',   // Deep ocean blue
          deep: '#0D2137',      // Dark ocean
          dark: '#112240',      // Navy blue
          medium: '#1A365D',    // Medium blue
          light: '#2D3E50',     // Light navy
          cyan: '#00D9FF',      // Bright cyan
          aqua: '#61dafb',      // React blue
          sky: '#7DD3FC',       // Sky blue
          teal: '#14B8A6',      // Teal
          mint: '#34D399',      // Mint green
          coral: '#FB7185',     // Coral
          lavender: '#A78BFA',  // Lavender
          gold: '#FCD34D',      // Gold
          text: '#E2E8F0',      // Light text
          muted: '#94A3B8',     // Muted text
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
