import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import type {Plugin} from 'vite';

// Runs the Vercel functions in api/ during `npm run dev`, so live PenipuMY lookups work locally.
// The key is read from .env into this Node process only; it never reaches the browser.
function localApi(): Plugin {
  return {
    name: 'jagacare-local-api',
    apply: 'serve',
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, server.config.root, 'PENIPUMY_'));
      for (const route of ['check-phone', 'check-bank']) {
        server.middlewares.use(`/api/${route}`, async (req, res) => {
          try {
            const {GET} = await server.ssrLoadModule(`/api/${route}.ts`);
            const response: Response = await GET(
              new Request(new URL(req.originalUrl ?? '', 'http://localhost'))
            );
            res.statusCode = response.status;
            response.headers.forEach((value, name) => res.setHeader(name, value));
            res.end(await response.text());
          } catch (err) {
            server.config.logger.error(`[api] ${route}: ${String(err)}`);
            res.statusCode = 500;
            res.end();
          }
        });
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), localApi()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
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
