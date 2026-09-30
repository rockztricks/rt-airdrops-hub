import { decode } from 'html-entities';
import DOMPurify from 'dompurify';

const WP_API_URL = import.meta.env.VITE_WP_API_URL || 'https://wwp.rockztricks.com/wp-json/wp/v2';

export function decodeHtml(text: string): string {
  return decode(text);
}

export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    // Keep the responsive/lazy-loading hints added by processWordPressContent()
    ADD_ATTR: ['fetchpriority', 'loading', 'decoding', 'sizes', 'srcset'],
  });
}

const CONTENT_IMG_SIZES =
  '(max-width: 768px) 100vw, (max-width: 1200px) 800px, 1000px';

/**
 * Optimizes <img> tags inside WordPress post content before rendering:
 * - keeps an existing srcset, adding a matching sizes hint
 * - first image loads eagerly at high priority, all the rest lazily
 * - every image decodes asynchronously
 */
export function processWordPressContent(html: string): string {
  if (!html) return '';
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return html;
  }

  const doc = new DOMParser().parseFromString(html, 'text/html');
  const images = doc.querySelectorAll('img');

  images.forEach((img, index) => {
    if (img.hasAttribute('srcset')) {
      img.setAttribute('sizes', CONTENT_IMG_SIZES);
    }

    if (index === 0) {
      img.setAttribute('loading', 'eager');
      img.setAttribute('fetchpriority', 'high');
    } else {
      img.setAttribute('loading', 'lazy');
    }

    img.setAttribute('decoding', 'async');
  });

  return doc.body.innerHTML;
}

export interface WordPressPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  date: string;
  modified: string;
  author: number;
  categories: number[];
  tags: number[];
  featured_media: number;
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
      media_details?: {
        sizes?: {
          [key: string]: { source_url: string; width?: number; height?: number } | undefined;
        };
      };
    }>;
    'wp:term'?: Array<Array<{
      id: number;
      name: string;
      slug: string;
    }>>;
    author?: Array<{
      name: string;
      description?: string;
      avatar_urls: { [key: string]: string };
    }>;
  };
}

export interface WordPressResponse {
  posts: WordPressPost[];
  pagination: {
    page: number;
    per_page: number;
    total: number;
    totalPages: number;
  };
}

function fetchWithTimeout(url: string, timeoutMs = 10000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(id));
}

export async function fetchWordPressPosts(
  page = 1,
  perPage = 10,
  filters?: { categories?: string; search?: string }
): Promise<WordPressResponse> {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
    _embed: 'true',
    ...(filters?.categories && { categories: filters.categories }),
    ...(filters?.search && { search: filters.search }),
  });

  const response = await fetchWithTimeout(`${WP_API_URL}/posts?${params}`);

  if (!response.ok) {
    throw new Error('Failed to fetch WordPress posts');
  }

  const posts: WordPressPost[] = await response.json();
  const totalPages = Number(response.headers.get('X-WP-TotalPages') || '1');
  const total = Number(response.headers.get('X-WP-Total') || '0');

  return {
    posts,
    pagination: { page, per_page: perPage, total, totalPages },
  };
}

// In-memory cache of in-flight / resolved single-post requests so that a
// hover-prefetch on the blog list makes the detail page render instantly.
const postBySlugCache = new Map<string, Promise<WordPressPost>>();

async function requestPostBySlug(slug: string): Promise<WordPressPost> {
  const response = await fetchWithTimeout(
    `${WP_API_URL}/posts?slug=${encodeURIComponent(slug)}&_embed=true`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch WordPress post');
  }

  const posts: WordPressPost[] = await response.json();
  if (posts.length === 0) {
    throw new Error('Post not found');
  }
  return posts[0];
}

export async function fetchWordPressPostBySlug(
  slug: string
): Promise<WordPressPost> {
  const cached = postBySlugCache.get(slug);
  if (cached) return cached;

  const promise = requestPostBySlug(slug);
  postBySlugCache.set(slug, promise);
  promise.catch(() => postBySlugCache.delete(slug));
  return promise;
}

// Warm the cache (used on blog card hover) — errors are intentionally ignored.
export function prefetchWordPressPostBySlug(slug: string): void {
  if (!slug || postBySlugCache.has(slug)) return;
  void fetchWordPressPostBySlug(slug).catch(() => {});
}

// Helper function to extract featured image (prefers medium_large to avoid
// downloading full-resolution images for small card/hero renders)
export function getFeaturedImage(
  post: WordPressPost,
  size: 'medium' | 'medium_large' | 'full' = 'medium_large'
): string {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const sizes = media?.media_details?.sizes;
  if (size !== 'full') {
    const preferred = sizes?.[size]?.source_url;
    if (preferred) return preferred;
  }
  return media?.source_url || '/placeholder.svg';
}

// Build a responsive srcset from the WordPress generated image sizes
export function getFeaturedImageSrcSet(post: WordPressPost): string | undefined {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const sizes = media?.media_details?.sizes;
  const entries: string[] = [];

  const medium = sizes?.medium?.source_url;
  const mediumLarge = sizes?.medium_large?.source_url;
  const full = media?.source_url;

  if (medium) entries.push(`${medium} 300w`);
  if (mediumLarge) entries.push(`${mediumLarge} 768w`);
  if (full) entries.push(`${full} ${sizes?.full?.width || 1200}w`);

  return entries.length > 1 ? entries.join(', ') : undefined;
}

// Helper function to get categories
export function getCategories(post: WordPressPost): string[] {
  return post._embedded?.['wp:term']?.[0]?.map(cat => cat.name) || [];
}

// Helper function to format date
export function formatPostDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Helper function to strip HTML from excerpt and decode entities
export function getPlainExcerpt(excerpt: string): string {
  return decode(excerpt.replace(/<[^>]*>/g, '').trim());
}

// Legacy exports for backward compatibility
export const isWordPressEnabled = (): boolean => true;
export const WP_API_URL_LEGACY = '';
export const fetchWordPressPost = async (slug: string) => {
  try {
    const post = await fetchWordPressPostBySlug(slug);
    return transformWPPostToLegacy(post);
  } catch {
    return null;
  }
};

// Transform to legacy BlogPost format used by useBlogPosts hook
function transformWPPostToLegacy(post: WordPressPost) {
  const categories = post._embedded?.['wp:term']?.[0] || [];
  const tags = post._embedded?.['wp:term']?.[1] || [];
  const authorName = post._embedded?.author?.[0]?.name || "Rrick Biswas";
  const avatars = ["👨‍💻", "👩‍💻", "👨‍🔬", "👩‍🔒", "🎨", "📊", "🧑‍💼", "👩‍🎓"];
  const hash = authorName.split("").reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);

  const content = post.content.rendered;
  const text = content.replace(/<[^>]*>/g, "");
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);

  return {
    id: post.id.toString(),
    slug: post.slug,
    title: decodeHtml(post.title.rendered),
    excerpt: getPlainExcerpt(post.excerpt.rendered).substring(0, 200),
    author: authorName,
    authorAvatar: avatars[hash % avatars.length],
    date: formatPostDate(post.date),
    category: categories[0]?.name || 'Uncategorized',
    categorySlug: categories[0]?.slug || 'uncategorized',
    tags: tags.map((t: { name: string }) => t.name),
    featuredImage: getFeaturedImage(post),
    featuredImageSrcSet: getFeaturedImageSrcSet(post),
    views: `${Math.floor(Math.random() * 20) + 1}K`,
    readTime: `${minutes} min`,
    content: content,
  };
}
