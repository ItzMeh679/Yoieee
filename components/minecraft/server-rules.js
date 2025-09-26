'use client';
import { motion } from 'framer-motion';
import { Shield, AlertCircle, CheckCircle } from 'lucide-react';

const rules = {
  forbidden: [
    { title: "No Alt IDs", description: "Multiple accounts will be terminated" },
    { title: "No Griefing", description: "Don't destroy or steal from others" },
    { title: "No Cheating", description: "Hacks, exploits, or unauthorized mods" }
  ],
  allowed: [
    { title: "Be Respectful", description: "No harassment or toxic behavior" },
    { title: "Peaceful PvP", description: "Only with mutual agreement" },
    { title: "Follow Admins", description: "Respect admin decisions" }
  ]
};

export const ServerRules = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="p-8 border bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm border-white/10 rounded-xl"
  >
    <div className="flex items-center gap-3 mb-6">
      <Shield className="w-8 h-8 text-emerald-400" />
      <h2 className="text-2xl font-bold">Server Rules</h2>
    </div>
    
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        {rules.forbidden.map((rule, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className="p-1 border rounded bg-red-500/20 border-red-500/30">
              <AlertCircle className="w-4 h-4 text-red-400" />
            </div>
            <div>
              <h4 className="font-semibold text-red-400">{rule.title}</h4>
              <p className="text-sm text-slate-300">{rule.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {rules.allowed.map((rule, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className="p-1 border rounded bg-emerald-500/20 border-emerald-500/30">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-semibold text-emerald-400">{rule.title}</h4>
              <p className="text-sm text-slate-300">{rule.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="p-4 mt-6 border rounded-lg bg-yellow-500/10 border-yellow-500/30">
      <p className="font-medium text-center text-yellow-400">
        Breaking rules may result in warnings, temporary bans, or permanent bans. Play fair and have fun!
      </p>
    </div>
  </motion.div>
);  