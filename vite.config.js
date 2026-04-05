import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default ({ mode }) => {
  // load env based on `mode` (development by default)
  const env = loadEnv(mode, process.cwd(), '');
  const API = env.VITE_API_URL || 'http://localhost:1337';

  return defineConfig({
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: 3000,
      proxy: {
        // Proxy all /api requests to the backend to avoid CORS during dev
        '/api': {
          target: API,
          changeOrigin: true,
          secure: false,
        },
        // Proxy uploads (Strapi media) so image requests are forwarded too
        '/uploads': {
          target: API,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  });
}

