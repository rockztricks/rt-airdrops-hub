export const AirtableService = {
  async fetchAirdrops(filters: { status?: string; category?: string } = {}) {
    const params = new URLSearchParams();

    if (filters.status && filters.status !== 'all') {
      params.set('status', filters.status);
    }
    if (filters.category && filters.category !== 'all') {
      params.set('category', filters.category);
    }

    try {
      const response = await fetch(`/api/airtable?${params}`);
      if (!response.ok) throw new Error('Failed to fetch airdrops');

      const data = await response.json();
      return data.records || [];
    } catch (error) {
      console.error('Airtable fetch error:', error);
      return [];
    }
  },

  async fetchSingleAirdrop(id: string) {
    try {
      const response = await fetch(`/api/airtable?id=${encodeURIComponent(id)}`);
      if (!response.ok) throw new Error('Failed to fetch airdrop');

      const data = await response.json();
      return data.record || null;
    } catch (error) {
      console.error('Airtable fetch error:', error);
      return null;
    }
  }
};
