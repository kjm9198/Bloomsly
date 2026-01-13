"use client";

import React from "react";
import Tilt from "react-parallax-tilt";

interface AchievementCardProps {
  title: string;
  isUnlocked: boolean;
  icon: React.ReactNode;
  compact?: boolean;
}

export default function AchievementCard({ title, isUnlocked, icon, compact = false }: AchievementCardProps) {
  return (
    <Tilt
      scale={compact ? 1.05 : 1.1}
      tiltMaxAngleX={compact ? 10 : 15}
      tiltMaxAngleY={compact ? 10 : 15}
      className={`relative group h-full cursor-default ${compact ? 'rounded-lg' : 'rounded-xl'}`}
    >
      <div 
        className={`
          relative h-full w-full overflow-hidden 
          ${compact ? 'rounded-lg bg-slate-900/40 p-1 flex items-center justify-center border border-white/5' : 'bg-slate-900/40 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center gap-3'}
          backdrop-blur-sm transition-all duration-500
          ${isUnlocked 
            ? "bg-slate-900/60 shadow-[0_0_15px_-5px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_-5px_rgba(168,85,247,0.5)] border-purple-500/20" 
            : "bg-slate-950/80 grayscale opacity-60 border-transparent"}
        `}
      >
        {/* Holographic Border Effect */}
        {isUnlocked && (
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/0 via-purple-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        )}

        {/* Icon Container with Glow */}
        <div className={`
           relative flex items-center justify-center rounded-full
           ${compact ? 'w-8 h-8' : 'w-16 h-16 bg-slate-950 border border-white/5 shadow-inner'}
        `}>
          {isUnlocked && !compact && (
            <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-md animate-pulse" />
          )}
          
          <div className={`${isUnlocked ? "text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" : "text-slate-700"}`}>
            {icon}
          </div>
        </div>

        {/* Text Content - Hidden in compact mode unless tooltip needed */}
        {!compact && (
            <div className="text-center">
            <h3 className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider ${isUnlocked ? "text-purple-200" : "text-slate-600"}`}>
                {title}
            </h3>
            <p className={`text-[9px] font-mono mt-1 ${isUnlocked ? "text-purple-400/60" : "text-slate-700"}`}>
                {isUnlocked ? "AGQUIRED" : "LOCKED"}
            </p>
            </div>
        )}
      </div>
    </Tilt>
  );
}
