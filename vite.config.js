import process from 'node:process';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createInquiryHandler } from './api/send.js';

export default defineConfig(({ mode }) => {
  const handleInquiry = createInquiryHandler({ ...loadEnv(mode, process.cwd(), ''), ...process.env });
  const mountInquiry = (server) => {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0] !== '/api/send') return next();
      return handleInquiry(req, res);
    });
  };

  return {
    plugins: [
      react(),
      { name: 'local-inquiries', configureServer: mountInquiry, configurePreviewServer: mountInquiry },
    ],
  };
});
