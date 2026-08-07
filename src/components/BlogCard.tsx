import { Link } from "react-router-dom";
import { Calendar, Clock, Eye, Bookmark } from "lucide-react";
import { memo, useState } from "react";
import { BlogPost } from "@/data/blogPosts";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

const BlogCard = ({ post, index = 0 }: BlogCardProps) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [justBookmarked, setJustBookmarked] = useState(false);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    if (!isBookmarked) {
      setJustBookmarked(true);
      setTimeout(() => setJustBookmarked(false), 300);
    }
  };

  return (
    <Link to={`/${post.slug}`} className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg">
      <article 
        className="glass-card-hover card-premium overflow-hidden h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_-5px_rgba(232,71,76,0.15),0_8px_30px_-5px_rgba(155,39,175,0.15)] hover:border-white/20 animate-fade-in-up opacity-0"
        style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
        aria-label={`${post.title} - ${post.category}`}
      >
        {/* Featured Image */}
        <div className="relative h-48 overflow-hidden">
          {post.featuredImage.startsWith("http") ? (
            <img 
              src={post.featuredImage} 
              srcSet={post.featuredImageSrcSet}
              sizes="(max-width: 767px) 300px, (max-width: 1023px) 768px, 743px"
              alt=""
              width={743}
              height={372}
              loading={index < 3 ? "eager" : "lazy"}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-pink-600/30 flex items-center justify-center text-6xl transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
              {post.featuredImage}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" aria-hidden="true" />

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1.5 bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-semibold rounded-full">
              {post.category}
            </span>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={handleBookmark}
            aria-label={isBookmarked ? `Remove ${post.title} from bookmarks` : `Bookmark ${post.title}`}
            aria-pressed={isBookmarked}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              isBookmarked
                ? "bg-primary text-primary-foreground"
                : "bg-black/40 backdrop-blur-sm text-white/70 hover:text-white hover:bg-black/60"
            } ${justBookmarked ? 'animate-bookmark-pop' : ''}`}
          >
            <Bookmark className={`w-4 h-4 transition-all duration-300 ${isBookmarked ? "fill-current" : ""}`} aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          {/* Title */}
          <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">
            {post.excerpt}
          </p>

          {/* Author & Meta */}
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-sm">
                {post.authorAvatar}
              </div>
              <span className="text-sm text-muted-foreground">{post.author}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Views */}
          <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
            <Eye className="w-3 h-3" aria-hidden="true" />
            <span>{post.views} views</span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default memo(BlogCard);
