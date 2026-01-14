"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Command, Shield, Sparkles } from "lucide-react";

export function MissionDemo() {
  const [showOverlay, setShowOverlay] = useState(true);

  // Mock Mission Data
  const missionSteps = [
    { type: 'cmd', text: 'INIT_PROTOCOL_ALPHA' },
    { type: 'log', text: 'Scanning sector 7...' },
    { type: 'success', text: 'Target acquired: Python Basics' },
    { type: 'info', text: 'Objective: Decrypt variables' },
  ];

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center p-8 bg-background/50"
      onMouseEnter={() => setShowOverlay(false)}
      onMouseLeave={() => setShowOverlay(true)}
    >
      {/* Overlay - Minimalist Glass */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: showOverlay ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-background/80 backdrop-blur-md flex flex-col items-center justify-center z-10 pointer-events-none border border-white/5"
      >
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 shadow-lg">
           <Command size={32} className="text-primary" />
        </div>
      </motion.div>

      {/* Mission Content (Visible on Hover) */}
      <div className="relative w-full max-w-sm aspect-[4/5] bg-card border border-white/10 rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white/5 p-4 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-xs font-mono text-muted-foreground tracking-widest">TOP SECRET</span>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-primary/30" />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 font-mono text-xs overflow-hidden relative">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <motion.div
              initial={false}
              animate={showOverlay ? { opacity: 0 } : { opacity: 1 }}
              transition={{ staggerChildren: 0.2 }}
            >
                {missionSteps.map((step, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.8 }}
                        className="mb-4"
                    >
                        <span className="text-primary mr-2">{'>'}</span>
                        <span className={
                            step.type === 'cmd' ? 'text-foreground' :
                            step.type === 'success' ? 'text-primary' :
                            step.type === 'info' ? 'text-primary/70' :
                            'text-muted-foreground'
                        }>
                            {step.text}
                        </span>
                    </motion.div>
                ))}
                
                <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 3.5, type: 'spring' }}
                    className="mt-8 p-4 bg-primary/10 border border-primary/20 rounded flex items-center gap-3"
                >
                    <Sparkles className="w-6 h-6 text-foreground" />
                    <div>
                        <div className="text-foreground font-bold mb-1">REWARD DETECTED</div>
                        <div className="text-primary">+500 XP</div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
      </div>
    </div>
  );
}
