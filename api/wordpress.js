export default async function handler(req, res) {
  const { page = 1, per_page = 10, categories, search } = req.query;

  const params = new URLSearchParams({
    page: String(page),
    per_page: String(per_page),
    _embed: 'true',
  });

  if (categories) params.set('categories', categories);
  if (search) params.set('search', search);

  const url = `https://wwp.rockztricks.com/wp-json/wp/v2/posts?${params}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(`WordPress API error: ${response.status} - ${errorText}`);
      return res.status(response.status).json({ error: `WordPress API returned ${response.status}` });
    }

    const posts = await response.json();
    const totalPages = response.headers.get('X-WP-TotalPages');
    const total = response.headers.get('X-WP-Total');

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
    const message = error.name === 'AbortError' ? 'WordPress API request timed out' : error.message;
    console.error(`WordPress fetch failed: ${message}`);
    res.status(502).json({ error: message });
  }
}
