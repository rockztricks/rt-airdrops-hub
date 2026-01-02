import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingParticles from "@/components/FloatingParticles";
import BlogCard from "@/components/BlogCard";
import { getPostBySlug, getRelatedPosts } from "@/data/blogPosts";
import { ArrowLeft, Calendar, Clock, Eye, Share2, Twitter, Send, Tag } from "lucide-react";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug || "");
  const relatedPosts = getRelatedPosts(slug || "", 3);

  if (!post) {
    return (
      <div className="min-h-screen bg-background relative">
        <FloatingParticles />
        <Header />
        <main className="pt-24 pb-20 relative z-10">
          <div className="container mx-auto px-4 text-center">
            <div className="text-8xl mb-6">📄</div>
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The article you're looking for doesn't exist or has been moved.
            </p>
            <Link to="/blog" className="glow-button inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const renderContent = (content: string) => {
    return content
      .split("\n")
      .map((line, index) => {
        if (line.startsWith("## ")) {
          return (
            <h2 key={index} className="text-2xl md:text-3xl font-bold mt-10 mb-4 gradient-text">
              {line.replace("## ", "")}
            </h2>
          );
        }
        if (line.startsWith("### ")) {
          return (
            <h3 key={index} className="text-xl font-semibold mt-8 mb-3 text-foreground">
              {line.replace("### ", "")}
            </h3>
          );
        }
        if (line.startsWith("- **")) {
          const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
          if (match) {
            return (
              <p key={index} className="pl-4 border-l-2 border-primary/50 my-2">
                <strong className="text-foreground">{match[1]}:</strong>{" "}
                <span className="text-muted-foreground">{match[2]}</span>
              </p>
            );
          }
        }
        if (line.startsWith("- ")) {
          return (
            <li key={index} className="text-muted-foreground ml-6 my-1 list-disc">
              {line.replace("- ", "")}
            </li>
          );
        }
        if (line.match(/^\d+\./)) {
          return (
            <li key={index} className="text-muted-foreground ml-6 my-1 list-decimal">
              {line.replace(/^\d+\.\s*/, "")}
            </li>
          );
        }
        if (line.trim() === "") {
          return null;
        }
        return (
          <p key={index} className="text-muted-foreground my-4 leading-relaxed">
            {line}
          </p>
        );
      })
      .filter(Boolean);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <FloatingParticles />
      <Header />
      <main className="pt-24 pb-20 relative z-10">
        <article className="container mx-auto px-4">
          {/* Back Link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>

          {/* Header */}
          <div className="max-w-4xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary text-sm font-semibold rounded-full mb-6">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-xl">
                  {post.authorAvatar}
                </div>
                <div>
                  <div className="font-medium text-foreground">{post.author}</div>
                  <div className="text-sm">Author</div>
                </div>
              </div>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-4 h-4" />
                {post.views} views
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-muted-foreground" />
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white/5 rounded-full text-xs text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Featured Image */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-pink-600/30 flex items-center justify-center text-8xl glass-card overflow-hidden">
              <span className="animate-float">{post.featuredImage}</span>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-invert prose-lg max-w-none">
              {renderContent(post.content)}
            </div>

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <span className="text-lg font-semibold">Share this article</span>
                <div className="flex items-center gap-3">
                  <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 group">
                    <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-foreground" />
                  </button>
                  <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 group">
                    <Send className="w-5 h-5 text-muted-foreground group-hover:text-foreground" />
                  </button>
                  <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200 group">
                    <Share2 className="w-5 h-5 text-muted-foreground group-hover:text-foreground" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="container mx-auto px-4 mt-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              Related <span className="gradient-text">Articles</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
