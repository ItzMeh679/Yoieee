'use client';
import { motion } from 'framer-motion';
import { Crown, Star, Zap, Sparkles } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '../../lib/utils';
import { Navigation } from '../../components/ui/navigation';
import { TierCard } from '../../components/membership/tier-card';
import Link from 'next/link';

export default function MembershipsPage() {
  const tierIcons = {
    YOIEEE_FAN: <Star className="w-8 h-8" />,
    YOIEEE_INSIDER: <Zap className="w-8 h-8" />,
    YOIEEE_ELITE: <Crown className="w-8 h-8" />,
    YOIEEE_SUPREME: <Sparkles className="w-8 h-8" />
  };

  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      <div className="px-6 py-12">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-16 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 text-5xl font-black md:text-6xl"
            >
              <span className="text-transparent bg-gradient-to-r from-red-500 to-red-300 bg-clip-text">
                Choose Your
              </span>
              <br />
              <span className="text-white">Membership</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-3xl mx-auto text-xl text-gray-300"
            >
              Unlock exclusive perks, Minecraft server access, and become part of the <span className="font-semibold text-red-400">YOIEEE</span> community!
            </motion.p>
          </div>

          {/* Membership Tiers */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {Object.entries(MEMBERSHIP_TIERS).map(([key, tier], index) => (
              <TierCard
                key={key}
                tier={tier}
                tierKey={key}
                icon={tierIcons[key]}
                index={index}
                isPopular={key === 'YOIEEE_INSIDER'}
              />
            ))}
          </div>

          {/* Additional Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="max-w-4xl p-8 mx-auto transition-all duration-300 border bg-gray-900/80 backdrop-blur-sm border-red-900/30 rounded-2xl hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/20">
              <h3 className="mb-4 text-2xl font-bold text-white">Why Choose <span className="text-red-400">YOIEEE</span> Membership?</h3>
              <p className="leading-relaxed text-gray-300">
                Join thousands of players in our exclusive Minecraft community. Get access to custom servers, 
                participate in special events, connect with fellow gamers on Discord, and enjoy priority access 
                to live streams. Your membership helps us maintain high-quality servers and create amazing content!
              </p>
            </div>
          </motion.div>

          {/* Back to Home */}
          <div className="mt-12 text-center">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-red-400 transition-colors hover:text-red-300 hover:shadow-lg hover:shadow-red-500/20"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}