import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMermaidV13 from './src/lib/mermaid-v13';

export default defineConfig({
  site: 'https://keolo.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMermaidV13],
    }),
    shikiConfig: {
      theme: 'catppuccin-mocha',
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
