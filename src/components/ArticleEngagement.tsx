import { useState } from "react";
import { ThumbsUp, ThumbsDown, Mail, User } from "lucide-react";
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
          {authorAvatar ? (
            <img src={authorAvatar} alt={authorName} className="w-full h-full object-cover" />
          ) : (
            <User className="w-6 h-6 text-white" />
          )}
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Written by</p>
          <h3 className="font-bold text-foreground text-lg">{authorName}</h3>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {authorBio || "Crypto researcher and writer covering airdrops, DeFi protocols, and Web3 opportunities."}
          </p>
        </div>
      </div>

      {/* Inline Newsletter */}
      <div className="relative overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20" />
        <div className="relative p-8 text-center border border-white/10 rounded-2xl">
          <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="text-lg font-bold text-foreground mb-2">Get Crypto Airdrop Alerts</h3>
          <p className="text-sm text-muted-foreground mb-5">Join 50,000+ readers getting exclusive airdrop alerts every week.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // placeholder
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
            />
            <button
              type="submit"
              className="glow-button px-6 py-3 text-sm whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ArticleEngagement;
