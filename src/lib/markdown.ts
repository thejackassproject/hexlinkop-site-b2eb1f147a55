import { marked } from 'marked';
import matter from 'gray-matter';

/**
 * Parse markdown to HTML
 * Used both at build time and in SSR routes for fallback parsing
 */
export function parseMarkdown(markdown: string): string {
  // Configure marked options
  marked.setOptions({
    breaks: true,
    gfm: true,
    headerIds: true,
    mangle: false,
  });
  
  return marked.parse(markdown) as string;
}

/**
 * Extract frontmatter from MDX content using gray-matter
 * IMPORTANT: Use this during build time only to avoid bundling gray-matter in Workers
 * 
 * This library properly handles all YAML edge cases including:
 * - Multi-line strings
 * - Nested objects and arrays
 * - Special characters and escaping
 * - Comments
 */
export function extractFrontmatter(mdxContent: string) {
  try {
    const { data, content } = matter(mdxContent);
    return { 
      frontmatter: data, 
      content: content.trim() 
    };
  } catch (error) {
    console.error('[Markdown Parser] Error parsing frontmatter:', error);
    // Fallback: return empty frontmatter and original content
    return { 
      frontmatter: {}, 
      content: mdxContent 
    };
  }
}

/**
 * Lightweight frontmatter stripper for SSR routes
 * This removes the --- frontmatter --- block from markdown content
 * Use this instead of gray-matter in SSR routes to reduce bundle size
 */
export function stripFrontmatter(mdxContent: string): string {
  const frontmatterRegex = /^---\s*[\s\S]*?\s*---\s*/;
  return mdxContent.trim().replace(frontmatterRegex, '').trim();
}
