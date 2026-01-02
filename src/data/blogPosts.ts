import { BlogPost } from "@/components/BlogCard";

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "complete-guide-crypto-airdrops-2024",
    title: "The Complete Guide to Crypto Airdrops in 2024",
    excerpt: "Learn everything you need to know about finding, qualifying for, and claiming cryptocurrency airdrops safely.",
    image: "📚",
    category: "Guide",
    date: "Dec 28, 2024",
    readTime: "8 min read",
    author: {
      name: "Alex Chen",
      avatar: "👨‍💻",
    },
  },
  {
    id: "2",
    slug: "layerzero-airdrop-strategy",
    title: "LayerZero Airdrop: Complete Strategy Guide",
    excerpt: "Maximize your chances of receiving the LayerZero airdrop with this comprehensive strategy breakdown.",
    image: "🌐",
    category: "Strategy",
    date: "Dec 25, 2024",
    readTime: "6 min read",
    author: {
      name: "Sarah Kim",
      avatar: "👩‍💻",
    },
  },
  {
    id: "3",
    slug: "avoiding-airdrop-scams",
    title: "How to Avoid Airdrop Scams: Security Tips",
    excerpt: "Protect yourself from common crypto scams with these essential security practices and red flags to watch for.",
    image: "🛡️",
    category: "Security",
    date: "Dec 22, 2024",
    readTime: "5 min read",
    author: {
      name: "Mike Johnson",
      avatar: "👨‍🔧",
    },
  },
  {
    id: "4",
    slug: "top-10-airdrops-january-2025",
    title: "Top 10 Airdrops to Watch in January 2025",
    excerpt: "Our curated list of the most promising upcoming airdrops that could deliver significant returns.",
    image: "🎯",
    category: "Analysis",
    date: "Dec 20, 2024",
    readTime: "7 min read",
    author: {
      name: "Emma Davis",
      avatar: "👩‍🎓",
    },
  },
  {
    id: "5",
    slug: "zksync-airdrop-lessons",
    title: "What We Learned from the zkSync Airdrop",
    excerpt: "Key takeaways from one of the most anticipated airdrops and how to apply these lessons going forward.",
    image: "⚡",
    category: "Analysis",
    date: "Dec 18, 2024",
    readTime: "6 min read",
    author: {
      name: "Alex Chen",
      avatar: "👨‍💻",
    },
  },
  {
    id: "6",
    slug: "setting-up-airdrop-wallet",
    title: "Setting Up Your Wallet for Airdrops: Best Practices",
    excerpt: "A step-by-step guide to configuring your crypto wallet for maximum airdrop eligibility and security.",
    image: "💼",
    category: "Guide",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    author: {
      name: "Sarah Kim",
      avatar: "👩‍💻",
    },
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find((post) => post.slug === slug);
};

export const getPostContent = (slug: string): string => {
  const contents: Record<string, string> = {
    "complete-guide-crypto-airdrops-2024": `
## What Are Crypto Airdrops?

Crypto airdrops are a marketing strategy used by blockchain projects to distribute free tokens to wallet addresses. These distributions serve multiple purposes: building community awareness, rewarding early adopters, and decentralizing token ownership.

## Types of Airdrops

### Standard Airdrops
The simplest form where tokens are distributed to holders of a specific cryptocurrency or to anyone who signs up.

### Holder Airdrops
Tokens distributed to existing holders of a particular cryptocurrency. For example, many projects airdrop to ETH holders.

### Retroactive Airdrops
These reward users who have previously interacted with a protocol before a specific snapshot date. Examples include Uniswap's UNI and Arbitrum's ARB tokens.

### Task-Based Airdrops
Require completing specific tasks like following social media accounts, joining Discord servers, or completing on-chain transactions.

## How to Qualify for Airdrops

1. **Stay Active On-Chain**: Regular interaction with DeFi protocols increases your chances
2. **Use Multiple Networks**: Explore L2s like Arbitrum, Optimism, Base, and zkSync
3. **Participate in Testnets**: Many projects reward testnet users
4. **Join Communities Early**: Discord and governance participation matters
5. **Maintain Good Wallet Hygiene**: Use dedicated wallets for airdrop farming

## Best Practices

- Never share your private keys
- Be skeptical of airdrops requiring upfront payment
- Research projects before interacting
- Keep records of your on-chain activity
- Use hardware wallets for significant holdings

## Conclusion

Crypto airdrops can be a lucrative opportunity, but they require patience, strategy, and caution. Stay informed, stay safe, and happy farming!
    `,
    "layerzero-airdrop-strategy": `
## LayerZero Overview

LayerZero is an omnichain interoperability protocol designed to enable cross-chain messaging. With significant backing from top-tier VCs and no token yet, it's one of the most anticipated airdrops.

## Current Strategy

### Bridge Usage
- Use Stargate Finance regularly
- Try different routes and token pairs
- Maintain consistent activity over months

### Protocol Interaction
- Interact with LayerZero-powered dApps
- Use omnichain NFT bridges
- Participate in ecosystem protocols

### Volume Considerations
- Quality over quantity matters
- Don't spam small transactions
- Spread activity across time

## Recommended Actions

1. Bridge between major chains (Ethereum, Arbitrum, Optimism, Polygon, BSC)
2. Use Stargate for stablecoin swaps
3. Try LayerZero-integrated NFT platforms
4. Participate in any official campaigns

## Timeline Expectations

No official timeline has been announced. Continue accumulating activity while the protocol remains in pre-token phase.
    `,
    "avoiding-airdrop-scams": `
## Common Airdrop Scams

### Fake Token Claims
Scammers create fake websites mimicking legitimate projects to steal funds or private keys.

### Dust Attacks
Small amounts of tokens sent to wallets containing malicious smart contracts.

### Phishing Links
Fraudulent links shared on social media or Discord promising exclusive airdrops.

## Red Flags to Watch

- **Requests for private keys**: Legitimate airdrops NEVER need your private key
- **Upfront payments**: Real airdrops are free
- **Too good to be true**: Promises of massive guaranteed returns
- **Pressure tactics**: Limited time offers creating urgency
- **Unknown tokens**: Unexpected tokens appearing in your wallet

## Protection Strategies

1. Verify all links through official project channels
2. Use a separate wallet for airdrop hunting
3. Never approve unlimited token spending
4. Check smart contracts on block explorers
5. Wait for community verification before claiming

## If You Suspect a Scam

- Don't interact with suspicious tokens
- Revoke any approvals you may have granted
- Report to the community and official channels
- Consider moving assets to a fresh wallet
    `,
  };

  return contents[slug] || `
## Article Content

This is a detailed article about ${slug.replace(/-/g, " ")}. The full content would cover all aspects of the topic comprehensively.

### Key Points

- Important insight #1
- Important insight #2
- Important insight #3

### Detailed Analysis

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

### Conclusion

Stay tuned for more updates and insights on crypto airdrops!
  `;
};
