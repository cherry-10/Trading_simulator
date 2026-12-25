import { defineConfig } from 'vite';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import chart from './api/chart.js';
import quotes from './api/quotes.js';

// Runs the same functions Vercel hosts in /api while developing.
const api = {
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url.startsWith('/api/chart')) return chart(req, res);
      if (req.url.startsWith('/api/quotes')) return quotes(req, res);
      next();
    });
  },
};
// Writes sw.js with the list of built files, so the app opens without internet.
const offline = {
  name: 'offline',
  apply: 'build',
  generateBundle(_, bundle) {
    const files = ['/', ...readdirSync('public').map(f => '/' + f), ...Object.keys(bundle).filter(f => f !== 'index.html').map(f => '/' + f)];
    const hash = createHash('sha256').update(files.join() + readFileSync('index.html') + readFileSync('src/sw.js'));
    for (const f of readdirSync('public')) hash.update(readFileSync('public/' + f));
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: readFileSync('src/sw.js', 'utf8').replace('__FILES__', JSON.stringify(files)).replace('__VERSION__', hash.digest('hex').slice(0, 10)) });
  },
};
export default defineConfig({
  plugins: [react(), api, offline],
  build: { chunkSizeWarningLimit: 1200 },
});
