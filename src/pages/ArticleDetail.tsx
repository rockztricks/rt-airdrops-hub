import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect, lazy, Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import SEOHead from "@/components/SEOHead";
import BackToTop from "@/components/BackToTop";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import ArticleTableOfContents from "@/components/ArticleTableOfContents";
import ArticleEngagement from "@/components/ArticleEngagement";
import {
  fetchWordPressPostBySlug,
  fetchWordPressPosts,
  type WordPressPost,
  getFeaturedImage,
  getCategories,
  formatPostDate,
  getPlainExcerpt,
} from "@/lib/wordpress";
import { ArrowLeft, Calendar, Clock, User, Tag, ChevronRight, Home } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsMobile } from "@/hooks/use-mobile";

const FloatingParticles = lazy(() => import("@/components/FloatingParticles"));

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [post, setPost] = useState<WordPressPost | null>(null);
  const [related, setRelated] = useState<WordPressPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError(false);

    fetchWordPressPostBySlug(slug)
      .then((p) => {
        setPost(p);
        const catId = p._embedded?.["wp:term"]?.[0]?.[0]?.id;
        if (catId) {
          fetchWordPressPosts(1, 4, { categories: String(catId) })
            .then((d) => setRelated(d.posts.filter((r) => r.id !== p.id).slice(0, 3)))
            .catch(() => {});
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  // Derived data
  const image = post ? getFeaturedImage(post) : "";
  const categories = post ? getCategories(post) : [];
  const date = post ? formatPostDate(post.date) : "";
  const title = post
    ? post.title.rendered
        .replace(/&#8217;/g, "'")
        .replace(/&#8220;/g, '"')
        .replace(/&#8221;/g, '"')
        .replace(/&amp;/g, "&")
    : "";
  const authorName = post?._embedded?.author?.[0]?.name || "Anonymous";
  const authorAvatar = post?._embedded?.author?.[0]?.avatar_urls?.["96"] || "";
  const authorBio = post?._embedded?.author?.[0]?.description || "";
  const contentHtml = post?.content?.rendered || "";
  const contentText = contentHtml.replace(/<[^>]*>/g, "");
  const readTime = `${Math.ceil(contentText.trim().split(/\s+/).length / 200)} min read`;
  const tags = post?._embedded?.["wp:term"]?.[1] || [];

  // Loading skeleton
  if (loading) {
    return (
      <div className="min-h-screen bg-background relative">
        <SEOHead title="Loading... - RT Airdrops Blog" />
        <Suspense fallback={null}><FloatingParticles /></Suspense>
        <Header />
        <main className="pt-24 pb-20 relative z-10">
          <div className="container mx-auto px-4 max-w-4xl space-y-6">
            <Skeleton className="h-4 w-48 rounded bg-white/5" />
            <Skeleton className="h-64 md:h-96 w-full rounded-xl bg-white/5" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full bg-white/5" />
              <Skeleton className="h-6 w-20 rounded-full bg-white/5" />
            </div>
            <Skeleton className="h-10 w-full rounded bg-white/5" />
            <Skeleton className="h-5 w-2/3 rounded bg-white/5" />
            <div className="space-y-3 mt-8">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="h-4 w-full rounded bg-white/5" />
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Error / Not found
  if (error || !post) {
    return (
      <div className="min-h-screen bg-background relative">
        <SEOHead title="Article Not Found - RT Airdrops Blog" />
        <Suspense fallback={null}><FloatingParticles /></Suspense>
        <Header />
        <main className="pt-24 pb-20 relative z-10">
          <div className="container mx-auto px-4 text-center">
            <div className="text-7xl mb-6">📄</div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist or has been removed.</p>
            <Link to="/blog" className="glow-button inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      <SEOHead
        title={`${title} - RT Airdrops Blog`}
        description={getPlainExcerpt(post.excerpt.rendered).substring(0, 160)}
        image={image !== "/placeholder.svg" ? image : undefined}
        type="article"
        author={authorName}
      />
      <ReadingProgressBar />
      <Suspense fallback={null}><FloatingParticles /></Suspense>
      <Header />

      {/* Hero Image */}
      <div className="relative h-72 sm:h-80 md:h-[30rem] w-full mt-16 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
      </div>

      <main className="relative z-10 -mt-28 md:-mt-40 pb-16 md:pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors flex items-center gap-1"><Home className="w-3 h-3" /> Home</Link></li>
              <li><ChevronRight className="w-3 h-3" /></li>
              <li><Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link></li>
              <li><ChevronRight className="w-3 h-3" /></li>
              <li className="text-foreground/70 truncate max-w-[200px] sm:max-w-xs">{title}</li>
            </ol>
          </nav>

          {/* Category Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <span key={cat} className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full border border-primary/30">
                {cat}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight gradient-text mb-6">
            {title}
          </h1>

          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground mb-10 pb-8 border-b border-white/10">
            <span className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden flex-shrink-0">
                {authorAvatar ? (
                  <img src={authorAvatar} alt={authorName} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-3.5 h-3.5 text-white" />
                )}
              </div>
              {authorName}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> {date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {readTime}
            </span>
          </div>

          {/* Layout: TOC sidebar + Content */}
          <div className="flex gap-8 items-start">
            {/* TOC - Desktop sidebar */}
            {!isMobile && (
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <ArticleTableOfContents contentHtml={contentHtml} />
              </aside>
            )}

            {/* Main content column */}
            <div className="flex-1 min-w-0 max-w-3xl">
              {/* TOC - Mobile collapsible */}
              {isMobile && <ArticleTableOfContents contentHtml={contentHtml} />}

              {/* Article Content */}
              <div
                className="article-content article-drop-cap mb-12"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              {/* Tags */}
              {tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-10 pb-8 border-b border-white/10">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  {tags.map((tag: { id: number; name: string }) => (
                    <span key={tag.id} className="px-3 py-1 text-xs rounded-full bg-white/5 text-muted-foreground border border-white/10 hover:bg-white/10 transition-colors">
                      {tag.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Engagement Section */}
              <ArticleEngagement
                url={typeof window !== "undefined" ? window.location.href : ""}
                title={title}
                description={getPlainExcerpt(post.excerpt.rendered)}
                authorName={authorName}
                authorAvatar={authorAvatar}
                authorBio={authorBio}
              />
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="container mx-auto px-4 max-w-6xl mt-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              <span className="gradient-text">Related Articles</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {related.map((r) => (
                <ArticleCard key={r.id} post={r} onClick={() => navigate(`/${r.slug}`)} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default ArticleDetail;
