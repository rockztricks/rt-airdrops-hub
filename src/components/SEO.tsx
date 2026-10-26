import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: "website" | "article";
  publishedDate?: string;
  author?: string;
  articleSchema?: Record<string, unknown>;
}

const SITE_NAME = "RT Airdrops";
const BASE_URL = "https://airdrops.rockztricks.com";
const DEFAULT_IMAGE = `${BASE_URL}/og-logo.png`;

const SEO = ({
  title,
  description,
  image,
  url,
  type = "website",
  publishedDate,
  author,
  articleSchema,
}: SEOProps) => {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const currentPath = typeof window !== "undefined" ? window.location.pathname : "/";
  const fullUrl = `${BASE_URL}${url || currentPath}`;
  const ogImage = image || DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content={SITE_NAME} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {type === "article" && publishedDate && (
        <meta property="article:published_time" content={publishedDate} />
      )}
      {type === "article" && author && (
        <meta property="article:author" content={author} />
      )}

      <link rel="canonical" href={fullUrl} />

      {articleSchema && (
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      )}
    </Helmet>
  );
};

export default SEO;
