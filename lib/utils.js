import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export const MEMBERSHIP_TIERS = {
  YOIEEE_FAN: {
    tier: 'YOIEEE_FAN',
    name: 'Fan',
    price: 89,
    features: ['Loyalty badges', 'Custom emojis', 'Members-only polls', 'Exclusive Discord Role']
  },
  YOIEEE_INSIDER: {
    tier: 'YOIEEE_INSIDER',
    name: 'Insider', 
    price: 199,
    features: ['Minecraft Server Access', 'Archived gameplay streams', 'All previous perks']
  },
  YOIEEE_ELITE: {
    tier: 'YOIEEE_ELITE',
    name: 'Elite',
    price: 599, 
    features: ['Priority in Live streams', 'Exclusive VC access', 'In-game challenges', 'All previous perks']
  },
  YOIEEE_SUPREME: {
    tier: 'YOIEEE_SUPREME',
    name: 'Supreme',
    price: 1999,
    features: ['Top priority', 'VIP Discord Lounge', 'Content suggestions', 'Something special coming soon', 'All previous perks']
  }
}