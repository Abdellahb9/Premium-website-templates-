import type { APIRoute } from 'astro';
import { site } from '../config/site';

// Pages stay readable by robots even in demo mode: that is how they see the noindex tag.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n${site.noindex ? '' : `\nSitemap: ${site.url}${site.base.replace(/\/$/, '')}/sitemap-index.xml\n`}`);
