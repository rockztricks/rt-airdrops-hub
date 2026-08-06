import { 
  type WordPressPost, 
  getFeaturedImage, 
  getFeaturedImageSrcSet,
  getCategories, 
  formatPostDate, 
  getPlainExcerpt,
  decodeHtml 
} from "@/lib/wordpress";

interface ArticleCardProps {
  post: WordPressPost;
  onClick?: () => void;
  index?: number;
}

const ArticleCard = ({ post, onClick, index = 0 }: ArticleCardProps) => {
  const image = getFeaturedImage(post);
  const srcSet = getFeaturedImageSrcSet(post);
  const categories = getCategories(post);
  const date = formatPostDate(post.date);
  const excerpt = getPlainExcerpt(post.excerpt.rendered);
  const title = decodeHtml(post.title.rendered);

  const authorName = post._embedded?.author?.[0]?.name || "Anonymous";
  const contentText = (post.content?.rendered || "").replace(/<[^>]*>/g, "");
  const readTime = `${Math.ceil(contentText.trim().split(/\s+/).length / 200)} min read`;

  return (
    <article
      onClick={onClick}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_-5px_rgba(232,71,76,0.15),0_8px_30px_-5px_rgba(155,39,175,0.15)] hover:border-white/20 cursor-pointer"
    >
      {/* Featured Image */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          srcSet={srcSet}
          sizes="(max-width: 767px) 300px, (max-width: 1023px) 768px, 743px"
          alt={title}
          width={743}
          height={372}
          loading={index < 3 ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Category Badge */}
        {categories[0] && (
          <span
            className="absolute top-3 left-3 rounded-full backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white"
            style={{
              backgroundColor: categories[0].toLowerCase().includes('free airdrop')
                ? 'hsl(0 79% 59% / 0.9)'
                : 'hsl(291 63% 42% / 0.9)',
            }}
          >
            {categories[0]}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="text-base font-bold leading-snug text-foreground line-clamp-2">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-3">
          {excerpt}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-white/10 text-xs text-muted-foreground">
          <span className="truncate max-w-[40%]">{authorName}</span>
          <span>{date}</span>
          <span>{readTime}</span>
        </div>

        {/* Read More */}
        <button className="w-full mt-1 py-2 rounded-lg text-sm font-medium text-white opacity-90 transition-opacity duration-200 group-hover:opacity-100" style={{ background: 'linear-gradient(to right, hsl(0 79% 59%), hsl(291 63% 42%))' }}>
          Read More
        </button>
      </div>
    </article>
  );
};

export default ArticleCard;
