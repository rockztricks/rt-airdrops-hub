const AirdropCardSkeleton = () => (
  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden animate-pulse">
    <div className="h-48 bg-muted/30" />
    <div className="p-6 space-y-4">
      <div className="h-6 bg-muted/30 rounded-lg w-3/4" />
      <div className="h-4 bg-muted/30 rounded w-1/2" />
      <div className="flex gap-2">
        <div className="h-6 bg-muted/30 rounded-full w-16" />
        <div className="h-6 bg-muted/30 rounded-full w-20" />
      </div>
      <div className="grid grid-cols-3 gap-4 pt-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 bg-muted/30 rounded w-full" />
            <div className="h-5 bg-muted/30 rounded w-3/4" />
          </div>
        ))}
      </div>
      <div className="flex gap-3 pt-4">
        <div className="h-10 bg-muted/30 rounded-lg flex-1" />
        <div className="h-10 bg-muted/30 rounded-lg flex-1" />
      </div>
    </div>
  </div>
);

export default AirdropCardSkeleton;
