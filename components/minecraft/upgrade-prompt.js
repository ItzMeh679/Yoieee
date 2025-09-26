'use client';
import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

export const UpgradePrompt = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    className="p-12 text-center border bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm border-white/10 rounded-2xl"
  >
    <Gamepad2 className="w-20 h-20 mx-auto mb-6 text-emerald-400" />
    <h2 className="mb-4 text-3xl font-bold">Upgrade Your Membership</h2>
    <p className="max-w-2xl mx-auto mb-8 text-lg text-slate-300">
      To access our exclusive Minecraft server with custom events, survival gameplay, and community features, 
      you need to be a Yoieee Insider member or higher.
    </p>
    
    <div className="flex flex-col justify-center gap-4 sm:flex-row">
      <Link href="/memberships">
        <Button size="lg">
          View Memberships
        </Button>
      </Link>
      <a 
        href="https://www.youtube.com/@Yoieee/join" 
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button variant="outline" size="lg">
          Join on YouTube
        </Button>
      </a>
    </div>
  </motion.div>
);