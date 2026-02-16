export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME = 'Airdrops' } = process.env;

  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    return res.status(500).json({ error: 'Airtable not configured on server' });
  }

  const { status, category, id } = req.query;

  try {
    // Single record fetch
    if (id) {
      const response = await fetch(
        `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}/${id}`,
        {
          headers: {
            'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (!response.ok) throw new Error(`Airtable error: ${response.status}`);

      const record = await response.json();
      return res.status(200).json({ record: { id: record.id, ...record.fields } });
    }

    // Multiple records fetch with optional filters
    const conditions = [];
    if (status && status !== 'all') {
      conditions.push(`{Status} = '${status}'`);
    }
    if (category && category !== 'all') {
      conditions.push(`{Category} = '${category}'`);
    }

    const params = new URLSearchParams({
      view: 'Grid view',
      ...(conditions.length > 0 && {
        filterByFormula: conditions.length === 1 ? conditions[0] : `AND(${conditions.join(', ')})`
      })
    });

    const response = await fetch(
      `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}?${params}`,
      {
        headers: {
          'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!response.ok) throw new Error(`Airtable error: ${response.status}`);

    const data = await response.json();
    const records = data.records.map(record => ({
      id: record.id,
      ...record.fields
    }));

    return res.status(200).json({ records });
  } catch (error) {
    console.error('Airtable API error:', error);
    return res.status(500).json({ error: 'Failed to fetch data from Airtable' });
  }
}
