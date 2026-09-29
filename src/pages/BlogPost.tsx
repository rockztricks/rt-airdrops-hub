import { useParams, Link } from "react-router-dom";
import { useState, lazy, Suspense } from "react";
import BlogCard from "@/components/BlogCard";
import SEOHead from "@/components/SEOHead";
import BackToTop from "@/components/BackToTop";
import { useSinglePost } from "@/hooks/useBlogPosts";
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Eye, 
  Heart,
  Bookmark,
  Share2, 
  Twitter, 
  Facebook,
  Linkedin,
  Link as LinkIcon,
  Tag,
  Check,
  Loader2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

// Lazy load non-critical component
const FloatingParticles = lazy(() => import("@/components/DeferredFloatingParticles"));

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { post, relatedPosts, isLoading, error, isUsingWordPress } = useSinglePost(slug || "");
  
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(142);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  // ScrollToTop component handles scroll behavior globally

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post?.title || "")}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background relative">
        <SEOHead title="Loading... - RT Airdrops Blog" url={slug ? `/${slug}` : undefined} />
        <Suspense fallback={null}>
          <FloatingParticles />
        </Suspense>
        <header className="fixed top-0 left-0 right-0 z-50 h-16 glass-card border-t-0 border-l-0 border-r-0 rounded-none" role="banner">
          <div className="container mx-auto px-4 h-full flex items-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-2 -mx-2"
              aria-label="Go back to blog"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              Back to Blog
            </Link>
          </div>
        </header>
        <main className="pt-24 pb-20 relative z-10" role="main" aria-busy="true">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Loading article...</span>
            </div>
            <div className="max-w-4xl mx-auto mt-12 space-y-6">
              <Skeleton className="h-64 w-full rounded-lg bg-white/5" />
              <Skeleton className="h-8 w-32 rounded bg-white/5" />
              <Skeleton className="h-12 w-full rounded bg-white/5" />
              <Skeleton className="h-6 w-3/4 rounded bg-white/5" />
              <div className="space-y-4 mt-8">
                <Skeleton className="h-4 w-full rounded bg-white/5" />
                <Skeleton className="h-4 w-full rounded bg-white/5" />
                <Skeleton className="h-4 w-2/3 rounded bg-white/5" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Not found state
  if (!post) {
    return (
      <div className="min-h-screen bg-background relative">
        <SEOHead title="Article Not Found - RT Airdrops Blog" url={slug ? `/${slug}` : undefined} />
        <Suspense fallback={null}>
          <FloatingParticles />
        </Suspense>
        {/* Sticky Header */}
        <header className="fixed top-0 left-0 right-0 z-50 h-16 glass-card border-t-0 border-l-0 border-r-0 rounded-none" role="banner">
          <div className="container mx-auto px-4 h-full flex items-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-2 -mx-2"
              aria-label="Go back to blog"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              Back to Blog
            </Link>
          </div>
        </header>
        <main className="pt-24 pb-20 relative z-10" role="main">
          <div className="container mx-auto px-4 text-center">
            <div className="text-8xl mb-6" aria-hidden="true">📄</div>
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The article you're looking for doesn't exist or has been moved.
            </p>
            <Link to="/blog" className="glow-button inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Blog
            </Link>
          </div>
        </main>
      </div>
    );
  }

  // Check if featured image is a URL (WordPress) or emoji (mock data)
  const isImageUrl = post.featuredImage.startsWith("http");

  const renderContent = (content: string) => {
    return content
      .split("\n")
      .map((line, index) => {
        // H2 headings
        if (line.startsWith("## ")) {
          return (
            <h2 key={index} className="text-2xl md:text-3xl font-bold mt-12 mb-6 text-foreground">
              {line.replace("## ", "")}
            </h2>
          );
        }
        // H3 headings
        if (line.startsWith("### ")) {
          return (
            <h3 key={index} className="text-xl md:text-2xl font-semibold mt-8 mb-4 text-foreground">
              {line.replace("### ", "")}
            </h3>
          );
        }
        // Bold list items
        if (line.startsWith("- **")) {
          const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
          if (match) {
            return (
              <li key={index} className="ml-6 my-3 list-disc marker:text-primary">
                <strong className="text-foreground">{match[1]}:</strong>{" "}
                <span className="text-muted-foreground">{match[2]}</span>
              </li>
            );
          }
        }
        // Regular list items
        if (line.startsWith("- ")) {
          return (
            <li key={index} className="text-muted-foreground ml-6 my-2 list-disc marker:text-primary">
              {line.replace("- ", "")}
            </li>
          );
        }
        // Numbered list items
        if (line.match(/^\d+\./)) {
          return (
            <li key={index} className="text-muted-foreground ml-6 my-2 list-decimal marker:text-primary marker:font-semibold">
              {line.replace(/^\d+\.\s*/, "")}
            </li>
          );
        }
        // Empty lines
        if (line.trim() === "") {
          return null;
        }
        // Regular paragraphs
        return (
          <p key={index} className="text-muted-foreground my-4 leading-relaxed text-lg">
            {line}
          </p>
        );
      })
      .filter(Boolean);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <SEOHead 
        title={`${post.title} - RT Airdrops Blog`}
        description={post.excerpt}
        image={post.featuredImage.startsWith("http") ? post.featuredImage : undefined}
        type="article"
        author={post.author}
        url={`/${post.slug}`}
      />
      <Suspense fallback={null}>
        <FloatingParticles />
      </Suspense>
      
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 glass-card border-t-0 border-l-0 border-r-0 rounded-none" role="banner">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-2 -mx-2"
            aria-label="Go back to blog"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
            Back to Blog
          </Link>
          
          {/* Header Actions */}
          <div className="flex items-center gap-2" role="group" aria-label="Article actions">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isLiked
                  ? "bg-pink-500/20 text-pink-400 border border-pink-500/30"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
              aria-label={isLiked ? "Unlike article" : "Like article"}
              aria-pressed={isLiked}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} aria-hidden="true" />
              <span className="text-sm font-medium">{likeCount}</span>
            </button>
            
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`p-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isBookmarked
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
              aria-label={isBookmarked ? "Remove bookmark" : "Bookmark article"}
              aria-pressed={isBookmarked}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} aria-hidden="true" />
            </button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button 
                  className="p-2 rounded-full glass-card text-muted-foreground hover:text-foreground transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Share article"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-card border-white/10 min-w-[160px]">
                <DropdownMenuItem asChild>
                  <a 
                    href={shareLinks.facebook} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <Facebook className="w-4 h-4 text-blue-500" aria-hidden="true" />
                    Facebook
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a 
                    href={shareLinks.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <Twitter className="w-4 h-4 text-sky-400" aria-hidden="true" />
                    Twitter
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a 
                    href={shareLinks.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    LinkedIn
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleCopyLink} className="flex items-center gap-2 cursor-pointer">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <LinkIcon className="w-4 h-4" aria-hidden="true" />
                      Copy Link
                    </>
                  )}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Featured Image - Full Width Hero */}
      <div className="relative h-64 sm:h-80 md:h-96 w-full pt-16">
        {isImageUrl ? (
          <>
            <img 
              src={post.featuredImage} 
              alt={post.title}
              width={1200}
              height={630}
              style={{ aspectRatio: "1200 / 630" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-transparent" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/40 via-purple-600/40 to-pink-600/40 flex items-center justify-center">
              <span className="text-7xl sm:text-8xl md:text-9xl animate-float">{post.featuredImage}</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-transparent" />
          </>
        )}
      </div>

      {/* Error notice */}
      {error && (
        <div className="container mx-auto px-4 mt-4">
          <div className="max-w-4xl mx-auto p-3 glass-card border-yellow-500/30 bg-yellow-500/10">
            <p className="text-yellow-400 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* WordPress indicator */}
      {isUsingWordPress && (
        <div className="container mx-auto px-4 mt-4">
          <div className="max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs bg-emerald-500/20 text-emerald-400 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              From WordPress
            </span>
          </div>
        </div>
      )}

      <main className="relative z-10 -mt-24 md:-mt-32">
        <article className="container mx-auto px-4">
          {/* Post Header */}
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <span className="inline-block px-3 md:px-4 py-1 md:py-1.5 bg-primary/20 text-primary text-xs md:text-sm font-semibold rounded-full mb-4 md:mb-6 border border-primary/30">
              {post.category}
            </span>
            
            {/* Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight gradient-text">
              {post.title}
            </h1>

            {/* Author Info */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-6 md:mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-lg md:text-xl">
                  {post.authorAvatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm md:text-base">{post.author}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">Author</div>
                </div>
              </div>
              
              {/* Meta Info - Stacked on mobile */}
              <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  {post.readTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  {post.views} views
                </span>
                <span className="flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  {likeCount} likes
                </span>
              </div>
            </div>

            {/* Action Buttons (Mobile) */}
            <div className="flex items-center gap-2 sm:gap-3 mb-6 md:mb-8 md:hidden">
              <button
                onClick={handleLike}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[44px] rounded-lg transition-all duration-300 text-sm ${
                  isLiked
                    ? "bg-pink-500/20 text-pink-400 border border-pink-500/30"
                    : "glass-card text-muted-foreground hover:text-foreground"
                }`}
              >
                <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${isLiked ? "fill-current" : ""}`} />
                <span className="hidden xs:inline">Like</span>
              </button>
              
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[44px] rounded-lg transition-all duration-300 text-sm ${
                  isBookmarked
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "glass-card text-muted-foreground hover:text-foreground"
                }`}
              >
                <Bookmark className={`w-4 h-4 sm:w-5 sm:h-5 ${isBookmarked ? "fill-current" : ""}`} />
                <span className="hidden xs:inline">Save</span>
              </button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[44px] rounded-lg glass-card text-muted-foreground hover:text-foreground transition-all duration-300 text-sm">
                    <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="hidden xs:inline">Share</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="glass-card border-white/10 min-w-[160px]">
                  <DropdownMenuItem asChild>
                    <a 
                      href={shareLinks.facebook} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <Facebook className="w-4 h-4 text-blue-500" />
                      Facebook
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a 
                      href={shareLinks.twitter} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <Twitter className="w-4 h-4 text-sky-400" />
                      Twitter
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <a 
                      href={shareLinks.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <Linkedin className="w-4 h-4 text-blue-600" />
                      LinkedIn
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleCopyLink} className="flex items-center gap-2 cursor-pointer">
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <LinkIcon className="w-4 h-4" />
                        Copy Link
                      </>
                    )}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg max-w-none">
              {renderContent(post.content)}
            </div>

            {/* Tags Section */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-3">
                <Tag className="w-5 h-5 text-muted-foreground" />
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Author Bio Card */}
            <div className="mt-10 md:mt-12 glass-card p-4 sm:p-6 md:p-8">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-3xl sm:text-4xl shrink-0 overflow-hidden">
                  <img
                    src="https://unavatar.io/twitter/Rrick_Biswas"
                    alt="Rrick Biswas"
                    width={48}
                    height={48}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <a
                      href="https://twitter.com/Rrick_Biswas"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-lg md:text-xl font-bold text-foreground hover:text-primary transition-colors"
                    >
                      {post.author}
                      <Twitter className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs font-medium rounded-full">
                      Author
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">
                    Hi, I'm Rrick — I hunt down crypto airdrops, test DeFi protocols myself, and share what actually
                    works in Web3 so you never miss a high-value opportunity.
                  </p>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <button className="px-3 sm:px-4 py-2 min-h-[44px] bg-primary/20 text-primary rounded-lg text-sm font-medium hover:bg-primary/30 transition-colors">
                      Follow
                    </button>
                    <button className="px-3 sm:px-4 py-2 min-h-[44px] glass-card text-muted-foreground hover:text-foreground rounded-lg text-sm font-medium transition-colors">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Share Section */}
            <div className="mt-6 md:mt-8 p-4 sm:p-6 glass-card">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-base md:text-lg font-semibold text-foreground">Enjoyed this article? Share it!</span>
                <div className="flex items-center gap-2 sm:gap-3">
                  <a 
                    href={shareLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 min-w-[44px] min-h-[44px] glass-card flex items-center justify-center hover:bg-blue-500/20 hover:border-blue-500/30 transition-all duration-200 group rounded-lg"
                  >
                    <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-blue-400" />
                  </a>
                  <a 
                    href={shareLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 min-w-[44px] min-h-[44px] glass-card flex items-center justify-center hover:bg-sky-500/20 hover:border-sky-500/30 transition-all duration-200 group rounded-lg"
                  >
                    <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-sky-400" />
                  </a>
                  <a 
                    href={shareLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 min-w-[44px] min-h-[44px] glass-card flex items-center justify-center hover:bg-blue-600/20 hover:border-blue-600/30 transition-all duration-200 group rounded-lg"
                  >
                    <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-blue-500" />
                  </a>
                  <button
                    onClick={handleCopyLink}
                    aria-label="Copy link"
                    className="w-10 h-10 min-w-[44px] min-h-[44px] glass-card flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-200 group rounded-lg"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <LinkIcon className="w-5 h-5 text-muted-foreground group-hover:text-foreground" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="container mx-auto px-4 mt-16 md:mt-20 pb-16 md:pb-20">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 md:mb-8">
              Related <span className="gradient-text">Articles</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {relatedPosts.slice(0, 2).map((relatedPost) => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </main>
      <BackToTop />
    </div>
  );
};

export default BlogPost;
