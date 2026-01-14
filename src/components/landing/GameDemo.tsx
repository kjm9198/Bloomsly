"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

// Sproutly Bot SVG Component (Matches Authentic Game Assets)
const SproutlyBotSVG = ({ className = "", direction = "right" }: { className?: string; direction?: "up" | "down" | "left" | "right" }) => {
  const directionArrows = {
    up: "M50 15 L45 25 L55 25 Z",
    down: "M50 85 L45 75 L55 75 Z",
    left: "M15 50 L25 45 L25 55 Z",
    right: "M85 50 L75 45 L75 55 Z"
  };

  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="50" cy="50" r="45" fill="url(#bot_glow_demo)" fillOpacity="0.3"/>
      
      {/* Directional Arrow Indicator */}
      <path d={directionArrows[direction]} fill="#06b6d4" stroke="#fff" strokeWidth="1.5">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
      </path>
      
      <rect x="25" y="30" width="50" height="45" rx="12" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2"/>
      <rect x="32" y="37" width="36" height="25" rx="6" fill="#0f172a"/>
      <circle cx="42" cy="48" r="4" fill="#8b5cf6">
        <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="58" cy="48" r="4" fill="#8b5cf6">
        <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <path d="M40 30L35 20M60 30L65 20" stroke="#6366f1" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="35" cy="18" r="3" fill="#8b5cf6"/>
      <circle cx="65" cy="18" r="3" fill="#8b5cf6"/>
      <rect x="42" y="75" width="16" height="5" rx="2" fill="#4338ca"/>
      <defs>
        <radialGradient id="bot_glow_demo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 50) rotate(90) scale(45)">
          <stop stopColor="#8b5cf6"/>
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  );
};

interface Position {
  x: number;
  y: number;
}

export function GameDemo() {
  const [robotPos, setRobotPos] = useState<Position>({ x: 0, y: 2 });
  const [showOverlay, setShowOverlay] = useState(true);

  // Auto-play sequence
  const path = useMemo(() => [
    { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 2 }, 
    { x: 3, y: 2 }, { x: 3, y: 3 }, { x: 3, y: 4 },
  ], []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRobotPos((prev) => {
        // Find current index
        const idx = path.findIndex(p => p.x === prev.x && p.y === prev.y);
        const nextIdx = (idx + 1) % path.length;
        return path[nextIdx];
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [path]);

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center p-8 bg-background/50"
      onMouseEnter={() => setShowOverlay(false)}
      onMouseLeave={() => setShowOverlay(true)}
    >
      {/* Overlay - now uses standard theme colors */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: showOverlay ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-background/80 backdrop-blur-md flex flex-col items-center justify-center z-10 pointer-events-none border border-white/5"
      >
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 shadow-lg">
           <Terminal size={32} className="text-primary" />
        </div>
      </motion.div>

      {/* Game Content */}
      <div className="relative w-full aspect-square max-w-72 h-full">
         <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 gap-1">
             {[...Array(25)].map((_, i) => (
                 <div key={i} className="bg-white/5 rounded-md border border-white/5" />
             ))}
         </div>

         {/* Robot */}
         <motion.div 
            className="absolute w-[20%] h-[20%] p-1"
            initial={false}
            animate={{ 
                left: `${robotPos.x * 20}%`, 
                top: `${robotPos.y * 20}%` 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
         >
             <SproutlyBotSVG className="text-foreground" />
         </motion.div>

         {/* Goal */}
         <div className="absolute left-[60%] top-[80%] w-[20%] h-[20%] p-3 opacity-50">
             <div className="w-full h-full rounded-full border-2 border-dashed border-primary animate-spin-slow" />
         </div>
      </div>
    </div>
  );
}
