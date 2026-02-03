export const prerender = false;

import type { APIRoute } from 'astro';
import { createSupabaseClient } from '../lib/supabase';

export const GET: APIRoute = async ({ site, locals }) => {
  // Get site URL
  const siteUrl = site?.toString() || 'https://example.com';

  // Initialize articles array
  let articles = [];

  // Only query Supabase if runtime is available (actual request, not build)
  if (locals?.runtime) {
    try {
      const { client: supabase, websiteId } = createSupabaseClient(locals.runtime);
      
      // Fetch all published articles for this website
      const { data, error } = await supabase
        .from('hexlink_blog_posts')
        .select('slug, published_at, updated_at')
        .eq('website_id', websiteId)
        .eq('status', 'published')
        .order('published_at', { ascending: false });

      if (error) {
        console.error('[Sitemap] Error fetching articles:', error);
      } else {
        articles = data || [];
      }
    } catch (error) {
      console.error('[Sitemap] Supabase unavailable:', error);
      // Continue with empty articles array - will return static pages only
    }
  } else {
    console.log('[Sitemap] Runtime not available (build time) - returning static pages only');
  }

  // Static pages - update this list based on your site structure
  const staticPages = [
    { url: '', changefreq: 'daily', priority: 1.0 },  // Homepage
    { url: 'about', changefreq: 'monthly', priority: 0.8 },
    { url: 'review', changefreq: 'daily', priority: 0.9 },  // Blog listing
    // Add more static pages here as needed
  ];

  // Generate XML
  const generateSitemapXml = () => {
    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
`;

    // Add static pages
    staticPages.forEach(page => {
      const url = page.url ? `${siteUrl}${page.url}` : siteUrl.replace(/\/$/, '');
      xml += `  <url>
    <loc>${url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
  </url>
`;
    });

    // Add article pages (if available)
    if (articles && articles.length > 0) {
      articles.forEach(article => {
        const articleUrl = `${siteUrl}review/${article.slug}`;
        const lastmod = article.updated_at || article.published_at;
        const lastmodDate = new Date(lastmod).toISOString().split('T')[0];
        
        xml += `  <url>
    <loc>${articleUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
    <lastmod>${lastmodDate}</lastmod>
  </url>
`;
      });
    }

    xml += `</urlset>`;
    return xml;
  };

  const sitemapXml = generateSitemapXml();

  // Return XML response
  return new Response(sitemapXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
    }
  });
};
