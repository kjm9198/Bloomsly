"use client";

import React from "react";
import { motion } from "framer-motion";

interface SproutEIconProps {
  size?: "xs" | "sm" | "md" | "lg";
  isThinking?: boolean;
  className?: string;
}

export function SproutEIcon({ size = "md", isThinking = false, className = "" }: SproutEIconProps) {
  const sizeMap = {
    xs: { wrapper: "w-8 h-8", face: "w-6 h-5", eye: "w-1.5 h-2.5", antenna: "h-1.5" },
    sm: { wrapper: "w-12 h-12", face: "w-8 h-6", eye: "w-2 h-3", antenna: "h-2" },
    md: { wrapper: "w-16 h-16", face: "w-12 h-10", eye: "w-3 h-3.5", antenna: "h-3" },
    lg: { wrapper: "w-24 h-24", face: "w-16 h-14", eye: "w-4 h-5", antenna: "h-4" },
  };

  const s = sizeMap[size];

  return (
    <div className={`relative ${s.wrapper} flex items-center justify-center ${className}`}>
      {/* Ambient Glow */}
      <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full" />

      {/* Chassis */}
      <div className={`${s.wrapper} bg-slate-950 border border-indigo-500/30 rounded-2xl flex items-center justify-center relative shadow-2xl backdrop-blur-md overflow-hidden z-10`}>
        
        {/* Holographic Scanline */}
        <motion.div 
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="absolute left-0 right-0 h-px bg-indigo-400/20 shadow-[0_0_10px_rgba(129,140,248,0.5)] z-20"
        />

        {/* Antenna System */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className={`w-px ${s.antenna} bg-slate-500`} />
          <motion.div 
            animate={{ scale: isThinking ? [1, 1.5, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,1)]" 
          />
        </div>

        {/* Digital Face */}
        <div className={`${s.face} bg-black/60 rounded-lg flex items-center justify-center gap-2 border border-white/5 relative overflow-hidden`}>
          {/* Screen Glare */}
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rotate-45" />

          {/* Left Eye */}
          <motion.div 
            animate={{ 
              scaleY: isThinking ? [1, 0.3, 1] : 1,
            }}
            transition={{ repeat: isThinking ? Infinity : 0, duration: 0.8 }}
            className={`${s.eye} bg-indigo-400 rounded-full shadow-[0_0_10px_rgba(129,140,248,0.8)] relative`} 
          >
            <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white/50 rounded-full" />
          </motion.div>

          {/* Right Eye */}
          <motion.div 
            animate={{ 
              scaleY: isThinking ? [1, 0.3, 1] : 1,
            }}
            transition={{ repeat: isThinking ? Infinity : 0, duration: 0.8, delay: 0.1 }}
            className={`${s.eye} bg-indigo-400 rounded-full shadow-[0_0_10px_rgba(129,140,248,0.8)] relative`} 
          >
            <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white/50 rounded-full" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
