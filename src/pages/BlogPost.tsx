import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getPostBySlug, getPostContent, blogPosts } from "@/data/blogPosts";
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Send } from "lucide-react";
import BlogCard from "@/components/BlogCard";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug || "");
  const content = getPostContent(slug || "");

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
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

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20">
        <article className="container mx-auto px-4">
          {/* Back Link */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {/* Header */}
          <div className="max-w-3xl mx-auto mb-12">
            <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-semibold rounded-full">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold mt-4 mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-lg">
                  {post.author.avatar}
                </div>
                <span>{post.author.name}</span>
              </div>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 flex items-center justify-center text-8xl glass-card">
              {post.image}
            </div>
          </div>

          {/* Content */}
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-invert prose-lg max-w-none">
              <div
                className="text-foreground/90 leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{
                  __html: content
                    .split("\n")
                    .map((line) => {
                      if (line.startsWith("## ")) {
                        return `<h2 class="text-2xl font-bold mt-10 mb-4 gradient-text">${line.replace("## ", "")}</h2>`;
                      }
                      if (line.startsWith("### ")) {
                        return `<h3 class="text-xl font-semibold mt-8 mb-3 text-foreground">${line.replace("### ", "")}</h3>`;
                      }
                      if (line.startsWith("- **")) {
                        const match = line.match(/- \*\*(.+?)\*\*: (.+)/);
                        if (match) {
                          return `<p class="pl-4 border-l-2 border-primary/50 my-2"><strong class="text-foreground">${match[1]}:</strong> <span class="text-muted-foreground">${match[2]}</span></p>`;
                        }
                      }
                      if (line.startsWith("- ")) {
                        return `<li class="text-muted-foreground ml-4">${line.replace("- ", "")}</li>`;
                      }
                      if (line.match(/^\d+\./)) {
                        return `<li class="text-muted-foreground ml-4 list-decimal">${line.replace(/^\d+\.\s*/, "")}</li>`;
                      }
                      if (line.trim() === "") {
                        return "";
                      }
                      return `<p class="text-muted-foreground">${line}</p>`;
                    })
                    .join(""),
                }}
              />
            </div>

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <span className="text-lg font-semibold">Share this article</span>
                <div className="flex items-center gap-3">
                  <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Send className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 glass-card flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        <section className="container mx-auto px-4 mt-20">
          <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost) => (
              <BlogCard key={relatedPost.id} post={relatedPost} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
