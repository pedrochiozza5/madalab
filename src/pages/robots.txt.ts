import type { APIRoute } from 'astro';
import { path } from '../paths';
export const prerender = true;
export const GET: APIRoute = ({ site, url }) => new Response(
  `User-agent: *\nAllow: /\nSitemap: ${new URL(path('sitemap-index.xml'), site ?? url).href}\n`,
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
);
