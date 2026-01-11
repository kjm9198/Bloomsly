"use client";

import { Trophy, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface GlobalRankingProps {
  rank?: number;
  totalUsers: number;
  xp: number;
}

export function GlobalRanking({ rank, totalUsers, xp }: GlobalRankingProps) {
  const percentile = rank && totalUsers > 0 
    ? Math.round((1 - rank / totalUsers) * 100) 
    : 0;

  const getRankColor = () => {
    if (!rank) return "from-slate-500 to-slate-600";
    if (rank <= 10) return "from-yellow-400 to-amber-500";
    if (rank <= 100) return "from-purple-400 to-pink-500";
    if (rank <= 1000) return "from-indigo-400 to-purple-500";
    return "from-blue-400 to-cyan-500";
  };

  const getRankLabel = () => {
    if (!rank) return "Unranked";
    if (rank <= 10) return "🏆 Elite";
    if (rank <= 100) return "⭐ Expert";
    if (rank <= 1000) return "💎 Advanced";
    return "🌱 Growing";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden"
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-linear-to-br ${getRankColor()} opacity-10`} />
      
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h3 className="font-bold text-white text-sm">Global Standing</h3>
        </div>

        {rank && rank <= 1000 ? (
          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-black text-white">#{rank}</span>
              <span className="text-sm text-slate-400">globally</span>
            </div>
            <Badge 
              variant="secondary" 
              className={`bg-linear-to-r ${getRankColor()} text-white border-0 mb-3`}
            >
              {getRankLabel()}
            </Badge>
          </div>
        ) : (
          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-4xl font-black text-white">Top {percentile}%</span>
            </div>
            <Badge variant="secondary" className="bg-white/10 text-white border-0 mb-3">
              {getRankLabel()}
            </Badge>
          </div>
        )}

        {/* Stats */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Total XP</span>
            <span className="text-white font-semibold">{xp.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Active Learners</span>
            <span className="text-white font-semibold">{totalUsers.toLocaleString()}</span>
          </div>
          {percentile >= 90 && (
            <div className="flex items-center gap-1 text-emerald-400 mt-3">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Outstanding performance!</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
