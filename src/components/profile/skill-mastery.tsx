"use client";

import { motion } from "framer-motion";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface SkillMasteryProps {
  skills: {
    name: string;
    mastery: number; // 0-5 stars
    xpEarned: number;
  }[];
}

export function SkillMastery({ skills }: SkillMasteryProps) {
  // Transform skills data for radar chart AND short name for axis
  const data = skills.map(skill => ({
    subject: skill.name,
    shortName: skill.name.split(' ').slice(0, 1).join(' '), // Shorten for display
    A: Math.min(100, (skill.mastery / 5) * 100), // Convert 0-5 to 0-100 scale
    fullMark: 100,
  }));

  return (
    <div className="w-full h-full flex flex-col bg-slate-900/30 rounded-2xl border border-white/5 p-3 backdrop-blur-md relative overflow-hidden group">
      {/* Scanning Line Animation Effect */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.5)] animate-[scan_3s_ease-in-out_infinite] opacity-30 pointer-events-none" />
      
      <div className="flex items-center justify-between mb-2 shrink-0">
        <h3 className="text-[10px] font-bold tracking-[0.2em] text-purple-400 uppercase flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse shadow-[0_0_8px_#a855f7]" />
          Neural Skill Matrix
        </h3>
        <span className="text-[9px] text-slate-500 font-mono tracking-widest hidden sm:inline-block">SYS.V2.4</span>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data}>
            <PolarGrid stroke="#334155" strokeDasharray="3 3" />
            <PolarAngleAxis 
              dataKey="shortName" 
              tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700, fontFamily: 'monospace', letterSpacing: '0.05em' }} 
              dy={3}
            />
            <Radar
              name="Skills"
              dataKey="A"
              stroke="#8b5cf6"
              strokeWidth={2}
              fill="#8b5cf6"
              fillOpacity={0.3}
            />
            {/* Ghost Radar for glitch effect */}
            <Radar
              name="Ghost"
              dataKey="A"
              stroke="#8b5cf6"
              strokeWidth={1}
              fill="transparent"
              fillOpacity={0}
              style={{ transform: 'scale(1.02)', opacity: 0.3 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none" />
    </div>
  );
}

