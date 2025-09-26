'use client';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle } from 'lucide-react';

export const MembershipStatus = ({ hasAccess, membership }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="p-6 mb-8 border bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border-white/10 rounded-2xl"
  >
    <div className="flex items-center gap-4">
      {hasAccess ? (
        <>
          <CheckCircle className="w-8 h-8 text-emerald-400" />
          <div>
            <h3 className="text-xl font-bold text-emerald-400">Access Granted!</h3>
            <p className="text-slate-300">
              Current Tier: {membership?.tier?.replace('YOIEEE_', '').replace('_', ' ') || 'Unknown'}
            </p>
          </div>
        </>
      ) : (
        <>
          <AlertCircle className="w-8 h-8 text-yellow-400" />
          <div>
            <h3 className="text-xl font-bold text-yellow-400">Upgrade Required</h3>
            <p className="text-slate-300">You need Yoieee Insider (₹199) or higher to access the server</p>
          </div>
        </>
      )}
    </div>
  </motion.div>
);