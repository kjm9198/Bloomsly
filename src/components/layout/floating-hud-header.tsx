// ============================================
// Sproutly OS: Kinetic Floating HUD Header
// ============================================

"use client";

import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface FloatingHUDHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  badge?: string;
}

export const FloatingHUDHeader = ({ icon: Icon, title, subtitle, badge }: FloatingHUDHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="relative"
    >
      {/* Floating HUD Container */}
      <div className="inline-flex items-center gap-4 px-6 py-4 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
        {/* Icon with glow */}
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500 rounded-2xl blur-xl opacity-50" />
          <div className="relative w-14 h-14 bg-linear-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
            <Icon className="w-7 h-7 text-white" />
          </div>
        </div>
        
        {/* Text content */}
        <div className="flex flex-col">
          {badge && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1">
              {badge}
            </span>
          )}
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tighter">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-slate-400 tracking-tight mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      {/* Scan-line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        <motion.div
          className="absolute inset-x-0 h-[2px] bg-linear-to-r from-transparent via-cyan-400 to-transparent opacity-30"
          animate={{ y: [0, 100, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear", type: "tween" }}
        />
      </div>
    </motion.div>
  );
};
