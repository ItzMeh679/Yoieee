export function hasMinecraftAccess(tier) {
  const accessTiers = ['YOIEEE_INSIDER', 'YOIEEE_ELITE', 'YOIEEE_SUPREME']
  return accessTiers.includes(tier)
}

export const MEMBERSHIP_TIERS = [
  {
    tier: 'YOIEEE_FAN',
    price: 89,
    features: ['Loyalty badges', 'Custom emojis', 'Members-only polls', 'Exclusive Discord Role']
  },
  {
    tier: 'YOIEEE_INSIDER', 
    price: 199,
    features: ['Minecraft Server Access', 'Archived gameplay streams', 'All previous perks']
  },
  {
    tier: 'YOIEEE_ELITE',
    price: 599, 
    features: ['Priority in Live streams', 'Exclusive VC access', 'In-game challenges', 'All previous perks']
  },
  {
    tier: 'YOIEEE_SUPREME',
    price: 1999,
    features: ['Top priority', 'VIP Discord Lounge', 'Content suggestions', 'Something special coming soon', 'All previous perks']
  }
]