import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';
import type {Plugin} from 'vite';

// Runs the Vercel functions in api/ during `npm run dev`, so live lookups and photo checks work locally.
// The keys are read from .env into this Node process only; they never reach the browser.
function localApi(): Plugin {
  return {
    name: 'jagacare-local-api',
    apply: 'serve',
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, server.config.root, ['PENIPUMY_', 'GEMINI_']));
      for (const route of ['check-phone', 'check-bank', 'check-image']) {
        server.middlewares.use(`/api/${route}`, async (req, res) => {
          try {
            const handlers = await server.ssrLoadModule(`/api/${route}.ts`);
            const handler = handlers[req.method ?? 'GET'];
            if (!handler) {
              res.statusCode = 405;
              res.end();
              return;
            }
            const chunks: Buffer[] = [];
            for await (const chunk of req) chunks.push(chunk);
            const response: Response = await handler(
              new Request(new URL(req.originalUrl ?? '', 'http://localhost'), {
                method: req.method,
                headers: req.headers as Record<string, string>,
                body: chunks.length > 0 ? Buffer.concat(chunks) : undefined,
              })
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
