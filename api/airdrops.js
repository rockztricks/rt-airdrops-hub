export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_NAME = 'Airdrops' } = process.env;
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    return res.status(500).json({ error: 'Airtable not configured on server' });
  }

  const { status, category } = req.query;
  const conditions = [];
  if (status && status !== 'all') conditions.push(`{Status} = '${status}'`);
  if (category && category !== 'all') conditions.push(`{Category} = '${category}'`);

  const filterFormula = conditions.length > 0 ? `AND(${conditions.join(', ')})` : '';
  const params = new URLSearchParams({ view: 'Grid view' });
  if (filterFormula) params.set('filterByFormula', filterFormula);

  const BASE_URL = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}`;

  try {
    const response = await fetch(`${BASE_URL}?${params}`, {
      headers: { Authorization: `Bearer ${AIRTABLE_API_KEY}` }
    });

    if (!response.ok) throw new Error(`Airtable error: ${response.status}`);

    const data = await response.json();
    const airdrops = data.records.map(r => ({ id: r.id, ...r.fields }));
    res.status(200).json({ airdrops });
  } catch (error) {
    console.error('Airtable API error:', error);
    res.status(500).json({ error: 'Failed to fetch airdrops' });
  }
}
