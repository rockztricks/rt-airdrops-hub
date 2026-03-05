export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const { q } = req.query;

  if (!q || q.length < 2) {
    return res.status(400).json({ error: 'Query too short' });
  }

  const { AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME = 'Airdrops' } = process.env;

  try {
    const query = q.toLowerCase();
    const results = [];

    // Search Airtable airdrops
    if (AIRTABLE_API_KEY && AIRTABLE_BASE_ID) {
      const airtableRes = await fetch(
        `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}?view=Grid%20view`,
        {
          headers: {
            'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
          }
        }
      );
      const airtableData = await airtableRes.json();

      airtableData.records?.forEach(record => {
        const name = record.fields.Name || '';
        const subtitle = record.fields.Subtitle || '';
        const description = record.fields.Description || '';

        if (
          name.toLowerCase().includes(query) ||
          subtitle.toLowerCase().includes(query) ||
          description.toLowerCase().includes(query)
        ) {
          results.push({
            id: record.id,
            type: 'airdrop',
            title: name,
            subtitle: subtitle,
            image: record.fields['Featured Image'] || record.fields.Logo?.[0]?.url,
            url: `/airdrops#${record.id}`,
            category: record.fields.Category,
          });
        }
      });
    }

    // Search WordPress articles
    const wpRes = await fetch(
      `https://airdrops.rockztricks.com/wp-json/wp/v2/posts?search=${encodeURIComponent(q)}&per_page=10&_embed=true`
    );
    const wpData = await wpRes.json();

    if (Array.isArray(wpData)) {
      wpData.forEach(post => {
        results.push({
          id: post.id.toString(),
          type: 'article',
          title: post.title.rendered.replace(/&#8211;/g, '—').replace(/&#8217;/g, "'"),
          excerpt: post.excerpt.rendered.replace(/<[^>]*>/g, '').substring(0, 150),
          image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url,
          url: `/${post.slug}`,
          category: post._embedded?.['wp:term']?.[0]?.[0]?.name,
        });
      });
    }

    res.status(200).json({ results, count: results.length });

  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
}
