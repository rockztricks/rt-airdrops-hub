export default async function handler(req, res) {
  const { slug } = req.query;

  console.log('[WP Slug API] Received slug:', slug);
  const wpUrl = `https://airdrops.rockztricks.com/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=true`;
  console.log('[WP Slug API] Fetching:', wpUrl);

  try {
    const response = await fetch(wpUrl);
    console.log('[WP Slug API] WP response status:', response.status);

    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const posts = await response.json();
    console.log('[WP Slug API] Posts returned:', posts.length);
    if (posts[0]) {
      console.log('[WP Slug API] First post title:', posts[0].title?.rendered);
    }

    if (posts.length === 0) {
      return res.status(404).json({ error: 'Article not found', slug });
    }

    res.status(200).json({ post: posts[0] });
  } catch (error) {
    console.error('[WP Slug API] Error:', error);
    res.status(500).json({ error: 'Failed to fetch article', slug, message: error.message });
  }
}
