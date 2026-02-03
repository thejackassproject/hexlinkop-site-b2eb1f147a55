import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type BlogPost = {
  id: string;
  website_id: string;
  title: string;
  slug: string;
  content_markdown: string;
  content_html?: string;
  excerpt: string;
  author_name: string;
  author_role: string;
  author_avatar_path: string;
  cover_image_path: string;
  cover_image_alt: string | null;
  published_at: string;
  updated_at?: string;
  reading_time_minutes: number;
  word_count?: number;
  category?: string;
  status: 'draft' | 'published';
  meta_description?: string;
  meta_keywords?: string[] | string;
};

/**
 * Create a Supabase client for Cloudflare Pages runtime
 * @param runtime - Cloudflare runtime environment (Astro.locals.runtime.env)
 * @returns Object with Supabase client and website ID
 */
export function createSupabaseClient(runtime?: any): { client: SupabaseClient, websiteId: string } {
  // DEBUG: Log runtime context availability
  console.log('[Supabase Client] Runtime provided:', !!runtime);
  console.log('[Supabase Client] Runtime.env available:', !!runtime?.env);
  
  // For Cloudflare Pages, env vars come from runtime.env
  const supabaseUrl = runtime?.env?.SUPABASE_URL;
  const supabaseAnonKey = runtime?.env?.SUPABASE_ANON_KEY;
  const websiteId = runtime?.env?.WEBSITE_ID || '';
  
  // DEBUG: Log environment variable availability (without exposing values)
  console.log('[Supabase Client] SUPABASE_URL present:', !!supabaseUrl);
  console.log('[Supabase Client] SUPABASE_ANON_KEY present:', !!supabaseAnonKey);
  console.log('[Supabase Client] WEBSITE_ID present:', !!websiteId);
  
  if (supabaseUrl) {
    console.log('[Supabase Client] URL value:', supabaseUrl.substring(0, 30) + '...');
  }
  
  if (supabaseAnonKey) {
    console.log('[Supabase Client] Key starts with:', supabaseAnonKey.substring(0, 20) + '...');
  }
  
  if (websiteId) {
    console.log('[Supabase Client] Website ID:', websiteId);
  }

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('[Supabase Client] ERROR: Missing environment variables');
    console.error('[Supabase Client] Available env keys:', runtime?.env ? Object.keys(runtime.env) : 'runtime.env is undefined');
    throw new Error('Missing Supabase environment variables');
  }
  
  if (!websiteId) {
    console.warn('[Supabase Client] WARNING: WEBSITE_ID not set - queries will not be filtered by website');
  }
  
  console.log('[Supabase Client] Creating Supabase client successfully');
  return {
    client: createClient(supabaseUrl, supabaseAnonKey),
    websiteId
  };
}
