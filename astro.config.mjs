import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkPeleDiagrams from './src/lib/pele-diagrams';

export default defineConfig({
  site: 'https://keolo.com',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404.html'),
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkPeleDiagrams],
    }),
    shikiConfig: {
      theme: 'catppuccin-frappe',
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
