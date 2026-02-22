export default async function handler(req, res) {
  const { page = 1, per_page = 10, categories, search } = req.query;

  const params = new URLSearchParams({
    page: String(page),
    per_page: String(per_page),
    _embed: 'true',
  });

  if (categories) params.set('categories', categories);
  if (search) params.set('search', search);

  try {
    const response = await fetch(
      `https://airdrops.rockztricks.com/wp-json/wp/v2/posts?${params}`
    );

    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const posts = await response.json();
    const totalPages = response.headers.get('X-WP-TotalPages');
    const total = response.headers.get('X-WP-Total');

    console.log('[WP Debug] Posts count:', posts.length);
    if (posts[0]) {
      console.log('[WP Debug] First post title:', posts[0].title?.rendered);
      console.log('[WP Debug] First post excerpt length:', posts[0].excerpt?.rendered?.length);
      console.log('[WP Debug] First post content length:', posts[0].content?.rendered?.length);
    }

    res.status(200).json({
      posts,
      pagination: {
        page: Number(page),
        per_page: Number(per_page),
        total: Number(total),
        totalPages: Number(totalPages),
      }
    });
  } catch (error) {
    console.error('WordPress API error:', error);
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
}
