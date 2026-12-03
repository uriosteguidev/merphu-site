import type { APIRoute } from 'astro';
import { languages, services } from '../content';
import { industries } from '../industries';

export const GET: APIRoute = ({ site }) => {
  const localizedPaths = [
    '',
    'studio/',
    'consultation/',
    ...services.map(service => `services/${service.slug}/`),
    'industries/',
    ...industries.filter(industry => industry.detail).map(industry => `industries/${industry.slug}/`),
  ];
  const entries = languages.flatMap(lang => localizedPaths.map(path => {
    const url = new URL(`/${lang}/${path}`, site);
    return `  <url><loc>${url.href}</loc></url>`;
  }));

  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
