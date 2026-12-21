import { defineConfig } from 'vite';

// Относительный base подходит для публикации в подкаталоге.
export default defineConfig({
  base: './',
  build: {
    minify: true,
    cssMinify: true
  }
});
