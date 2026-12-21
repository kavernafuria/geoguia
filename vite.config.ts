import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('/react/')) return 'vendor-react';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (
              id.includes('d3-geo') ||
              id.includes('topojson-client') ||
              id.includes('world-atlas') ||
              id.includes('@svg-maps')
            ) {
              return 'vendor-maps';
            }
          }
          if (id.includes('/src/data/countries')) return 'data-countries';
          if (id.includes('/src/data/duels')) return 'data-duels';
          if (id.includes('/src/data/vegetation')) return 'data-vegetation';
          if (id.includes('/src/data/brazil')) return 'data-brazil';
          return undefined;
        },
      },
    },
  },
});
