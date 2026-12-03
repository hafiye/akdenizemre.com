// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.akdenizemre.com',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
  // The old Wix site had the blog at /blog. Keep old links working.
  redirects: {
    '/blog': '/unheard-of/',
  },
});
