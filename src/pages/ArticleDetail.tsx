import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect, lazy, Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import SocialShare from "@/components/SocialShare";
import SEOHead from "@/components/SEOHead";
import BackToTop from "@/components/BackToTop";
import {
  fetchWordPressPostBySlug,
  fetchWordPressPosts,
  type WordPressPost,
  getFeaturedImage,
  getCategories,
  formatPostDate,
  getPlainExcerpt,
} from "@/lib/wordpress";
import { ArrowLeft, Calendar, Clock, User, Tag, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const FloatingParticles = lazy(() => import("@/components/FloatingParticles"));

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<WordPressPost | null>(null);
  const [related, setRelated] = useState<WordPressPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;
    console.log("[ArticleDetail] slug from useParams:", slug);
    console.log("[ArticleDetail] Fetching from:", `/api/wordpress/${slug}`);
    setLoading(true);
    setError(false);

    fetchWordPressPostBySlug(slug)
      .then((p) => {
        console.log("[ArticleDetail] Fetch SUCCESS. Post:", p);
        console.log("[ArticleDetail] Title:", p?.title?.rendered);
        console.log("[ArticleDetail] Content length:", p?.content?.rendered?.length);
        setPost(p);
        const catId = p._embedded?.["wp:term"]?.[0]?.[0]?.id;
        if (catId) {
          fetchWordPressPosts(1, 4, { categories: String(catId) })
            .then((d) => setRelated(d.posts.filter((r) => r.id !== p.id).slice(0, 3)))
            .catch(() => {});
        }
      })
      .catch((err) => {
        console.error("[ArticleDetail] Fetch FAILED:", err);
        setError(true);
      })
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
  const contentHtml = post?.content?.rendered || "";
  const contentText = contentHtml.replace(/<[^>]*>/g, "");
  const readTime = `${Math.ceil(contentText.trim().split(/\s+/).length / 200)} min read`;
  const tags = post?._embedded?.["wp:term"]?.[1] || [];

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-background relative">
        <SEOHead title="Loading... - RT Airdrops Blog" />
        <Suspense fallback={null}><FloatingParticles /></Suspense>
        <Header />
        <main className="pt-24 pb-20 relative z-10">
          <div className="container mx-auto px-4 max-w-4xl space-y-6">
            <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Link>
            <Skeleton className="h-64 md:h-96 w-full rounded-xl bg-white/5" />
            <Skeleton className="h-6 w-28 rounded bg-white/5" />
            <Skeleton className="h-10 w-full rounded bg-white/5" />
            <Skeleton className="h-5 w-2/3 rounded bg-white/5" />
            <div className="space-y-3 mt-8">
              {[...Array(5)].map((_, i) => (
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
      <Suspense fallback={null}><FloatingParticles /></Suspense>
      <Header />

      {/* Hero Image */}
      <div className="relative h-64 sm:h-80 md:h-[28rem] w-full mt-16">
        <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </div>

      <main className="relative z-10 -mt-24 md:-mt-32 pb-16 md:pb-20">
        <article className="container mx-auto px-4 max-w-4xl">
          {/* Back */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>

          {/* Category Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((cat) => (
              <span key={cat} className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full border border-primary/30">
                {cat}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight gradient-text mb-6">
            {title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-white/10">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" /> {authorName}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> {date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {readTime}
            </span>
          </div>

          {/* Content */}
          <div
            className="prose prose-invert prose-lg max-w-none
              prose-headings:text-foreground prose-headings:font-bold
              prose-p:text-muted-foreground prose-p:leading-relaxed
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground
              prose-ul:text-muted-foreground prose-ol:text-muted-foreground
              prose-li:marker:text-primary
              prose-img:rounded-xl prose-img:my-8
              prose-blockquote:border-primary/50 prose-blockquote:text-muted-foreground
              prose-code:text-primary prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-white/5 prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl
              mb-12"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-8 pb-8 border-b border-white/10">
              <Tag className="w-4 h-4 text-muted-foreground" />
              {tags.map((tag: { id: number; name: string }) => (
                <span key={tag.id} className="px-3 py-1 text-xs rounded-full bg-white/5 text-muted-foreground border border-white/10">
                  {tag.name}
                </span>
              ))}
            </div>
          )}

          {/* Share */}
          <div className="mb-12">
            <SocialShare url={window.location.href} title={title} description={getPlainExcerpt(post.excerpt.rendered)} />
          </div>
        </article>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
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
