'use client';

import { Flame, BookOpen, Star, Zap, Sparkles, PlayCircle, Trophy, TrendingUp, Target, Rocket } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { UnifiedSidebar } from '@/components/layout/unified-sidebar';
import { MobileNav } from '@/components/layout/mobile-nav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useI18n } from '@/providers/i18n-provider';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { useRef } from 'react';

// Magnetic hover hook
function useMagneticHover() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.1);
    y.set((e.clientY - centerY) * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, springX, springY, handleMouseMove, handleMouseLeave };
}

export default function LearnPage() {
  const { user, isLoading } = useCurrentUser();
  const { t, locale } = useI18n();
  
  const classes = useQuery(api.functions.getClasses, { language: locale });
  const classProgress = useQuery(api.functions.getUserClassProgress, user?._id ? { userId: user._id } : 'skip');
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 5 });

  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  const progress = user?.progress;
  const completedLessonsCount = classProgress?.reduce((acc, cp) => acc + (cp.lessonsCompleted || 0), 0) ?? 0;
  
  // Find in-progress or next available class
  const inProgressClass = classProgress?.find(cp => cp.status === 'in_progress');
  const nextClass = inProgressClass 
    ? classes?.find(c => c._id === inProgressClass.classId)
    : classes?.find(c => {
        const cp = classProgress?.find(p => p.classId === c._id);
        return !cp || cp.status === 'available';
      });
  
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
    <div className="flex min-h-screen bg-slate-950">
      <div className="hidden lg:block"><UnifiedSidebar /></div>
      <MobileNav />
      
      <main className="flex-1 overflow-y-auto pt-16 pb-20 lg:pt-12 lg:pb-12 lg:pr-12 lg:pl-4">
        <div className="p-4 lg:p-6 max-w-[1600px] mx-auto">
          
          {/* Compact Bento Grid */}
          <div className="grid grid-cols-12 gap-3 lg:gap-4">
            
            {/* Hero Welcome Card - Enhanced with Lesson Progress */}
            <GlassCard className="col-span-12 lg:col-span-8 hover:scale-[1.02] transition-transform">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl">
                  <Sparkles className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h1 className="text-2xl lg:text-3xl font-black text-white mb-1">
                    {t.common.welcomeBack}, {userData.name}!
                  </h1>
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <Badge variant="secondary" className="bg-white/10 text-white border-0 text-xs">
                      {t.dashboard.level} {userData.level}
                    </Badge>
                    <Badge variant="secondary" className="bg-orange-500/20 text-orange-300 border-0 text-xs">
                      <Flame className="w-3 h-3 mr-1" />
                      {userData.streak} {t.dashboard.dayStreak}
                    </Badge>
                  </div>
                  
                  {/* Current Lesson Progress */}
                  {nextClass && inProgressClass && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs text-slate-400 truncate">
                          {nextClass.name}
                        </p>
                        <span className="text-[10px] text-indigo-400 font-semibold">
                          {inProgressClass.lessonsCompleted}/{inProgressClass.totalLessons}
                        </span>
                      </div>
                      <Progress 
                        value={(inProgressClass.lessonsCompleted / inProgressClass.totalLessons) * 100} 
                        className="h-1.5 bg-white/10"
                      />
                    </div>
                  )}
                </div>
                
                <Button size="lg" asChild className="bg-indigo-600 hover:bg-indigo-700 hover:scale-105 transition-transform hidden sm:flex shadow-lg shadow-indigo-500/25">
                  <Link href={'/games'} className="gap-2">
                    <PlayCircle className="w-5 h-5" />
                    {t.dashboard.startLearning}
                  </Link>
                </Button>
              </div>
            </GlassCard>

            {/* Consistency Score Chart */}
            <GlassCard className="col-span-12 lg:col-span-4 hover:scale-[1.02] transition-transform">
              <div className="flex items-center justify-between h-full">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Flame className="w-3.5 h-3.5 text-orange-400" />
                    <div className="text-xs text-slate-400">Consistency</div>
                  </div>
                  <div className="text-3xl font-black text-white">{userData.consistencyScore}</div>
                  <div className="text-xs text-indigo-400 mt-1">
                    {userData.consistencyScore >= 80 ? 'Excellent!' : 
                     userData.consistencyScore >= 60 ? 'Great!' : 
                     userData.consistencyScore >= 40 ? 'Good!' : 
                     'Keep going!'}
                  </div>
                </div>
                <div className="w-20 h-20">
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

            {/* Stats Cards */}
            <StatCard icon={Star} label={t.dashboard.totalXP} value={userData.currentXP} gradient='from-yellow-500 to-amber-500' />
            <StatCard icon={BookOpen} label={t.dashboard.lessons} value={userData.completedLessons} gradient='from-emerald-500 to-teal-500' />
            <StatCard icon={Flame} label={t.dashboard.streak} value={userData.streak} gradient='from-orange-500 to-red-500' />
            <StatCard icon={Trophy} label={t.dashboard.level} value={userData.level} gradient='from-purple-500 to-pink-500' />

            {/* Learning Path */}
            <GlassCard className='col-span-12 lg:col-span-8 hover:scale-[1.01] transition-transform'>
              <div className='flex items-center justify-between mb-3'>
                <div className='flex items-center gap-2'>
                  <Target className='w-5 h-5 text-indigo-400' />
                  <h3 className='font-bold text-white text-sm'>{t.dashboard.yourLearningPath}</h3>
                </div>
                <Button variant='ghost' size='sm' asChild className='text-xs text-indigo-400 hover:text-indigo-300'>
                  <Link href='/classes'>{t.dashboard.viewAll} →</Link>
                </Button>
              </div>
              <div className='space-y-2'>
                {classes?.slice(0, 3).map((cls) => {
                  const cp = classProgress?.find(p => p.classId === cls._id);
                  const lessonsCompleted = cp?.lessonsCompleted ?? 0;
                  const totalLessons = cls.totalLessons ?? 5;
                  const progressPercent = Math.round((lessonsCompleted / totalLessons) * 100);
                  
                  return (
                    <Link key={cls._id} href={`/classes/${cls._id}`}>
                      <motion.div 
                        className='flex items-center gap-3 p-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all cursor-pointer group backdrop-blur-sm'
                        whileHover={{ x: 4, scale: 1.01 }}
                      >
                        <div className='w-10 h-10 rounded-lg bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0'>
                          <BookOpen className='w-5 h-5 text-white' />
                        </div>
                        <div className='flex-1 min-w-0'>
                          <h4 className='text-sm font-bold text-white truncate'>{cls.name}</h4>
                          <div className='flex items-center gap-2 mt-1'>
                            <Progress value={progressPercent} className='h-1.5 flex-1' />
                            <span className='text-[10px] text-slate-400'>{lessonsCompleted}/{totalLessons}</span>
                          </div>
                        </div>
                        <Badge variant='secondary' className={`text-[10px] ${progressPercent === 100 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white'}`}>
                          {progressPercent}%
                        </Badge>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </GlassCard>

            {/* Mini Leaderboard */}
            <GlassCard className='col-span-12 lg:col-span-4 hover:scale-[1.01] transition-transform'>
              <div className='flex items-center gap-2 mb-3'>
                <Trophy className='w-5 h-5 text-amber-500' />
                <h3 className='font-bold text-white text-sm'>{t.dashboard.topPlayers}</h3>
              </div>
              <div className='space-y-2'>
                {leaderboard?.slice(0, 5).map((player, index) => {
                  const isCurrentUser = user?._id === player.userId;
                  return (
                    <motion.div
                      key={player.userId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center gap-2 p-2 rounded-lg ${isCurrentUser ? 'bg-indigo-500/20 border border-indigo-500/50' : 'hover:bg-white/5'}`}
                    >
                      <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                        index === 0 ? 'bg-amber-500 text-white' :
                        index === 1 ? 'bg-slate-400 text-white' :
                        index === 2 ? 'bg-orange-600 text-white' :
                        'bg-slate-700 text-slate-300'
                      }`}>
                        {index + 1}
                      </div>
                      <div className='flex-1 min-w-0'>
                        <p className='text-xs font-semibold text-white truncate'>
                          {player.displayName}
                          {isCurrentUser && <span className='text-[10px] text-indigo-400 ml-1'>({t.dashboard.you})</span>}
                        </p>
                        <p className='text-[10px] text-slate-400'>{player.totalXP} XP</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <Button variant='ghost' size='sm' asChild className='w-full mt-2 text-xs text-indigo-400 hover:text-indigo-300'>
                <Link href='/leaderboard'>{t.dashboard.viewAllLeaderboard} →</Link>
              </Button>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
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

// Compact Stat Card
function StatCard({ icon: Icon, label, value, gradient }: { icon: any; label: string; value: number; gradient: string }) {
  const magnetic = useMagneticHover();
  
  return (
    <motion.div
      ref={magnetic.ref}
      onMouseMove={magnetic.handleMouseMove}
      onMouseLeave={magnetic.handleMouseLeave}
      style={{ x: magnetic.springX, y: magnetic.springY }}
      className='col-span-6 lg:col-span-3'
    >
      <GlassCard className='cursor-pointer hover:bg-white/10 transition-all'>
        <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${gradient} flex items-center justify-center mb-2`}>
          <Icon className='w-5 h-5 text-white' />
        </div>
        <div className='text-2xl font-black text-white'>{value.toLocaleString()}</div>
        <div className='text-xs text-slate-400'>{label}</div>
      </GlassCard>
    </motion.div>
  );
}
