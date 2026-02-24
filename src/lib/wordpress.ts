import { decode } from 'html-entities';

export function decodeHtml(text: string): string {
  return decode(text);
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

export async function fetchWordPressPosts(
  page = 1,
  perPage = 10,
  filters?: { categories?: string; search?: string }
): Promise<WordPressResponse> {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
    ...(filters?.categories && { categories: filters.categories }),
    ...(filters?.search && { search: filters.search }),
  });

  const response = await fetch(`/api/wordpress?${params}`);

  if (!response.ok) {
    throw new Error('Failed to fetch WordPress posts');
  }

  return await response.json();
}

export async function fetchWordPressPostBySlug(
  slug: string
): Promise<WordPressPost> {
  const response = await fetch(`/api/wordpress/${slug}`);

  if (!response.ok) {
    throw new Error('Failed to fetch WordPress post');
  }

  const data = await response.json();
  return data.post;
}

// Helper function to extract featured image
export function getFeaturedImage(post: WordPressPost): string {
  return (
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
    '/placeholder.svg'
  );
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

// Helper function to strip HTML from excerpt
export function getPlainExcerpt(excerpt: string): string {
  return excerpt.replace(/<[^>]*>/g, '').trim();
}

// Legacy exports for backward compatibility
export const isWordPressEnabled = (): boolean => true;
export const WP_API_URL = '';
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
  const authorName = post._embedded?.author?.[0]?.name || 'Anonymous';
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
    views: `${Math.floor(Math.random() * 20) + 1}K`,
    readTime: `${minutes} min`,
    content: content,
  };
}
