/**
 * Tailwind maps onto the design tokens in src/styles/tokens.css, so every
 * colour flips with the band a component sits in (see Band.tsx).
 * Nautical colours are for instructional graphics only, never page chrome.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'Arial', 'Helvetica', 'sans-serif'],
        inter: ['Inter', 'Arial', 'Helvetica', 'sans-serif'],
      },
      colors: {
        ground: 'var(--ground)',
        ink: 'var(--ink)',
        muted: 'var(--ink-muted)',
        soft: 'var(--ink-soft)',
        'rule-subtle': 'var(--rule-subtle)',
        'rule-quiet': 'var(--rule-quiet)',
        'solid-hover': 'var(--solid-hover)',
      },
      maxWidth: {
        prose: 'var(--measure-prose)',
        container: 'var(--container-max)',
      },
    },
  },
  plugins: [],
};
