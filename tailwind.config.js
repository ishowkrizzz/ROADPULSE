/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rp: {
          dark: '#F3F6F5',       // Soft cool mist gray canvas background
          darker: '#E7ECEB',     // Inset / secondary background
          surface: '#FFFFFF',    // Crisp white surface (sidebar, navbar, cards)
          card: '#FFFFFF',       // Dashboard cards
          'card-hover': '#F8FAFC',
          border: '#DCE4E1',     // Subtle 1px solid border
          'border-light': '#E2E8F0',
          blue: '#047857',       // Deep Emerald Green (primary action)
          'blue-hover': '#065F46', // Darker forest hover
          'blue-light': '#10B981',
          emerald: '#047857',
          forest: '#065F46',
          mint: '#ECFDF5',
          teal: '#0F766E',       // Civic accent
          'teal-light': '#14B8A6',
          sky: '#0D9488',
          amber: '#B45309',      // Accessible warm amber text
          red: '#B91C1C',        // Crimson text
          green: '#047857',      // Forest / verified green
          text: '#0F172A',       // Deep charcoal primary text
          muted: '#475569',      // Muted slate secondary text
          subtle: '#64748B'      // Captions & timestamps
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'monospace']
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.04)',
        'elevated': '0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
        'popover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.03)'
      }
    },
  },
  plugins: [],
}
