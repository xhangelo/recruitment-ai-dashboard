import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, command }) => {
  // Loads .env.local etc. These variables have no VITE_ prefix, so they stay
  // on the dev server and are never put into the browser bundle.
  const env = loadEnv(mode, process.cwd(), '');
  const baseUrl = (env.VOICE_BASE_URL ?? '').replace(/\/+$/, '');

  if (command === 'serve' && (!baseUrl || !env.VOICE_API_KEY)) {
    throw new Error('Set VOICE_BASE_URL and VOICE_API_KEY in .env.local (see .env.example).');
  }

  return {
    plugins: [react()],
    server: baseUrl
      ? {
          proxy: {
            // Same routes as the nginx proxy in production.
            '/voice-api': {
              target: new URL(baseUrl).origin,
              changeOrigin: true,
              secure: true,
              rewrite: (path) =>
                path.replace(/^\/voice-api/, `${new URL(baseUrl).pathname.replace(/\/+$/, '')}/api/v1/voice`),
              headers: { 'X-API-Key': env.VOICE_API_KEY },
            },
          },
        }
      : {},
  };
});
