import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      historyApiFallback: true,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:3005',
          changeOrigin: true,
        },
        '/uploads': {
          target: 'http://127.0.0.1:3005',
          changeOrigin: true,
        },
        '/documents': {
          target: 'http://127.0.0.1:3005',
          changeOrigin: true,
        },
      },
      watch: {
        ignored: ['**/site_data.json', '**/database.sqlite']
      }
    },
    appType: 'spa',
    plugins: [react()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY || env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    },
    css: {
      postcss: './postcss.config.js',
    }
  };
});
 
