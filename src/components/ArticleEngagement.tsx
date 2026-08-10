import { useState } from "react";
import { ThumbsUp, ThumbsDown, Twitter } from "lucide-react";
import SocialShare from "./SocialShare";

interface Props {
  url: string;
  title: string;
  description: string;
  authorName: string;
  authorAvatar?: string;
  authorBio?: string;
}

const ArticleEngagement = ({ url, title, description, authorName, authorAvatar, authorBio }: Props) => {
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);

  return (
    <div className="space-y-10">
      {/* Share Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 glass-card">
        <span className="text-sm font-semibold text-foreground">Enjoyed this article? Share it!</span>
        <SocialShare url={url} title={title} description={description} />
      </div>

      {/* Was this helpful? */}
      <div className="text-center p-6 glass-card">
        <p className="text-sm font-semibold text-foreground mb-4">Was this article helpful?</p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setFeedback("up")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              feedback === "up"
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground border border-white/10"
            }`}
          >
            <ThumbsUp className="w-4 h-4" /> Yes
          </button>
          <button
            onClick={() => setFeedback("down")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              feedback === "down"
                ? "bg-red-500/20 text-red-400 border border-red-500/30"
                : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground border border-white/10"
            }`}
          >
            <ThumbsDown className="w-4 h-4" /> No
          </button>
        </div>
        {feedback && (
          <p className="text-xs text-muted-foreground mt-3 animate-fade-in-up">
            {feedback === "up" ? "Thanks for the feedback! 🎉" : "Thanks! We'll work to improve. 💪"}
          </p>
        )}
      </div>

      {/* Author Bio */}
      <div className="flex items-start gap-4 p-6 glass-card">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 overflow-hidden">
          <img
            src={authorAvatar || "https://unavatar.io/twitter/Rrick_Biswas"}
            alt="Rrick Biswas"
            width={48}
            height={48}
            loading="lazy"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Written by</p>
          <a
            href="https://twitter.com/Rrick_Biswas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-foreground text-lg hover:text-primary transition-colors"
          >
            {authorName}
            <Twitter className="w-4 h-4" aria-hidden="true" />
          </a>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {authorBio || "Hi, I'm Rrick — I hunt down crypto airdrops, test DeFi protocols myself, and share what actually works in Web3."}
          </p>
        </div>
      </div>


    </div>
  );
};

export default ArticleEngagement;
