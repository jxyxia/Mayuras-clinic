import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/**
 * Adds <link rel="preload"> for the two fonts every page uses (Latin, upright),
 * so the browser fetches them alongside the CSS instead of after it.
 */
function preloadFonts(): Plugin {
  const wanted = [/figtree-latin-wght-normal-[^/]*\.woff2$/, /newsreader-latin-opsz-normal-[^/]*\.woff2$/];
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((f) => wanted.some((re) => re.test(f)));
        return files.map((file) => ({
          tag: 'link',
          attrs: {rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: ''},
          injectTo: 'head' as const,
        }));
      },
    },
  };
}

export default defineConfig(() => {
  return {
    appType: 'spa' as const,
    plugins: [react(), tailwindcss(), preloadFonts()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
