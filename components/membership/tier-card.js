'use client';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export const TierCard = ({ tier, tierKey, icon, index, isPopular }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`relative ${isPopular ? 'lg:scale-105' : ''}`}
    >
      {isPopular && (
        <div className="absolute transform -translate-x-1/2 -top-4 left-1/2">
          <div className="px-4 py-1 text-sm font-bold text-white bg-red-500 rounded-full">
            MOST POPULAR
          </div>
        </div>
      )}
      
      <div className={`h-full p-8 rounded-2xl border transition-all duration-300 ${
        isPopular 
          ? 'bg-gradient-to-b from-red-900/20 to-gray-900/80 border-red-500/50 shadow-lg shadow-red-500/20' 
          : 'bg-gray-900/80 border-red-900/30 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/20'
      }`}>
        <div className="flex items-center justify-center mb-4">
          <div className="text-red-400">
            {icon}
          </div>
        </div>
        
        <h3 className="mb-2 text-2xl font-bold text-center text-white">
          {tier.name}
        </h3>
        
        <div className="mb-6 text-center">
          <span className="text-4xl font-bold text-red-400">₹{tier.price}</span>
          <span className="text-gray-400">/month</span>
        </div>
        
        <ul className="mb-8 space-y-3">
          {tier.features.map((feature, i) => (
            <li key={i} className="flex items-center text-gray-300">
              <Check className="flex-shrink-0 w-5 h-5 mr-3 text-red-400" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        
        <a
          href="https://www.youtube.com/@Yoieee/join"
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full block text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
            isPopular
              ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-red-500/40'
              : 'bg-gray-800 hover:bg-red-600 text-white border border-red-900/30 hover:border-red-500'
          }`}
        >
          Join on YouTube
        </a>
      </div>
    </motion.div>
  );
};
