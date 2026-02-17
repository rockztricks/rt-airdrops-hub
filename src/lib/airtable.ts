export async function fetchAirdrops(filters: { status?: string; category?: string } = {}) {
  const params = new URLSearchParams();
  if (filters.status && filters.status !== 'all') params.set('status', filters.status);
  if (filters.category && filters.category !== 'all') params.set('category', filters.category);

  const res = await fetch(`/api/airdrops?${params}`);
  if (!res.ok) throw new Error('Failed to fetch airdrops');
  const data = await res.json();
  return data.airdrops;
}

export async function fetchAirdropById(id: string) {
  const res = await fetch(`/api/airdrops/${id}`);
  if (!res.ok) throw new Error('Failed to fetch airdrop');
  return await res.json();
}
