import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import yaml from '@rollup/plugin-yaml';

/**
 * Serves /api/contact from server/contact.ts during `npm run dev`,
 * so the contact form works locally exactly as it does in production.
 */
function localApi(): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const key of ['RESEND_API_KEY', 'CONTACT_TO', 'CONTACT_FROM']) {
        if (env[key] && !process.env[key]) process.env[key] = env[key];
      }
      server.middlewares.use('/api/contact', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end();
          return;
        }
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk as Buffer);
        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
        const request = new Request(`http://${req.headers.host}/api/contact`, {
          method: 'POST',
          headers,
          body: Buffer.concat(chunks),
        });
        const mod = await server.ssrLoadModule('/server/contact.ts');
        const response: Response = await mod.POST(request);
        res.statusCode = response.status;
        response.headers.forEach((v, k) => res.setHeader(k, v));
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), yaml(), localApi()],
  // Content files in /content are watched too, so edits show up instantly in dev.
  server: { watch: { ignored: ['**/dist/**', '**/dist-server/**'] } },
  build: { target: 'es2020', cssCodeSplit: false },
});
