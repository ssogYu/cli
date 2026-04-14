import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { visualizer } from 'rollup-plugin-visualizer';

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const isAnalyze = mode === 'analyze';
  const env = loadEnv(mode, rootDirectory, '');
  const appEnv = env.APP_ENV ?? mode;
  const appTitle = env.APP_TITLE ?? 'Unifiying Vite';
  const apiBaseUrl = env.API_BASE_URL ?? '/api';

  return {
    plugins: [
      react(),
      {
        name: 'html-title-by-env',
        transformIndexHtml(html) {
          return html.replace(/<title>.*<\/title>/, `<title>${appTitle}</title>`);
        },
      },
    ],
    define: {
      'process.env.APP_ENV': JSON.stringify(appEnv),
      'process.env.APP_TITLE': JSON.stringify(appTitle),
      'process.env.API_BASE_URL': JSON.stringify(apiBaseUrl),
    },
    resolve: {
      alias: {
        '@': path.resolve(rootDirectory, 'src'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
    },
    preview: {
      host: '0.0.0.0',
      port: 4173,
    },
    build: {
      rollupOptions: {
        plugins: isAnalyze
          ? [
              visualizer({
                filename: 'dist/stats.html',
                gzipSize: true,
                brotliSize: true,
                open: true,
              }),
            ]
          : [],
      },
    },
  };
});
