import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import path from 'path';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [tailwindcss(), react(), tsconfigPaths(), svgr()],
  resolve: {
    alias: {
      styles: path.resolve(__dirname, 'src/styles'),
    },
  },
  server: {
    port: 3000,
  },
  css: {
    modules: {
      localsConvention: 'camelCase', // if you use camelCase in scss modules
    },
  },
  build: {
    outDir: 'build',
  },
});
