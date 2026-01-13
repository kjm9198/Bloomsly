"use client";
import { motion } from "framer-motion";

interface NeonProps {
  progress: number;
  active?: boolean;
  color?: string;
}

export default function NeonProgressBar({ progress, active = false, color = "#a855f7" }: NeonProps) {
  return (
    <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
      {/* The Pulsing Glow Layer */}
      {active && (
        <motion.div
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
          style={{ 
            width: `${progress}%`, 
            background: `linear-gradient(90deg, transparent, ${color}, transparent)` 
          }}
        />
      )}
      
      {/* The Actual Progress Fill */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 h-full shadow-[0_0_15px_rgba(168,85,247,0.5)]"
        style={{ 
          backgroundColor: color,
          boxShadow: active ? `0 0 12px ${color}` : 'none'
        }}
      />
    </div>
  );
}
