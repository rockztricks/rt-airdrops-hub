import Airtable from 'airtable';

const AIRTABLE_API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID;
const AIRTABLE_TABLE_NAME = 'Airdrops';

export interface AirtableAirdrop {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  status: 'active' | 'upcoming' | 'ending-soon' | 'ended';
  network: string;
  category: string;
  rating: number;
  reward: string;
  participants: string;
  timeRequired: string;
  verified: boolean;
  description?: string;
  requirements?: string[];
  externalLink?: string;
  blogPostLink?: string;
  views?: number;
  dateAdded?: string;
}

let base: Airtable.Base | null = null;

const getBase = () => {
  if (!base && AIRTABLE_API_KEY && AIRTABLE_BASE_ID) {
    base = new Airtable({ apiKey: AIRTABLE_API_KEY }).base(AIRTABLE_BASE_ID);
  }
  return base;
};

export const isAirtableConfigured = (): boolean => {
  return Boolean(AIRTABLE_API_KEY && AIRTABLE_BASE_ID);
};

export const fetchAirdrops = async (): Promise<AirtableAirdrop[]> => {
  const airtableBase = getBase();
  
  if (!airtableBase) {
    throw new Error('Airtable is not configured. Please set VITE_AIRTABLE_API_KEY and VITE_AIRTABLE_BASE_ID.');
  }

  try {
    const records = await airtableBase(AIRTABLE_TABLE_NAME)
      .select({
        filterByFormula: '{Active} = 1',
        sort: [{ field: 'Date Added', direction: 'desc' }]
      })
      .all();

    return records.map(record => {
      const statusRaw = (record.get('Status') as string)?.toLowerCase().replace(' ', '-') || 'active';
      const status = ['active', 'upcoming', 'ending-soon', 'ended'].includes(statusRaw) 
        ? statusRaw as AirtableAirdrop['status']
        : 'active';

      const featuredImageField = record.get('Featured Image');
      const featuredImage = Array.isArray(featuredImageField) 
        ? (featuredImageField as unknown as Array<{ url: string }>)
        : undefined;
      const requirements = record.get('Requirements') as string | undefined;

      return {
        id: record.id,
        name: (record.get('Title') as string) || 'Unknown Airdrop',
        subtitle: (record.get('Subtitle') as string) || '',
        image: featuredImage?.[0]?.url || '/placeholder.svg',
        status,
        network: (record.get('Network') as string) || 'Unknown',
        category: (record.get('Category') as string) || 'Other',
        rating: (record.get('Rating') as number) || 4.5,
        reward: (record.get('Reward') as string) || 'TBA',
        participants: (record.get('Participants') as string) || '0',
        timeRequired: (record.get('Completion Time') as string) || '5 min',
        verified: (record.get('Verified') as boolean) || false,
        description: record.get('Description') as string | undefined,
        requirements: requirements?.split('\n') || [],
        externalLink: record.get('External Link') as string | undefined,
        blogPostLink: record.get('Blog Post Link') as string | undefined,
        views: (record.get('Views') as number) || 0,
        dateAdded: record.get('Date Added') as string | undefined,
      };
    });
  } catch (error) {
    console.error('Airtable fetch error:', error);
    throw error;
  }
};
