import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Use './' for relative paths (Itch.io), or override with VITE_BASE_PATH if provided (e.g., for custom Vercel setups)
  base: process.env.VITE_BASE_PATH || './', 
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
  }
});