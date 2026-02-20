import { useState, useEffect } from "react";
import { blogPosts as mockPosts, type BlogPost } from "@/data/blogPosts";
import { 
  fetchWordPressPosts, 
  fetchWordPressPostBySlug,
  getFeaturedImage,
  getPlainExcerpt,
  formatPostDate,
} from "@/lib/wordpress";

interface UseBlogPostsResult {
  posts: BlogPost[];
  isLoading: boolean;
  error: string | null;
  isUsingWordPress: boolean;
}

interface UseSinglePostResult {
  post: BlogPost | null;
  relatedPosts: BlogPost[];
  isLoading: boolean;
  error: string | null;
  isUsingWordPress: boolean;
}

// Transform WP post to BlogPost format
const transformPost = (wp: any): BlogPost => {
  const categories = wp._embedded?.['wp:term']?.[0] || [];
  const tags = wp._embedded?.['wp:term']?.[1] || [];
  const authorName = wp._embedded?.author?.[0]?.name || 'Anonymous';
  const avatars = ["👨‍💻", "👩‍💻", "👨‍🔬", "👩‍🔒", "🎨", "📊", "🧑‍💼", "👩‍🎓"];
  const hash = authorName.split("").reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
  const text = (wp.content?.rendered || "").replace(/<[^>]*>/g, "");
  const minutes = Math.ceil(text.trim().split(/\s+/).length / 200);

  return {
    id: wp.id.toString(),
    slug: wp.slug,
    title: (wp.title?.rendered || "").replace(/&#8217;/g, "'").replace(/&#8220;/g, '"').replace(/&#8221;/g, '"').replace(/&amp;/g, "&"),
    excerpt: getPlainExcerpt(wp.excerpt?.rendered || "").substring(0, 200),
    author: authorName,
    authorAvatar: avatars[hash % avatars.length],
    date: formatPostDate(wp.date),
    category: categories[0]?.name || 'Uncategorized',
    categorySlug: categories[0]?.slug || 'uncategorized',
    tags: tags.map((t: { name: string }) => t.name),
    featuredImage: getFeaturedImage(wp),
    views: `${Math.floor(Math.random() * 20) + 1}K`,
    readTime: `${minutes} min`,
    content: wp.content?.rendered || "",
  };
};

// Hook to fetch all blog posts
export const useBlogPosts = (): UseBlogPostsResult => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUsingWordPress, setIsUsingWordPress] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchWordPressPosts(1, 100);
        if (data.posts.length > 0) {
          setPosts(data.posts.map(transformPost));
          setIsUsingWordPress(true);
        } else {
          setPosts(mockPosts);
          setIsUsingWordPress(false);
        }
      } catch (err) {
        console.error("WordPress fetch failed, using mock data:", err);
        setError("Failed to fetch from WordPress, showing cached content");
        setPosts(mockPosts);
        setIsUsingWordPress(false);
      }

      setIsLoading(false);
    };

    fetchPosts();
  }, []);

  return { posts, isLoading, error, isUsingWordPress };
};

// Hook to fetch a single blog post with related posts
export const useSinglePost = (slug: string): UseSinglePostResult => {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUsingWordPress, setIsUsingWordPress] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const wpPost = await fetchWordPressPostBySlug(slug);
        const transformed = transformPost(wpPost);
        setPost(transformed);
        setIsUsingWordPress(true);

        // Fetch related posts (same category)
        const allData = await fetchWordPressPosts(1, 100);
        const related = allData.posts
          .map(transformPost)
          .filter(p => p.categorySlug === transformed.categorySlug && p.id !== transformed.id)
          .slice(0, 4);
        setRelatedPosts(related);
      } catch (err) {
        console.error("WordPress fetch failed:", err);
        // Fallback to mock data
        const mockPost = mockPosts.find(p => p.slug === slug);
        if (mockPost) {
          setPost(mockPost);
          const related = mockPosts
            .filter(p => p.categorySlug === mockPost.categorySlug && p.id !== mockPost.id)
            .slice(0, 4);
          setRelatedPosts(related);
        }
        setError("Failed to fetch from WordPress, showing cached content");
        setIsUsingWordPress(false);
      }

      setIsLoading(false);
    };

    if (slug) {
      fetchPost();
    }
  }, [slug]);

  return { post, relatedPosts, isLoading, error, isUsingWordPress };
};

// Get post by slug helper (for static use)
export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return mockPosts.find(p => p.slug === slug);
};

// Get related posts helper (for static use)
export const getRelatedPosts = (slug: string, limit: number = 4): BlogPost[] => {
  const post = mockPosts.find(p => p.slug === slug);
  if (!post) return [];
  
  return mockPosts
    .filter(p => p.categorySlug === post.categorySlug && p.id !== post.id)
    .slice(0, limit);
};
