import { useState } from "react";
import { Twitter, Facebook, Linkedin, Link2, Check, Share2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface SocialShareProps {
  url: string;
  title: string;
  description?: string;
}

const SocialShare = ({ url, title, description }: SocialShareProps) => {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description || "");

  const shareLinks = [
    {
      name: "Twitter",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      color: "hover:bg-[#1DA1F2]/20 hover:text-[#1DA1F2]",
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      color: "hover:bg-[#1877F2]/20 hover:text-[#1877F2]",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      color: "hover:bg-[#0A66C2]/20 hover:text-[#0A66C2]",
    },
  ];

  // WhatsApp share (mobile-friendly)
  const whatsAppUrl = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "The link has been copied to your clipboard.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Failed to copy",
        description: "Please copy the link manually.",
        variant: "destructive",
      });
    }
  };

  const handleShare = (shareUrl: string) => {
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=400");
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground mr-1 hidden sm:inline">Share:</span>
      
      {shareLinks.map((link) => (
        <button
          key={link.name}
          onClick={() => handleShare(link.url)}
          className={`w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 text-muted-foreground transition-colors ${link.color} focus:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
          aria-label={`Share on ${link.name}`}
        >
          <link.icon className="w-4 h-4" aria-hidden="true" />
        </button>
      ))}

      {/* WhatsApp - visible on mobile */}
      <button
        onClick={() => handleShare(whatsAppUrl)}
        className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 text-muted-foreground transition-colors hover:bg-[#25D366]/20 hover:text-[#25D366] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:hidden"
        aria-label="Share on WhatsApp"
      >
        <Share2 className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Copy Link */}
      <button
        onClick={copyToClipboard}
        className={`w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          copied 
            ? "bg-emerald-500/20 text-emerald-400" 
            : "text-muted-foreground hover:bg-white/10 hover:text-foreground"
        }`}
        aria-label={copied ? "Link copied" : "Copy link"}
      >
        {copied ? (
          <Check className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Link2 className="w-4 h-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
};

export default SocialShare;
