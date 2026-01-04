import { useState, useEffect } from "react";
import { blogPosts as mockPosts, type BlogPost } from "@/data/blogPosts";
import { 
  fetchWordPressPosts, 
  fetchWordPressPost, 
  isWordPressEnabled 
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

      if (isWordPressEnabled()) {
        try {
          const wpPosts = await fetchWordPressPosts();
          
          if (wpPosts.length > 0) {
            setPosts(wpPosts);
            setIsUsingWordPress(true);
          } else {
            // Fallback to mock data if WordPress returns empty
            console.log("WordPress returned no posts, using mock data");
            setPosts(mockPosts);
            setIsUsingWordPress(false);
          }
        } catch (err) {
          console.error("WordPress fetch failed, using mock data:", err);
          setError("Failed to fetch from WordPress, showing cached content");
          setPosts(mockPosts);
          setIsUsingWordPress(false);
        }
      } else {
        // Use mock data when WordPress is not configured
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

      if (isWordPressEnabled()) {
        try {
          const wpPost = await fetchWordPressPost(slug);
          
          if (wpPost) {
            setPost(wpPost);
            setIsUsingWordPress(true);

            // Fetch related posts (same category)
            const allPosts = await fetchWordPressPosts();
            const related = allPosts
              .filter(p => p.categorySlug === wpPost.categorySlug && p.id !== wpPost.id)
              .slice(0, 4);
            setRelatedPosts(related);
          } else {
            // Try mock data
            const mockPost = mockPosts.find(p => p.slug === slug);
            if (mockPost) {
              setPost(mockPost);
              const related = mockPosts
                .filter(p => p.categorySlug === mockPost.categorySlug && p.id !== mockPost.id)
                .slice(0, 4);
              setRelatedPosts(related);
            }
            setIsUsingWordPress(false);
          }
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
      } else {
        // Use mock data
        const mockPost = mockPosts.find(p => p.slug === slug);
        if (mockPost) {
          setPost(mockPost);
          const related = mockPosts
            .filter(p => p.categorySlug === mockPost.categorySlug && p.id !== mockPost.id)
            .slice(0, 4);
          setRelatedPosts(related);
        }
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
