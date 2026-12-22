import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site';

const missing = [
  site.name.fr.startsWith('[') && 'name', !site.contact.whatsapp && 'contact.whatsapp', !site.contact.phone && 'contact.phone', !site.contact.email && 'contact.email', site.url.endsWith('.example') && 'url',
].filter(Boolean);
if (missing.length) console.warn(`\n[showcase] Still placeholders in src/config/site.ts: ${missing.join(', ')}\n`);

export default defineConfig({
  site: site.url,
  base: site.base,
  trailingSlash: 'always',
  // Keep the space between inline elements, as plain HTML does.
  compressHTML: true,
  integrations: [sitemap({ i18n: { defaultLocale: site.locales[0], locales: Object.fromEntries(site.locales.map((l) => [l, l])) } })],
  vite: { plugins: [tailwindcss()] },
});
