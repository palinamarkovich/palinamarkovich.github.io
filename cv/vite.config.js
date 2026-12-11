import { defineConfig } from 'vite';

// The CV page is served at palinamarkovich.github.io/cv/: asset and font paths get this prefix at build time
export default defineConfig({
	base: '/cv/',
});
