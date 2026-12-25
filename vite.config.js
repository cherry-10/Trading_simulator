import { defineConfig } from 'vite';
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
export default defineConfig({
  plugins: [react(), api],
  build: { chunkSizeWarningLimit: 1200 },
});
