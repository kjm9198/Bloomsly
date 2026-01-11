'use client';

import { Trophy, Star, Flame, Medal, Crown, Users, Sparkles, Zap } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { UnifiedSidebar } from '@/components/layout/unified-sidebar';
import { MobileNav } from '@/components/layout/mobile-nav';
import { motion } from 'framer-motion';
import { useI18n } from '@/providers/i18n-provider';
import { useState, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

export const dynamic = 'force-dynamic';

const GlassCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-all ${className}`}
  >
    {children}
  </motion.div>
);

export default function LeaderboardPage() {
  const { user, isLoading } = useCurrentUser();
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'xp' | 'level' | 'streak'>('xp');

  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10000 });

  const filteredPlayers = useMemo(() => {
    if (!leaderboard) return [];
    
    let filtered = leaderboard.filter(player => 
      player.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'xp':
          return b.totalXP - a.totalXP;
        case 'level':
          return b.level - a.level;
        case 'streak':
          return b.streak - a.streak;
        default:
          return 0;
      }
    });

    return filtered;
  }, [leaderboard, searchQuery, sortBy]);

  const currentUserRank = leaderboard?.findIndex(p => p.userId === user?._id) ?? -1;
  const topThree = filteredPlayers.slice(0, 3);
  const remainingPlayers = filteredPlayers.slice(3);
  const activeToday = leaderboard?.filter(p => p.streak > 0).length ?? 0;

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-slate-300" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
    return <span className="text-slate-400 font-bold text-sm">#{rank}</span>;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400/20 to-amber-500/20 border-yellow-500/30';
    if (rank === 2) return 'from-slate-300/20 to-slate-400/20 border-slate-400/30';
    if (rank === 3) return 'from-amber-600/20 to-orange-500/20 border-amber-500/30';
    return 'from-indigo-500/10 to-purple-500/10 border-white/10';
  };

  if (isLoading || !leaderboard) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
          <p className="text-slate-400">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-950">
      <div className="hidden lg:block"><UnifiedSidebar /></div>
      <MobileNav />
      
      <main className="flex-1 overflow-y-auto pt-16 pb-20 lg:pt-12 lg:pb-12 lg:pr-12 lg:pl-4">
        <div className="p-4 lg:p-8 max-w-[1400px] mx-auto">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-linear-to-br from-yellow-400 to-orange-500 shadow-lg shadow-yellow-500/25">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-white">{t.leaderboard.title}</h1>
                <p className="text-slate-400 text-sm">{t.leaderboard.subtitle}</p>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            <GlassCard className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-indigo-400" />
                <span className="text-xs text-slate-400">{t.leaderboard.totalPlayers}</span>
              </div>
              <div className="text-2xl font-bold text-white">{leaderboard.length}</div>
            </GlassCard>

            <GlassCard className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-green-400" />
                <span className="text-xs text-slate-400">{t.leaderboard.activeToday}</span>
              </div>
              <div className="text-2xl font-bold text-white">{activeToday}</div>
            </GlassCard>

            <GlassCard className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span className="text-xs text-slate-400">{t.leaderboard.rank}</span>
              </div>
              <div className="text-2xl font-bold text-white">
                {currentUserRank >= 0 ? `#${currentUserRank + 1}` : '-'}
              </div>
            </GlassCard>

            <GlassCard className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-slate-400">{t.leaderboard.xp}</span>
              </div>
              <div className="text-2xl font-bold text-white">
                {user?.progress?.totalXP || 0}
              </div>
            </GlassCard>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Input
                type="text"
                placeholder={t.leaderboard.searchPlayers}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy('xp')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  sortBy === 'xp' ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                {t.leaderboard.sortByXP}
              </button>
              <button
                onClick={() => setSortBy('level')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  sortBy === 'level' ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                {t.leaderboard.sortByLevel}
              </button>
              <button
                onClick={() => setSortBy('streak')}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  sortBy === 'streak' ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                {t.leaderboard.sortByStreak}
              </button>
            </div>
          </div>

          {/* Top 3 Podium */}
          {topThree.length >= 3 && (
            <div className="mb-10">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                {t.leaderboard.topPerformers}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 2nd Place */}
                <GlassCard className={`bg-linear-to-br ${getRankColor(2)} order-2 md:order-1`}>
                  <div className="text-center">
                    <div className="flex justify-center mb-3">{getRankIcon(2)}</div>
                    <Avatar className="w-20 h-20 mx-auto mb-3 border-2 border-slate-300">
                      <AvatarImage src={topThree[1]?.avatar} />
                      <AvatarFallback className="bg-slate-700 text-white text-lg">
                        {topThree[1]?.username[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg font-bold text-white mb-1">{topThree[1]?.displayName}</h3>
                    <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-300 border-0 mb-2">
                      {t.dashboard.level} {topThree[1]?.level}
                    </Badge>
                    <div className="flex justify-center gap-4 text-sm mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-slate-300">{topThree[1]?.totalXP}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="w-4 h-4 text-orange-400" />
                        <span className="text-slate-300">{topThree[1]?.streak}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>

                {/* 1st Place */}
                <GlassCard className={`bg-linear-to-br ${getRankColor(1)} order-1 md:order-2 md:scale-105`}>
                  <div className="text-center">
                    <div className="flex justify-center mb-3">{getRankIcon(1)}</div>
                    <Avatar className="w-24 h-24 mx-auto mb-3 border-4 border-yellow-400 shadow-lg shadow-yellow-400/30">
                      <AvatarImage src={topThree[0]?.avatar} />
                      <AvatarFallback className="bg-yellow-600 text-white text-xl">
                        {topThree[0]?.username[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-black text-white mb-1">{topThree[0]?.displayName}</h3>
                    <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300 border-0 mb-2">
                      {t.dashboard.level} {topThree[0]?.level}
                    </Badge>
                    <div className="flex justify-center gap-4 text-sm mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-slate-300">{topThree[0]?.totalXP}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="w-4 h-4 text-orange-400" />
                        <span className="text-slate-300">{topThree[0]?.streak}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>

                {/* 3rd Place */}
                <GlassCard className={`bg-linear-to-br ${getRankColor(3)} order-3`}>
                  <div className="text-center">
                    <div className="flex justify-center mb-3">{getRankIcon(3)}</div>
                    <Avatar className="w-20 h-20 mx-auto mb-3 border-2 border-amber-600">
                      <AvatarImage src={topThree[2]?.avatar} />
                      <AvatarFallback className="bg-amber-700 text-white text-lg">
                        {topThree[2]?.username[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg font-bold text-white mb-1">{topThree[2]?.displayName}</h3>
                    <Badge variant="secondary" className="bg-amber-500/20 text-amber-300 border-0 mb-2">
                      {t.dashboard.level} {topThree[2]?.level}
                    </Badge>
                    <div className="flex justify-center gap-4 text-sm mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-slate-300">{topThree[2]?.totalXP}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="w-4 h-4 text-orange-400" />
                        <span className="text-slate-300">{topThree[2]?.streak}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>
          )}

          {/* All Players Table */}
          <div>
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-400" />
              {t.leaderboard.allPlayers}
            </h2>
            <GlassCard className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5 border-b border-white/10">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase">{t.leaderboard.rank}</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase">{t.leaderboard.player}</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase">{t.leaderboard.level}</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase">{t.leaderboard.xp}</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-slate-400 uppercase">{t.leaderboard.streak}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {remainingPlayers.length > 0 ? (
                      remainingPlayers.map((player, idx) => {
                        const isCurrentUser = player.userId === user?._id;
                        const rank = topThree.length + idx + 1;
                        return (
                          <motion.tr
                            key={player.userId}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.02 }}
                            className={`hover:bg-white/5 transition-colors ${
                              isCurrentUser ? 'bg-indigo-500/10 border-l-4 border-indigo-500' : ''
                            }`}
                          >
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                {getRankIcon(rank)}
                                {isCurrentUser && (
                                  <Badge className="bg-indigo-500 text-white text-xs border-0">
                                    {t.dashboard.you}
                                  </Badge>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <Avatar className="w-10 h-10">
                                  <AvatarImage src={player.avatar} />
                                  <AvatarFallback className="bg-slate-700 text-white">
                                    {player.username[0]?.toUpperCase()}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-semibold text-white">{player.displayName}</div>
                                  {player.streak > 0 && (
                                    <div className="flex items-center gap-1 text-xs text-green-400">
                                      <Zap className="w-3 h-3" />
                                      {t.leaderboard.online}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-300 border-0">
                                {player.level}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400" />
                                <span className="text-white font-semibold">{player.totalXP}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <Flame className="w-4 h-4 text-orange-400" />
                                <span className="text-white font-semibold">{player.streak}</span>
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                          {t.leaderboard.noPlayersFound}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
}
