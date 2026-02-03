export const prerender = false;

import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ site }) => {
  // Construct sitemap URL
  const siteUrl = site?.toString() || 'https://webhostingcanadareviews.com';
  const sitemapUrl = new URL('/sitemap.xml', siteUrl).href;

  const robotsTxt = `User-agent: *
Allow: /

# Sitemaps
Sitemap: ${sitemapUrl}

# Crawl-delay
Crawl-delay: 1

# Disallow admin/private paths (if any)
# Disallow: /admin/
# Disallow: /private/
`.trim();

  // Return plain text response
  return new Response(robotsTxt, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
    }
  });
};
