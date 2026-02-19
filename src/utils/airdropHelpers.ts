import { AirtableAirdrop } from "@/hooks/useAirdrops";
import { Airdrop } from "@/components/AirdropCard";

export function mapStatus(status: string): 'live' | 'ending-soon' | 'new' | 'hot' {
  const statusMap: Record<string, 'live' | 'ending-soon' | 'new' | 'hot'> = {
    'active': 'live', 'upcoming': 'new', 'ending-soon': 'ending-soon', 'ended': 'live',
  };
  return statusMap[status] || 'live';
}

export function getEmojiForCategory(category: string): string {
  const emojiMap: Record<string, string> = {
    'Infrastructure': '🌐', 'DeFi': '💰', 'Layer 2': '⚡', 'Layer 1': '🔷',
    'NFT': '🎨', 'Gaming': '🎮', 'AI': '🧠', 'Other': '✨',
  };
  return emojiMap[category] || '🪂';
}

export function toCardAirdrop(a: AirtableAirdrop): Airdrop {
  return {
    id: a.id,
    name: a.name,
    subtitle: a.subtitle,
    image: typeof a.image === 'string' && a.image.startsWith('http') ? a.image : getEmojiForCategory(a.category),
    status: mapStatus(a.status),
    network: a.network,
    category: a.category,
    rating: Math.round(a.rating),
    reward: a.reward,
    participants: a.participants,
    timeRequired: a.timeRequired,
    featured: a.verified,
    taskLink: a.taskLink,
  };
}
