import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkPeleDiagrams from './src/lib/pele-diagrams';

export default defineConfig({
  site: 'https://keolo.com',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkPeleDiagrams],
    }),
    shikiConfig: {
      theme: 'catppuccin-macchiato',
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
