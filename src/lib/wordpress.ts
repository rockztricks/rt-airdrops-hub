// WordPress REST API Configuration
export const WP_API_URL = import.meta.env.VITE_WP_API_URL || "";

// Enable WordPress mode when API URL is configured
export const isWordPressEnabled = (): boolean => {
  return Boolean(WP_API_URL && WP_API_URL.length > 0);
};

// WordPress REST API Types
interface WPMedia {
  source_url: string;
  alt_text?: string;
}

interface WPAuthor {
  id: number;
  name: string;
  avatar_urls?: { [key: string]: string };
}

interface WPTerm {
  id: number;
  name: string;
  slug: string;
}

interface WPPost {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  _embedded?: {
    "wp:featuredmedia"?: WPMedia[];
    author?: WPAuthor[];
    "wp:term"?: WPTerm[][];
  };
}

// Import the BlogPost interface
import type { BlogPost } from "@/data/blogPosts";

// Generate avatar emoji based on author name
const getAuthorAvatar = (name: string): string => {
  const avatars = ["👨‍💻", "👩‍💻", "👨‍🔬", "👩‍🔒", "🎨", "📊", "🧑‍💼", "👩‍🎓"];
  const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return avatars[hash % avatars.length];
};

// Calculate read time based on content
const calculateReadTime = (content: string): string => {
  const wordsPerMinute = 200;
  const text = content.replace(/<[^>]*>/g, ""); // Strip HTML
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min`;
};

// Format date to readable string
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// Strip HTML and truncate for excerpt
const cleanExcerpt = (html: string): string => {
  const text = html
    .replace(/<[^>]*>/g, "")
    .replace(/\[&hellip;\]/g, "...")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .trim();
  return text.length > 200 ? text.substring(0, 200) + "..." : text;
};

// Convert HTML content to markdown-style content for rendering
const convertContentForApp = (html: string): string => {
  return html
    .replace(/<h2[^>]*>/gi, "\n## ")
    .replace(/<\/h2>/gi, "\n")
    .replace(/<h3[^>]*>/gi, "\n### ")
    .replace(/<\/h3>/gi, "\n")
    .replace(/<p[^>]*>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<li[^>]*>/gi, "- ")
    .replace(/<\/li>/gi, "\n")
    .replace(/<ul[^>]*>/gi, "\n")
    .replace(/<\/ul>/gi, "\n")
    .replace(/<ol[^>]*>/gi, "\n")
    .replace(/<\/ol>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<strong[^>]*>/gi, "**")
    .replace(/<\/strong>/gi, "**")
    .replace(/<em[^>]*>/gi, "*")
    .replace(/<\/em>/gi, "*")
    .replace(/<a[^>]*href="([^"]*)"[^>]*>/gi, "[")
    .replace(/<\/a>/gi, "]")
    .replace(/<[^>]*>/g, "") // Remove remaining HTML tags
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n") // Normalize multiple newlines
    .trim();
};

// Get emoji placeholder for featured image fallback
const getImagePlaceholder = (category: string): string => {
  const placeholders: { [key: string]: string } = {
    guide: "📚",
    strategy: "🎯",
    defi: "🌾",
    security: "🛡️",
    nft: "🖼️",
    analysis: "📈",
    default: "📄",
  };
  return placeholders[category.toLowerCase()] || placeholders.default;
};

// Transform WordPress post to app format
const transformWPPost = (wpPost: WPPost): BlogPost => {
  // Extract categories and tags from embedded terms
  const terms = wpPost._embedded?.["wp:term"] || [];
  const categories = terms[0] || []; // First array is categories
  const tags = terms[1] || []; // Second array is tags

  const primaryCategory = categories[0]?.name || "Uncategorized";
  const categorySlug = categories[0]?.slug || "uncategorized";

  // Get featured image
  const featuredMedia = wpPost._embedded?.["wp:featuredmedia"]?.[0];
  const featuredImage = featuredMedia?.source_url || getImagePlaceholder(categorySlug);

  // Get author info
  const author = wpPost._embedded?.author?.[0];
  const authorName = author?.name || "Anonymous";

  return {
    id: wpPost.id.toString(),
    slug: wpPost.slug,
    title: wpPost.title.rendered
      .replace(/&#8217;/g, "'")
      .replace(/&#8220;/g, '"')
      .replace(/&#8221;/g, '"')
      .replace(/&amp;/g, "&"),
    excerpt: cleanExcerpt(wpPost.excerpt.rendered),
    author: authorName,
    authorAvatar: getAuthorAvatar(authorName),
    date: formatDate(wpPost.date),
    category: primaryCategory,
    categorySlug: categorySlug,
    tags: tags.map((tag) => tag.name),
    featuredImage: featuredImage,
    views: `${Math.floor(Math.random() * 20) + 1}K`, // Placeholder - WordPress doesn't track views by default
    readTime: calculateReadTime(wpPost.content.rendered),
    content: convertContentForApp(wpPost.content.rendered),
  };
};

// Fetch all posts from WordPress
export const fetchWordPressPosts = async (): Promise<BlogPost[]> => {
  if (!isWordPressEnabled()) {
    console.log("WordPress not configured, using mock data");
    return [];
  }

  try {
    const response = await fetch(
      `${WP_API_URL}/wp-json/wp/v2/posts?_embed&per_page=100`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const wpPosts: WPPost[] = await response.json();
    return wpPosts.map(transformWPPost);
  } catch (error) {
    console.error("Failed to fetch WordPress posts:", error);
    return [];
  }
};

// Fetch a single post by slug
export const fetchWordPressPost = async (slug: string): Promise<BlogPost | null> => {
  if (!isWordPressEnabled()) {
    return null;
  }

  try {
    const response = await fetch(
      `${WP_API_URL}/wp-json/wp/v2/posts?_embed&slug=${encodeURIComponent(slug)}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const wpPosts: WPPost[] = await response.json();
    
    if (wpPosts.length === 0) {
      return null;
    }

    return transformWPPost(wpPosts[0]);
  } catch (error) {
    console.error("Failed to fetch WordPress post:", error);
    return null;
  }
};

// Fetch posts by category
export const fetchWordPressPostsByCategory = async (categorySlug: string): Promise<BlogPost[]> => {
  if (!isWordPressEnabled()) {
    return [];
  }

  try {
    // First get category ID
    const catResponse = await fetch(
      `${WP_API_URL}/wp-json/wp/v2/categories?slug=${encodeURIComponent(categorySlug)}`
    );
    
    if (!catResponse.ok) {
      return [];
    }

    const categories = await catResponse.json();
    if (categories.length === 0) {
      return [];
    }

    // Then fetch posts with that category
    const response = await fetch(
      `${WP_API_URL}/wp-json/wp/v2/posts?_embed&categories=${categories[0].id}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const wpPosts: WPPost[] = await response.json();
    return wpPosts.map(transformWPPost);
  } catch (error) {
    console.error("Failed to fetch WordPress posts by category:", error);
    return [];
  }
};
