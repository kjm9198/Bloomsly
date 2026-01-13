"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Box, Repeat, BarChart3, Lock, CheckCircle2, Play, Sparkles, Split, Backpack, Crown } from "lucide-react";

interface MissionCardProps {
  id: string;
  title: string;
  category: "core" | "flow" | "data" | "boss";
  icon: string;
  briefing: string;
  isLocked?: boolean;
  isCompleted?: boolean;
  onClick: () => void;
  index: number;
}

const categoryColors = {
  core: "bg-gradient-to-br from-violet-500 to-fuchsia-500",
  flow: "bg-gradient-to-br from-orange-400 to-rose-500",
  data: "bg-gradient-to-br from-cyan-400 to-blue-600",
  boss: "bg-gradient-to-br from-yellow-400 to-orange-600 animate-pulse"
};

const categoryLabels = {
  core: "The Basics",
  flow: "Flow Control",
  data: "Data Science",
  boss: "CAPSTONE BOSS"
};

export function MissionCard({ 
  id, 
  title, 
  category, 
  icon, 
  briefing, 
  isLocked = false, 
  isCompleted = false,
  onClick,
  index 
}: MissionCardProps) {
  
  // Icon mapping
  const IconComponent = {
    "Box": Box,
    "Repeat": Repeat,
    "BarChart": BarChart3,
    "Backpack": Backpack,
    "Split": Split,
    "Crown": Crown
  }[icon] || Box;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={isLocked ? undefined : onClick}
      className={cn(
        "relative rounded-sm p-8 h-full flex flex-col cursor-pointer transition-all duration-300",
        isLocked 
          ? "bg-slate-800/50 border border-slate-700/50 grayscale opacity-80" 
          : "bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.6)]"
      )}
    >
      {/* Unlock Condition / Status */}
      <div className="flex justify-between items-start mb-4">
        <span className={cn(
          "text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm",
          isLocked ? "bg-slate-700 text-slate-400" : `${categoryColors[category]} text-white`
        )}>
          {categoryLabels[category]}
        </span>
        {isCompleted && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
        {isLocked && <Lock className="w-4 h-4 text-slate-500" />}
      </div>

      {/* Hero Icon */}
      <div className={cn(
        "w-12 h-12 rounded-sm flex items-center justify-center mb-4 text-2xl shadow-lg",
        isLocked ? "bg-slate-800 text-slate-600" : "bg-gradient-to-br from-white/10 to-white/5 text-white"
      )}>
        <IconComponent className="w-6 h-6" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-400 line-clamp-3 mb-6 flex-1">
        {briefing}
      </p>

      {/* Action Button */}
      <div className={cn(
        "mt-auto flex items-center gap-2 text-sm font-bold",
        isLocked ? "text-slate-600" : "text-indigo-400 group-hover:text-indigo-300"
      )}>
        {!isLocked && (
          <>
            Start Mission <Play className="w-4 h-4 fill-current" />
          </>
        )}
        {isLocked && "Locked Content"}
      </div>

      {/* Decorative Gradient Blob */}
      {!isLocked && (
        <div className={cn(
          "absolute -bottom-10 -right-10 w-32 h-32 rounded-none blur-3xl opacity-20 pointer-events-none",
          categoryColors[category]
        )} />
      )}
    </motion.div>
  );
}
