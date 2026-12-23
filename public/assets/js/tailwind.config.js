/* Tailwind CDN tokens. Colours map to the CSS variables in assets/css/style.css (light in :root, dark in html.dark). */
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)', surface: 'var(--surface)', 'surface-2': 'var(--surface-2)', 'surface-3': 'var(--surface-3)',
        ink: 'var(--text)', soft: 'var(--text-soft)', muted: 'var(--muted)', line: 'var(--border)',
        primary: 'var(--primary)', gold: 'var(--gold)', 'gold-ink': 'var(--gold-ink)', rose: 'var(--rose)',
        danger: 'var(--danger)', plum: 'var(--plum-panel)'
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      borderRadius: { card: '14px' },
      boxShadow: { soft: 'var(--shadow-md)', lift: 'var(--shadow-lg)' }
    }
  }
};
