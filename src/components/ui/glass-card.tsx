// ============================================
// Sproutly OS: Glass Card Component
// ============================================

"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverScale?: boolean;
  glowColor?: "indigo" | "purple" | "cyan" | "emerald" | "amber";
}

const glowColors = {
  indigo: "hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]",
  purple: "hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]",
  cyan: "hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]",
  emerald: "hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]",
  amber: "hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]",
};

export const GlassCard = ({ 
  children, 
  className = "", 
  hoverScale = true,
  glowColor = "indigo" 
}: GlassCardProps) => {
  return (
    <motion.div
      whileHover={hoverScale ? { scale: 1.02 } : undefined}
      whileTap={hoverScale ? { scale: 0.98 } : undefined}
      className={`
        relative bg-white/5 backdrop-blur-md border border-white/10 
        rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300
        ${glowColors[glowColor]}
        ${className}
      `}
    >
      {/* Inner glow */}
      <div className="absolute inset-[1px] rounded-[2.5rem] bg-linear-to-br from-white/5 to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};
