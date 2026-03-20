import { useEffect } from "react";

interface SEOHeadProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  publishedTime?: string;
  author?: string;
}

const SEOHead = ({
  title = "RT Airdrops - Discover Free Crypto Token Airdrops",
  description = "Stay ahead with curated cryptocurrency airdrops. We verify opportunities so you can claim free tokens safely. Never miss another life-changing airdrop.",
  image = "https://lovable.dev/opengraph-image-p98pqg.png",
  url = typeof window !== "undefined" ? window.location.href : "",
  type = "website",
  publishedTime,
  author,
}: SEOHeadProps) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Helper to update or create meta tag
    const updateMeta = (property: string, content: string, isName = false) => {
      const attr = isName ? "name" : "property";
      let meta = document.querySelector(`meta[${attr}="${property}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attr, property);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    // Canonical URL
    const canonicalUrl = `https://airdrops.rockztricks.com${url || (typeof window !== "undefined" ? window.location.pathname : "")}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Standard meta tags
    updateMeta("description", description, true);

    // Open Graph tags
    updateMeta("og:title", title);
    updateMeta("og:description", description);
    updateMeta("og:image", image);
    updateMeta("og:url", canonicalUrl);
    updateMeta("og:type", type);

    // Twitter Card tags
    updateMeta("twitter:card", "summary_large_image", true);
    updateMeta("twitter:title", title, true);
    updateMeta("twitter:description", description, true);
    updateMeta("twitter:image", image, true);

    // Article-specific tags
    if (type === "article" && publishedTime) {
      updateMeta("article:published_time", publishedTime);
    }
    if (author) {
      updateMeta("article:author", author);
    }

    // Cleanup function to reset title when component unmounts
    return () => {
      document.title = "RT Airdrops - Discover Free Crypto Token Airdrops";
    };
  }, [title, description, image, url, type, publishedTime, author]);

  return null;
};

export default SEOHead;
