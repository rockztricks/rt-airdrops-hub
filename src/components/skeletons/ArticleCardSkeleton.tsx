const ArticleCardSkeleton = () => (
  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden animate-pulse">
    <div className="aspect-video bg-muted/30" />
    <div className="p-6 space-y-4">
      <div className="h-6 bg-muted/30 rounded-full w-24" />
      <div className="space-y-2">
        <div className="h-6 bg-muted/30 rounded-lg w-full" />
        <div className="h-6 bg-muted/30 rounded-lg w-4/5" />
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-muted/30 rounded w-full" />
        <div className="h-4 bg-muted/30 rounded w-full" />
        <div className="h-4 bg-muted/30 rounded w-3/4" />
      </div>
      <div className="flex justify-between items-center pt-4">
        <div className="h-4 bg-muted/30 rounded w-32" />
        <div className="h-4 bg-muted/30 rounded w-20" />
      </div>
      <div className="h-12 bg-muted/30 rounded-xl w-full" />
    </div>
  </div>
);

export default ArticleCardSkeleton;
