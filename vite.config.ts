import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, (process as any).cwd(), '');

  return {
    plugins: [react()],
    base: './', // Crucial for GitHub Pages relative paths
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    define: {
      // Polyfill process.env for the browser
      'process.env': JSON.stringify(env),
      // Explicitly define API_KEY to ensure it's available if set in the environment
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    }
  };
});