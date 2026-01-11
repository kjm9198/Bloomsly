"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";

interface SkillMasteryProps {
  skills: {
    name: string;
    mastery: number; // 0-5 stars
    xpEarned: number;
  }[];
}

export function SkillMastery({ skills }: SkillMasteryProps) {
  return (
    <div className="space-y-3">
      {skills.map((skill, index) => (
        <motion.div
          key={skill.name}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
        >
          <div className="flex-1">
            <h4 className="text-sm font-bold text-white mb-1">{skill.name}</h4>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < skill.mastery
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-slate-600"
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="text-xs text-slate-400">
            {skill.xpEarned} XP
          </div>
        </motion.div>
      ))}
    </div>
  );
}
