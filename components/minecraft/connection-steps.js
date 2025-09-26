'use client';
import { motion } from 'framer-motion';

const steps = [
  {
    title: "Add Server",
    items: [
      "Open Minecraft Multiplayer",
      "Click \"Add Server\"",
      "Enter Server Name: \"Yoieee\"",
      "Enter IP: 148.113.1.53:25783",
      "Click \"Done\""
    ]
  },
  {
    title: "Verification",
    items: [
      "Join the server",
      "Use /link command with your OTP",
      "Rejoin the server", 
      "Type /login to register",
      "Follow the prompts"
    ]
  }
];

export const ConnectionSteps = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 }}
    className="grid gap-6 mb-8 md:grid-cols-2"
  >
    {steps.map((step, index) => (
      <div 
        key={step.title}
        className="p-6 border bg-gradient-to-br from-slate-800/50 to-slate-700/50 backdrop-blur-sm border-white/10 rounded-xl"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center justify-center w-8 h-8 font-bold text-white rounded-full bg-emerald-500">
            {index + 1}
          </div>
          <h3 className="text-xl font-bold">{step.title}</h3>
        </div>
        <ul className="space-y-2 text-slate-300">
          {step.items.map((item, idx) => (
            <li key={idx}>• {item}</li>
          ))}
        </ul>
      </div>
    ))}
  </motion.div>
);