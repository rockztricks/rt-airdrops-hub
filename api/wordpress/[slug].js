export default async function handler(req, res) {
  const { slug } = req.query;

  try {
    const response = await fetch(
      `https://airdrops.rockztricks.com/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=true`
    );

    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const posts = await response.json();

    if (posts.length === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.status(200).json({ post: posts[0] });
  } catch (error) {
    console.error('WordPress API error:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
}
