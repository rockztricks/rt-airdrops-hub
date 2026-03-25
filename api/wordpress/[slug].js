export default async function handler(req, res) {
  const { slug } = req.query;

  const wpUrl = `https://wwp.rockztricks.com/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed=true`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(wpUrl, { signal: controller.signal });
    clearTimeout(timeout);

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(`WordPress API error for slug "${slug}": ${response.status} - ${errorText}`);
      return res.status(response.status).json({ error: `WordPress API returned ${response.status}`, slug });
    }

    const posts = await response.json();

    if (posts.length === 0) {
      return res.status(404).json({ error: 'Article not found', slug });
    }

    res.status(200).json({ post: posts[0] });
  } catch (error) {
    const message = error.name === 'AbortError' ? 'WordPress API request timed out' : error.message;
    console.error(`WordPress fetch failed for slug "${slug}": ${message}`);
    res.status(502).json({ error: message, slug });
  }
}
