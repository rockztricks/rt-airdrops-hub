const AIRTABLE_CONFIG = {
  baseId: import.meta.env.VITE_AIRTABLE_BASE_ID,
  tableName: import.meta.env.VITE_AIRTABLE_TABLE_NAME,
  apiKey: import.meta.env.VITE_AIRTABLE_API_KEY,
  apiUrl: 'https://api.airtable.com/v0'
};

export const AirtableService = {
  async fetchAirdrops(filters: { status?: string; category?: string; sortBy?: string } = {}) {
    const { status, category } = filters;

    let filterFormula = '';
    const conditions: string[] = [];

    if (status && status !== 'all') {
      conditions.push(`{Status} = '${status}'`);
    }
    if (category && category !== 'all') {
      conditions.push(`{Category} = '${category}'`);
    }

    if (conditions.length > 0) {
      filterFormula = `AND(${conditions.join(', ')})`;
    }

    const params = new URLSearchParams({
      view: 'Grid view',
      ...(filterFormula && { filterByFormula: filterFormula })
    });

    try {
      const response = await fetch(
        `${AIRTABLE_CONFIG.apiUrl}/${AIRTABLE_CONFIG.baseId}/${AIRTABLE_CONFIG.tableName}?${params}`,
        {
          headers: {
            'Authorization': `Bearer ${AIRTABLE_CONFIG.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (!response.ok) throw new Error('Failed to fetch airdrops');

      const data = await response.json();
      return data.records.map((record: { id: string; fields: Record<string, unknown> }) => ({
        id: record.id,
        ...record.fields
      }));
    } catch (error) {
      console.error('Airtable fetch error:', error);
      return [];
    }
  },

  async fetchSingleAirdrop(id: string) {
    try {
      const response = await fetch(
        `${AIRTABLE_CONFIG.apiUrl}/${AIRTABLE_CONFIG.baseId}/${AIRTABLE_CONFIG.tableName}/${id}`,
        {
          headers: {
            'Authorization': `Bearer ${AIRTABLE_CONFIG.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (!response.ok) throw new Error('Failed to fetch airdrop');

      const record = await response.json();
      return {
        id: record.id,
        ...record.fields
      };
    } catch (error) {
      console.error('Airtable fetch error:', error);
      return null;
    }
  }
};
