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
  // Transform skills data for radar chart
  const radarData = skills.map(skill => ({
    subject: skill.name.split(' ').slice(0, 2).join(' '), // Shorten names for chart
    fullName: skill.name,
    A: skill.mastery * 20, // Convert 0-5 to 0-100 scale
    fullMark: 100,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="h-full flex flex-col"
    >
      {/* Radar Chart */}
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
            <defs>
              <linearGradient id="skillGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <PolarGrid 
              stroke="rgba(255,255,255,0.1)" 
              gridType="polygon"
            />
            <PolarAngleAxis 
              dataKey="subject" 
              tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }}
              tickLine={false}
            />
            <PolarRadiusAxis 
              angle={90} 
              domain={[0, 100]} 
              tick={false}
              axisLine={false}
            />
            <Radar
              name="Mastery"
              dataKey="A"
              stroke="#8b5cf6"
              fill="url(#skillGradient)"
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        {skills.slice(0, 4).map((skill, i) => (
          <div key={i} className="flex items-center gap-2 text-[10px]">
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: skill.mastery >= 3 ? '#8b5cf6' : '#475569' }}
            />
            <span className="text-slate-400 truncate">{skill.name.split(' ')[0]}</span>
            <span className="text-white font-semibold ml-auto">{skill.mastery}/5</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
