"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Terminal, Shield, Sparkles } from "lucide-react";

export function MissionDemo() {
  const [showOverlay, setShowOverlay] = useState(true);

  // Mock Mission Data
  const missionSteps = [
    { type: 'cmd', text: 'INIT_PROTOCOL_ALPHA' },
    { type: 'log', text: 'Scannning sector 7...' },
    { type: 'success', text: 'Target acquired: Python Basics' },
    { type: 'info', text: 'Objective: Decrypt variables' },
  ];

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center p-8"
      onMouseEnter={() => setShowOverlay(false)}
      onMouseLeave={() => setShowOverlay(true)}
    >
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: showOverlay ? 1 : 0 }}
        className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 to-teal-900/90 backdrop-blur-md flex flex-col items-center justify-center z-10 pointer-events-none transition-opacity duration-300"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{
            type: "tween",
            duration: 2,
            repeat: Infinity
          }}
          className="w-20 h-20 rounded-sm bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-6"
        >
          <Terminal className="w-10 h-10 text-emerald-400 ml-1" />
        </motion.div>
        <h3 className="text-2xl font-bold text-white mb-2">Mission Briefing</h3>
        <p className="text-white/70 text-sm">Hover to decrypt intel</p>
      </motion.div>

      {/* Mission Content (Visible on Hover) */}
      <div className="relative w-full max-w-sm aspect-[4/5] bg-[#0a0a0f] border border-emerald-500/30 rounded-lg shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-emerald-950/30 p-4 border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span className="text-xs font-mono text-emerald-400 tracking-widest">TOP SECRET</span>
          </div>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-emerald-500/30" />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 font-mono text-xs overflow-hidden relative">
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
            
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
                        <span className="text-emerald-700 mr-2">{'>'}</span>
                        <span className={
                            step.type === 'cmd' ? 'text-white' :
                            step.type === 'success' ? 'text-emerald-400' :
                            step.type === 'info' ? 'text-cyan-400' :
                            'text-slate-400'
                        }>
                            {step.text}
                        </span>
                    </motion.div>
                ))}
                
                <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 3.5, type: 'spring' }}
                    className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded flex items-center gap-3"
                >
                    <Sparkles className="w-6 h-6 text-yellow-400" />
                    <div>
                        <div className="text-white font-bold mb-1">REWARD DETECTED</div>
                        <div className="text-emerald-400">+500 XP</div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
      </div>
    </div>
  );
}
