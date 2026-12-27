import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Configure deployment URL & subpath via environment variables for GitHub Pages.
// User/org site (https://<user>.github.io/): SITE_URL=https://<user>.github.io BASE_PATH=/
// Project site (https://<user>.github.io/<repo>/): SITE_URL=https://<user>.github.io BASE_PATH=/<repo>
const site = process.env.SITE_URL || 'https://shaa18.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  markdown: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
