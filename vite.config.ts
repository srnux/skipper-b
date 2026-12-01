/// <reference types="vitest/config" />
import { defineConfig, type Plugin, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';

const HEAD_BLOCK = '<!--i18n-head--><!--/i18n-head-->';

/**
 * In dev, fill the head block of index.html with the home page head of the
 * first built language, loaded through Vite so the config imports no app code.
 * In the build the empty markers stay, scripts/prerender.ts fills them per page.
 */
function i18nHead(): Plugin {
  let server: ViteDevServer | undefined;
  return {
    name: 'i18n-head',
    configureServer(s) {
      server = s;
    },
    async transformIndexHtml(html) {
      if (!html.includes(HEAD_BLOCK)) throw new Error(`index.html: "${HEAD_BLOCK}" not found`);
      if (!server) return html;
      const head = (await server.ssrLoadModule('/src/i18n/head.ts')) as typeof import('./src/i18n/head');
      const dict = (await server.ssrLoadModule(
        '/src/i18n/dictionaries.ts',
      )) as typeof import('./src/i18n/dictionaries');
      return html.replace(
        HEAD_BLOCK,
        head.renderHead(dict.BUILT_LANGS[0] as (typeof dict.BUILT_LANGS)[number], 'home'),
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), i18nHead()],
  // Variation sums use the current year: the build year in the prerendered
  // HTML, the visitor's year after hydration (src/lib/year.ts).
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  server: { port: 6002, strictPort: true },
  test: {
    // `pnpm test` runs the unit tests in src/, `pnpm test:build` runs tests/ against dist/.
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts', 'tests/**/*.test.ts'],
  },
});
