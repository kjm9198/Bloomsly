"use client";
import { motion } from "framer-motion";
import { Trophy, ArrowUpRight, Minus, Crown } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface LeaderboardUser {
  userId: string;
  username: string;
  totalXP: number;
  rank?: number;
}

interface RegionalStandingsProps {
  rank?: number;
  totalUsers: number;
  currentUserId?: string;
  leaderboard?: LeaderboardUser[];
}

export default function RegionalStandings({ 
  rank, 
  totalUsers, 
  currentUserId, 
  leaderboard = []
}: RegionalStandingsProps) {
  
  // Transform convex data to display format
  // If leaderboard data isn't ready, use empty array or skeletons
  const displayData = leaderboard?.map((user, index) => ({
    rank: index + 1,
    name: user.username || `User ${user.userId.slice(0, 4)}`,
    xp: user.totalXP,
    trend: index < 3 ? 'up' : 'neutral',
    isUser: user.userId === currentUserId
  })) || [];

  return (
    <div className="flex flex-col h-full bg-slate-900/40 border border-white/5 data-[state=expanded]:border-purple-500/30 rounded-2xl overflow-hidden backdrop-blur-md">
      <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
        <div className="flex items-center gap-2">
          <Trophy className="text-amber-500 w-4 h-4" />
          <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-white">Regional Standings</h3>
        </div>
        <span className="text-[9px] font-mono text-purple-400 animate-pulse tracking-wider">LIVE_FEED</span>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
        {displayData.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-xs">Loading standings...</div>
        ) : (
          displayData.map((player) => (
            <motion.div
              key={player.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`
                flex items-center justify-between p-3 rounded-xl border transition-all cursor-default group
                ${player.isUser 
                  ? "bg-purple-500/20 border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.1)] z-10 relative" 
                  : "bg-white/5 border-transparent hover:border-white/10 hover:bg-white/10"}
              `}
            >
              <div className="flex items-center gap-3">
                <div className={`font-mono font-bold w-6 text-center text-xs flex items-center justify-center ${player.rank <= 3 ? "text-amber-500" : "text-slate-500"}`}>
                  {player.rank <= 3 ? <Crown size={12} className={player.rank === 1 ? "text-amber-400" : player.rank === 2 ? "text-slate-400" : "text-amber-700"} /> : `#${player.rank}`}
                </div>
                
                <Avatar className="h-6 w-6 border border-white/10">
                  <AvatarFallback className="text-[9px] bg-slate-800 text-slate-300">
                    {player.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <p className={`text-xs font-bold leading-none ${player.isUser ? "text-white" : "text-slate-300 group-hover:text-white"}`}>
                    {player.name} {player.isUser && "(You)"}
                  </p>
                  <p className="text-[9px] text-slate-500 mt-0.5 font-mono">{player.xp.toLocaleString()} XP</p>
                </div>
              </div>
              
              <div className="text-slate-600">
                {player.trend === 'up' ? (
                  <ArrowUpRight className="text-emerald-500 w-3 h-3" />
                ) : (
                  <Minus className="text-slate-700 w-3 h-3" />
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
      
      {/* Current user sticky footer if not in top list (future enhancement or if list is long) */}
      {/* This mimics a sticky 'you are here' bar in game leaderboards */}
      <div className="border-t border-white/5 p-2 bg-slate-950/50 backdrop-blur-sm">
          <div className="flex justify-between items-center px-2">
             <span className="text-[9px] text-slate-500 font-mono uppercase">Global Rank</span>
             <span className="text-xs font-bold text-white font-mono">#{rank || '-'}</span>
          </div>
      </div>
    </div>
  );
}
