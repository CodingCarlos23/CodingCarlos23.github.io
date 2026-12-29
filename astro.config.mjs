import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://codingcarlos23.github.io',
  output: 'static',
  vite: {
    optimizeDeps: {
      // Prepare both lazy-loaded renderers before a browser requests them.
      include: ['three', 'three/addons/renderers/SVGRenderer.js', 'three/addons/loaders/SVGLoader.js', 'three/addons/renderers/CSS3DRenderer.js'],
    },
  },
});
