// Airtable configuration - environment variables are injected at build time
export const AIRTABLE_CONFIG = {
  apiKey: import.meta.env.VITE_AIRTABLE_API_KEY as string | undefined,
  baseId: import.meta.env.VITE_AIRTABLE_BASE_ID as string | undefined,
  tableName: (import.meta.env.VITE_AIRTABLE_TABLE_NAME as string) || 'Airdrops'
};

export const isAirtableConfigured = (): boolean => {
  return Boolean(AIRTABLE_CONFIG.apiKey && AIRTABLE_CONFIG.baseId);
};

// Validation with helpful error message
if (!AIRTABLE_CONFIG.apiKey || !AIRTABLE_CONFIG.baseId) {
  console.warn(
    '⚠️ Missing Airtable configuration.\n\n' +
    'To connect to Airtable, please set these environment variables:\n' +
    '  - VITE_AIRTABLE_API_KEY: Your Airtable API key\n' +
    '  - VITE_AIRTABLE_BASE_ID: Your Airtable base ID\n' +
    '  - VITE_AIRTABLE_TABLE_NAME: (optional) Table name, defaults to "Airdrops"\n\n' +
    'The app will use mock data until configured.'
  );
}
