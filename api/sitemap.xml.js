export default async function handler(req, res) {
  try {
    const postsRes = await fetch(
      'https://airdrops.rockztricks.com/wp-json/wp/v2/posts?per_page=100&_fields=slug,modified'
    );

    if (!postsRes.ok) {
      throw new Error('Failed to fetch posts');
    }

    const posts = await postsRes.json();

    const postUrls = posts.map(post => `
  <url>
    <loc>https://rt-airdrops-hub.vercel.app/${post.slug}</loc>
    <lastmod>${post.modified}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('');

    const staticPages = `
  <url>
    <loc>https://rt-airdrops-hub.vercel.app/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://rt-airdrops-hub.vercel.app/airdrops</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rt-airdrops-hub.vercel.app/blog</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rt-airdrops-hub.vercel.app/bookmarks</loc>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>`;

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages}
${postUrls}
</urlset>`;

    res.setHeader('Content-Type', 'text/xml; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate');
    res.status(200).send(sitemap);
  } catch (error) {
    console.error('Sitemap generation error:', error);
    res.status(500).send('Error generating sitemap');
  }
}
