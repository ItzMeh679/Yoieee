'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Server, Copy, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { Button } from '../ui/button';

export const ServerInfo = ({ serverIP = "148.113.1.53:25783" }) => {
  const [copied, setCopied] = useState(false);

  const copyServerIP = () => {
    navigator.clipboard.writeText(serverIP);
    setCopied(true);
    toast.success('Server IP copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="p-8 mb-8 border bg-gradient-to-br from-slate-800/80 to-slate-700/80 backdrop-blur-sm border-emerald-500/30 rounded-2xl"
    >
      <div className="flex items-center gap-4 mb-6">
        <Server className="w-10 h-10 text-emerald-400" />
        <div>
          <h2 className="text-2xl font-bold">Server Connection</h2>
          <p className="text-slate-300">Join the official Yoieee Minecraft server</p>
        </div>
      </div>

      <div className="p-6 mb-6 bg-black/30 rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium text-slate-300">Server IP:</span>
          <Button
            onClick={copyServerIP}
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300"
          >
            {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>
        <code className="font-mono text-2xl font-bold text-emerald-400">
          {serverIP}
        </code>
      </div>

      <div className="grid gap-4 text-sm md:grid-cols-2">
        <div className="p-4 rounded-lg bg-black/20">
          <strong className="text-emerald-400">Version:</strong> 1.20+
        </div>
        <div className="p-4 rounded-lg bg-black/20">
          <strong className="text-emerald-400">Type:</strong> Survival + Events
        </div>
      </div>
    </motion.div>
  );
};