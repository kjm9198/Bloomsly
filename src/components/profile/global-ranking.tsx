"use client";

import { Trophy, Crown, Medal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";

interface LeaderboardPlayer {
  userId: string;
  displayName: string;
  totalXP: number;
}

interface GlobalRankingProps {
  rank?: number;
  totalUsers: number;
  currentUserId?: string;
  leaderboard?: LeaderboardPlayer[];
}

export function GlobalRanking({ rank, totalUsers, currentUserId, leaderboard = [] }: GlobalRankingProps) {
  const getRankIcon = (position: number) => {
    if (position === 0) return <Crown className="w-4 h-4 text-yellow-400" />;
    if (position === 1) return <Medal className="w-4 h-4 text-slate-300" />;
    if (position === 2) return <Medal className="w-4 h-4 text-amber-600" />;
    return null;
  };

  const getRankBg = (position: number) => {
    if (position === 0) return "bg-yellow-500/20 border-yellow-500/50";
    if (position === 1) return "bg-slate-400/20 border-slate-400/50";
    if (position === 2) return "bg-amber-600/20 border-amber-600/50";
    return "bg-white/5 border-white/10";
  };

  const getAvatarGradient = (position: number) => {
    if (position === 0) return "from-yellow-400 to-amber-500";
    if (position === 1) return "from-slate-300 to-slate-400";
    if (position === 2) return "from-amber-500 to-orange-600";
    return "from-indigo-500 to-purple-500";
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h3 className="font-bold text-white text-sm">Global Ranking</h3>
        </div>
        {rank && (
          <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-300 border-0 text-xs">
            You: #{rank}
          </Badge>
        )}
      </div>

      {/* Leaderboard List */}
      <div className="flex-1 space-y-2 overflow-hidden">
        {leaderboard.slice(0, 5).map((player, index) => {
          const isCurrentUser = player.userId === currentUserId;
          return (
            <motion.div
              key={player.userId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`flex items-center gap-2 p-2 rounded-xl border backdrop-blur-sm transition-all ${
                isCurrentUser 
                  ? "bg-indigo-500/20 border-indigo-500/50 ring-1 ring-indigo-500/30" 
                  : getRankBg(index)
              }`}
            >
              {/* Rank Number */}
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                index === 0 ? "bg-yellow-500 text-black" :
                index === 1 ? "bg-slate-400 text-black" :
                index === 2 ? "bg-amber-600 text-white" :
                "bg-slate-700 text-slate-300"
              }`}>
                {index + 1}
              </div>

              {/* Avatar */}
              <Avatar className="h-7 w-7 shrink-0">
                <AvatarFallback className={`bg-linear-to-br ${getAvatarGradient(index)} text-white text-[10px] font-bold`}>
                  {player.displayName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              {/* Name & XP */}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate flex items-center gap-1">
                  {player.displayName}
                  {getRankIcon(index)}
                  {isCurrentUser && <span className="text-[10px] text-indigo-400">(You)</span>}
                </p>
                <p className="text-[10px] text-slate-400">{player.totalXP.toLocaleString()} XP</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Stats */}
      <div className="mt-3 pt-3 border-t border-white/10">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Active Players</span>
          <span className="text-white font-semibold">{totalUsers.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
