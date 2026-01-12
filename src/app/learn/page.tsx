'use client';

import { Flame, BookOpen, Star, Sparkles, PlayCircle, Trophy, Target, Rocket } from 'lucide-react';
import Link from 'next/link';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { AppShell } from '@/components/layout/app-shell';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { useI18n } from '@/providers/i18n-provider';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

export default function LearnPage() {
  const { user, isLoading } = useCurrentUser();
  const { t, locale } = useI18n();
  
  const classes = useQuery(api.functions.getClasses, { language: locale });
  const classProgress = useQuery(api.functions.getUserClassProgress, user?._id ? { userId: user._id } : 'skip');
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 5 });

  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  const progress = user?.progress;
  const completedLessonsCount = classProgress?.reduce((acc, cp) => acc + (cp.lessonsCompleted || 0), 0) ?? 0;
  
  // Calculate consistency score (max 100)
  const streakDays = progress?.currentStreak ?? 0;
  const lessonsPerWeek = Math.min(completedLessonsCount / 4, 7); // Assume 4 weeks, cap at 7
  const consistencyScore = Math.min(100, Math.round((streakDays * 5) + (lessonsPerWeek * 3)));
  
  const userData = user && progress ? {
    name: user.displayName || user.username || 'Student',
    level: calculateLevel(progress.totalXP),
    currentXP: progress.totalXP,
    streak: progress.currentStreak,
    completedLessons: completedLessonsCount,
    consistencyScore,
  } : {
    name: 'Student',
    level: 1,
    currentXP: 0,
    streak: 0,
    completedLessons: 0,
    consistencyScore: 0,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AppShell bgClass="bg-slate-950">
      <div className="h-full w-full flex flex-col overflow-y-auto lg:overflow-hidden relative">
        {/* Animated Neural Grid Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
            <defs>
              <pattern id="neural-grid-dash" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
                <circle cx="0" cy="0" r="1.5" fill="white" />
                <circle cx="60" cy="0" r="1" fill="white" opacity="0.5" />
                <circle cx="0" cy="60" r="1" fill="white" opacity="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#neural-grid-dash)" />
          </svg>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* RESPONSIVE BENTO GRID - Scrollable on mobile, zero-scroll on desktop */}
        <div className="flex-1 p-4 lg:p-6 relative z-10">
          <div className="lg:h-full grid grid-cols-2 lg:grid-cols-12 auto-rows-auto lg:grid-rows-6 gap-3 lg:gap-4 max-w-[1800px] mx-auto pb-4 lg:pb-0">
            
            {/* Row 1: Hero Welcome Card (full width mobile, 8 cols desktop) + Consistency Score */}
            <GlassCard className="col-span-2 lg:col-span-8 lg:row-span-1 flex items-center py-3 lg:py-4">
              <div className="flex items-center gap-4 w-full">
                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl shrink-0">
                  <Sparkles className="w-7 h-7 lg:w-8 lg:h-8 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h1 className="text-xl lg:text-2xl font-black text-white truncate">
                    {t.common.welcomeBack}, {userData.name}!
                  </h1>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="secondary" className="bg-white/10 text-white border-0 text-[10px]">
                      {t.dashboard.level} {userData.level}
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-500/20 text-orange-300 border-0 text-[10px]">
                      <Flame className="w-3 h-3 mr-1" />
                      {userData.streak} {t.dashboard.dayStreak}
                    </Badge>
                  </div>
                </div>
                
                <Button size="sm" asChild className="bg-indigo-600 hover:bg-indigo-700 hover:scale-105 transition-transform hidden sm:flex shadow-lg shadow-indigo-500/25 shrink-0">
                  <Link href={'/games'} className="gap-2">
                    <PlayCircle className="w-4 h-4" />
                    {t.dashboard.startLearning}
                  </Link>
                </Button>
              </div>
            </GlassCard>

            {/* Consistency Score Chart */}
            <GlassCard className="col-span-2 lg:col-span-4 lg:row-span-1">
              <div className="flex items-center justify-between h-full">
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Flame className="w-3.5 h-3.5 text-orange-400" />
                    <div className="text-[10px] text-slate-400">Consistency</div>
                  </div>
                  <div className="text-2xl font-black text-white">{userData.consistencyScore}</div>
                  <div className="text-[10px] text-indigo-400">
                    {userData.consistencyScore >= 80 ? 'Excellent!' : 
                     userData.consistencyScore >= 60 ? 'Great!' : 
                     userData.consistencyScore >= 40 ? 'Good!' : 
                     'Keep going!'}
                  </div>
                </div>
                <div className="w-16 h-16">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="100%" data={[{ name: 'Consistency', value: userData.consistencyScore, fill: 'url(#gradientConsistency)' }]} startAngle={90} endAngle={-270}>
                      <defs>
                        <linearGradient id="gradientConsistency" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#f97316" />
                          <stop offset="100%" stopColor="#ef4444" />
                        </linearGradient>
                      </defs>
                      <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                      <RadialBar background dataKey="value" cornerRadius={10} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </GlassCard>

            {/* Row 2: 4 Stat Cards - 2x2 grid on mobile */}
            <div className="col-span-1 lg:col-span-3 lg:row-span-1">
              <GlassCard className="h-full flex flex-col justify-center hover:bg-white/10 transition-all cursor-pointer p-3 lg:p-4">
                <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-linear-to-br from-yellow-500 to-amber-500 flex items-center justify-center mb-2">
                  <Star className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white" />
                </div>
                <div className="text-lg lg:text-xl font-black text-white">{userData.currentXP.toLocaleString()}</div>
                <div className="text-[9px] lg:text-[10px] text-slate-400">{t.dashboard.totalXP}</div>
              </GlassCard>
            </div>
            <div className="col-span-1 lg:col-span-3 lg:row-span-1">
              <GlassCard className="h-full flex flex-col justify-center hover:bg-white/10 transition-all cursor-pointer p-3 lg:p-4">
                <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-linear-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-2">
                  <BookOpen className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white" />
                </div>
                <div className="text-lg lg:text-xl font-black text-white">{userData.completedLessons}</div>
                <div className="text-[9px] lg:text-[10px] text-slate-400">{t.dashboard.lessons}</div>
              </GlassCard>
            </div>
            <div className="col-span-1 lg:col-span-3 lg:row-span-1">
              <GlassCard className="h-full flex flex-col justify-center hover:bg-white/10 transition-all cursor-pointer p-3 lg:p-4">
                <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-linear-to-br from-orange-500 to-red-500 flex items-center justify-center mb-2">
                  <Flame className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white" />
                </div>
                <div className="text-lg lg:text-xl font-black text-white">{userData.streak}</div>
                <div className="text-[9px] lg:text-[10px] text-slate-400">{t.dashboard.streak}</div>
              </GlassCard>
            </div>
            <div className="col-span-1 lg:col-span-3 lg:row-span-1">
              <GlassCard className="h-full flex flex-col justify-center hover:bg-white/10 transition-all cursor-pointer p-3 lg:p-4">
                <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-2">
                  <Trophy className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white" />
                </div>
                <div className="text-lg lg:text-xl font-black text-white">{userData.level}</div>
                <div className="text-[9px] lg:text-[10px] text-slate-400">{t.dashboard.level}</div>
              </GlassCard>
            </div>

            {/* Learning Path - Full width on mobile, 8 cols on desktop */}
            <GlassCard className="col-span-2 lg:col-span-8 lg:row-span-3 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 lg:w-5 lg:h-5 text-indigo-400" />
                  <h3 className="font-bold text-white text-xs lg:text-sm">{t.dashboard.yourLearningPath}</h3>
                </div>
                <Button variant="ghost" size="sm" asChild className="text-[10px] lg:text-xs text-indigo-400 hover:text-indigo-300 h-auto py-1 px-2">
                  <Link href="/classes">{t.dashboard.viewAll} →</Link>
                </Button>
              </div>
              <div className="flex-1 space-y-2 overflow-hidden">
                {classes?.slice(0, 5).map((cls) => {
                  const cp = classProgress?.find(p => p.classId === cls._id);
                  const lessonsCompleted = cp?.lessonsCompleted ?? 0;
                  const totalLessons = cls.totalLessons ?? 5;
                  const progressPercent = Math.round((lessonsCompleted / totalLessons) * 100);
                  
                  return (
                    <Link key={cls._id} href={`/classes/${cls._id}`}>
                      <motion.div 
                        className="flex items-center gap-3 p-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all cursor-pointer group backdrop-blur-sm"
                        whileHover={{ x: 4, scale: 1.01 }}
                      >
                        <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
                          <BookOpen className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs lg:text-sm font-bold text-white truncate">{cls.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Progress value={progressPercent} className="h-1 lg:h-1.5 flex-1" />
                            <span className="text-[9px] lg:text-[10px] text-slate-400">{lessonsCompleted}/{totalLessons}</span>
                          </div>
                        </div>
                        <Badge variant="secondary" className={`text-[9px] lg:text-[10px] ${progressPercent === 100 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white'}`}>
                          {progressPercent}%
                        </Badge>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </GlassCard>

            {/* Leaderboard - Full width on mobile, 4 cols on desktop */}
            <GlassCard className="col-span-2 lg:col-span-4 lg:row-span-4 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="w-4 h-4 lg:w-5 lg:h-5 text-amber-500" />
                <h3 className="font-bold text-white text-xs lg:text-sm">{t.dashboard.topPlayers}</h3>
              </div>
              <div className="flex-1 space-y-1.5 lg:space-y-2 overflow-hidden">
                {leaderboard?.slice(0, 10).map((player, index) => {
                  const isCurrentUser = user?._id === player.userId;
                  return (
                    <motion.div
                      key={player.userId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`flex items-center gap-2 p-1.5 lg:p-2 rounded-lg ${isCurrentUser ? 'bg-indigo-500/20 border border-indigo-500/50' : 'hover:bg-white/5'}`}
                    >
                      <div className={`flex items-center justify-center w-5 h-5 lg:w-6 lg:h-6 rounded-full text-[10px] lg:text-xs font-bold shrink-0 ${
                        index === 0 ? 'bg-amber-500 text-white' :
                        index === 1 ? 'bg-slate-400 text-white' :
                        index === 2 ? 'bg-orange-600 text-white' :
                        'bg-slate-700 text-slate-300'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] lg:text-xs font-semibold text-white truncate">
                          {player.displayName}
                          {isCurrentUser && <span className="text-[9px] lg:text-[10px] text-indigo-400 ml-1">({t.dashboard.you})</span>}
                        </p>
                        <p className="text-[9px] lg:text-[10px] text-slate-400">{player.totalXP.toLocaleString()} XP</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <Button variant="ghost" size="sm" asChild className="w-full mt-2 text-[10px] lg:text-xs text-indigo-400 hover:text-indigo-300 h-auto py-1.5">
                <Link href="/leaderboard">{t.dashboard.viewAllLeaderboard} →</Link>
              </Button>
            </GlassCard>

            {/* Daily Mission - Full width on both mobile and desktop */}
            <GlassCard className="col-span-2 lg:col-span-8 lg:row-span-1 flex items-center py-2.5 lg:py-4">
              <div className="flex items-center gap-3 lg:gap-4 w-full">
                <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-linear-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shrink-0">
                  <Rocket className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs lg:text-sm font-bold text-white">Daily Mission</h3>
                  <p className="text-[9px] lg:text-[10px] text-slate-400">Complete 3 lessons for bonus XP</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex gap-0.5 lg:gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className={`w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full ${i < userData.completedLessons % 3 ? 'bg-emerald-500' : 'bg-white/20'}`} />
                    ))}
                  </div>
                  <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 border-0 text-[9px] lg:text-[10px] px-1.5 lg:px-2">
                    +100 XP
                  </Badge>
                </div>
              </div>
            </GlassCard>

          </div>
        </div>
      </div>
    </AppShell>
  );
}

// Glassmorphism Card
function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-4 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
