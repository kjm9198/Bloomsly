"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AppShell } from "@/components/layout/app-shell";
import { useCurrentUser, useProgress } from "@/hooks/use-current-user";
import { Trophy, Star, BookOpen, Target, Zap, Gem, Sparkles, Crown, Rocket, CheckCircle, Flame } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useI18n } from "@/providers/i18n-provider";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { useRef } from "react";
import { SkillMastery } from "@/components/profile/skill-mastery";
import { GlobalRanking } from "@/components/profile/global-ranking";

// Achievement icon types
type AchievementIconType = 'star' | 'trophy' | 'target' | 'rocket' | 'flame' | 'crown' | 'zap' | 'gem' | 'sparkles';

// Achievement definitions
const ACHIEVEMENT_DISPLAY: Record<string, { iconType: AchievementIconType; name: string }> = {
  "first-star": { iconType: "star", name: "First Star" },
  "10-stars": { iconType: "star", name: "Star Collector" },
  "25-stars": { iconType: "star", name: "Star Master" },
  "50-stars": { iconType: "sparkles", name: "Star Legend" },
  "100-stars": { iconType: "trophy", name: "Star Champion" },
  "first-level": { iconType: "target", name: "First Steps" },
  "5-levels": { iconType: "rocket", name: "Getting Started" },
  "10-levels": { iconType: "flame", name: "On a Roll" },
  "25-levels": { iconType: "crown", name: "Level Master" },
  "first-optimal": { iconType: "zap", name: "Efficiency Expert" },
  "5-optimal": { iconType: "gem", name: "Optimization Pro" },
  "first-perfect": { iconType: "sparkles", name: "Perfect Score" },
};

// Helper component to render achievement icons
function AchievementIcon({ type, className }: { type: AchievementIconType; className?: string }) {
  const iconMap = {
    star: Star,
    trophy: Trophy,
    target: Target,
    rocket: Rocket,
    flame: Flame,
    crown: Crown,
    zap: Zap,
    gem: Gem,
    sparkles: Sparkles,
  };
  const IconComponent = iconMap[type] || Star;
  return <IconComponent className={className} />;
}

// Magnetic hover effect hook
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

export default function ProfilePage() {
  const { user, isLoading } = useCurrentUser();
  const progress = useProgress();
  const { t } = useI18n();
  
  // Fetch real game stats from Convex
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });
  const leaderboard = useQuery(api.functions.getLeaderboard, { limit: 10000 }); // Get all for ranking

  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  
  // Calculate global rank
  const userRank = leaderboard?.findIndex(p => p.userId === user?._id) ?? -1;
  const globalRank = userRank >= 0 ? userRank + 1 : undefined;
  const totalUsers = leaderboard?.length ?? 1;
  
  // Calculate skill mastery based on game stats
  const skills = [
    { name: "Logic & Problem Solving", mastery: Math.min(5, Math.floor((gameStats?.stats?.completedLevels || 0) / 5)), xpEarned: Math.floor((progress?.totalXP || 0) * 0.3) },
    { name: "Code Efficiency", mastery: Math.min(5, gameStats?.stats?.optimalLevels || 0), xpEarned: Math.floor((progress?.totalXP || 0) * 0.2) },
    { name: "Pattern Recognition", mastery: Math.min(5, Math.floor((gameStats?.stats?.totalStars || 0) / 10)), xpEarned: Math.floor((progress?.totalXP || 0) * 0.25) },
    { name: "Debugging Skills", mastery: Math.min(5, Math.floor((gameStats?.stats?.completedLevels || 0) / 8)), xpEarned: Math.floor((progress?.totalXP || 0) * 0.15) },
    { name: "Code Accuracy", mastery: Math.min(5, gameStats?.stats?.perfectLevels || 0), xpEarned: Math.floor((progress?.totalXP || 0) * 0.1) },
  ];
  
  const userStats = user && progress ? {
    username: user.username || 'student',
    displayName: user.displayName || user.username || 'Student',
    totalXP: progress.totalXP,
    currentLevel: calculateLevel(progress.totalXP),
    completedLessons: gameStats?.stats?.completedLevels || 0,
    totalStars: gameStats?.stats?.totalStars || 0,
    optimalLevels: gameStats?.stats?.optimalLevels || 0,
    perfectLevels: gameStats?.stats?.perfectLevels || 0,
    badges: gameStats?.achievements?.map(a => a.achievementId) || [],
  } : {
    username: "student",
    displayName: "Student",
    totalXP: 0,
    currentLevel: 1,
    completedLessons: 0,
    totalStars: 0,
    optimalLevels: 0,
    perfectLevels: 0,
    badges: [],
  };

  // Data for radial chart
  const xpProgress = (userStats.totalXP % 1000) / 10;
  const chartData = [
    { name: 'XP', value: xpProgress, fill: 'url(#gradient1)' }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500 mx-auto mb-3"></div>
          <p className="text-slate-400 text-sm">{t.common.loading}</p>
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
              <pattern id="neural-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
                <circle cx="0" cy="0" r="1.5" fill="white" />
                <circle cx="60" cy="0" r="1" fill="white" opacity="0.5" />
                <circle cx="0" cy="60" r="1" fill="white" opacity="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#neural-grid)" />
          </svg>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* RESPONSIVE BENTO GRID - Scrollable on mobile, zero-scroll on desktop */}
        <div className="flex-1 p-4 lg:p-6 relative z-10">
          <div className="lg:h-full grid grid-cols-2 lg:grid-cols-12 auto-rows-auto lg:grid-rows-6 gap-3 lg:gap-4 max-w-[1800px] mx-auto pb-4 lg:pb-0">
            
            {/* Row 1: Hero Profile Card - Full width on mobile */}
            <GlassCard className="col-span-2 lg:col-span-8 lg:row-span-1 flex items-center py-3 lg:py-4">
              <div className="flex items-center gap-3 lg:gap-4 w-full">
                <Avatar className="h-12 w-12 lg:h-20 lg:w-20 ring-2 ring-indigo-500/50 shrink-0">
                  <AvatarFallback className="bg-linear-to-br from-indigo-500 to-purple-500 text-white text-lg lg:text-2xl font-black">
                    {userStats.displayName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <h1 className="text-xl lg:text-3xl font-black text-white truncate">
                    {userStats.displayName}
                  </h1>
                  <div className="flex items-center gap-1.5 lg:gap-2 flex-wrap mt-1">
                    <Badge variant="secondary" className="bg-white/10 text-white border-0 text-[10px] lg:text-xs font-semibold">
                      @{userStats.username}
                    </Badge>
                    <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-300 border-0 text-[10px] lg:text-xs font-semibold">
                      {t.dashboard.level} {userStats.currentLevel}
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300 border-0 text-[10px] lg:text-xs font-semibold hidden sm:inline-flex">
                      <Star className="w-3 h-3 mr-1" />
                      {userStats.totalStars} Stars
                    </Badge>
                  </div>
                </div>
                
                {/* XP Progress */}
                <div className="hidden lg:flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="text-xs text-slate-400 uppercase font-semibold">{t.dashboard.totalXP}</div>
                    <div className="text-2xl font-black text-white">{userStats.totalXP.toLocaleString()}</div>
                  </div>
                  <div className="w-14 h-14">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart cx="50%" cy="50%" innerRadius="65%" outerRadius="100%" data={chartData} startAngle={90} endAngle={-270}>
                        <defs>
                          <linearGradient id="gradient1" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#8b5cf6" />
                          </linearGradient>
                        </defs>
                        <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                        <RadialBar background dataKey="value" cornerRadius={10} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Next Mission Preview - Full width on mobile */}
            <Link href="/games" className="col-span-2 lg:col-span-4 lg:row-span-1">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="h-full backdrop-blur-md bg-indigo-600/20 border border-indigo-500/50 rounded-2xl p-3 lg:p-4 flex items-center gap-3 lg:gap-4 cursor-pointer group relative overflow-hidden"
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-linear-to-r from-indigo-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 relative z-10">
                  <Rocket className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0 relative z-10">
                  <div className="text-[10px] lg:text-xs text-indigo-300 uppercase font-bold tracking-wider">Next Mission</div>
                  <div className="text-base lg:text-lg font-black text-white truncate">Continue Learning</div>
                  <div className="text-[10px] lg:text-xs text-slate-400">Level {userStats.completedLessons + 1} awaits →</div>
                </div>
              </motion.div>
            </Link>

            {/* Row 2: 4 Stat Cards - 2x2 grid on mobile */}
            {[
              { icon: Star, value: userStats.totalStars, label: t.achievements.totalStars, gradient: "from-yellow-500 to-amber-500" },
              { icon: CheckCircle, value: userStats.completedLessons, label: t.lessons.completed, gradient: "from-emerald-500 to-teal-500" },
              { icon: Zap, value: userStats.optimalLevels, label: t.profile.successRate, gradient: "from-purple-500 to-pink-500" },
              { icon: Gem, value: userStats.perfectLevels, label: t.lessons.perfectScore, gradient: "from-cyan-500 to-blue-500" },
            ].map((stat, i) => (
              <div key={i} className="col-span-1 lg:col-span-3 lg:row-span-1">
                <GlassCard className="h-full flex flex-col items-center justify-center text-center hover:bg-white/10 transition-all cursor-pointer p-3 lg:p-4">
                  <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-linear-to-br ${stat.gradient} flex items-center justify-center mb-1.5 lg:mb-2`}>
                    <stat.icon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                  </div>
                  <div className="text-xl lg:text-3xl font-black text-white">{stat.value}</div>
                  <div className="text-[9px] lg:text-xs text-slate-400 uppercase font-semibold tracking-wide mt-0.5 lg:mt-1">{stat.label}</div>
                </GlassCard>
              </div>
            ))}

            {/* Achievements - Full width on mobile, 4 cols on desktop */}
            <GlassCard className="col-span-2 lg:col-span-4 lg:row-span-3 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="w-4 h-4 lg:w-5 lg:h-5 text-amber-500" />
                <h3 className="font-bold text-white text-xs lg:text-sm uppercase tracking-wide">{t.achievements.title}</h3>
                <Badge variant="secondary" className="bg-white/10 text-white border-0 text-[10px] lg:text-xs ml-auto">
                  {userStats.badges.length} / 12
                </Badge>
              </div>
              <div className="flex-1">
                <div className="grid grid-cols-4 gap-1.5 lg:gap-2">
                  {userStats.badges.slice(0, 12).map((badgeId) => (
                    <MagneticBadge key={badgeId} badgeId={badgeId} />
                  ))}
                  {[...Array(Math.max(0, 12 - userStats.badges.length))].map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square rounded-lg bg-white/5 border border-white/10 border-dashed flex items-center justify-center">
                      <Star className="w-3 h-3 lg:w-4 lg:h-4 text-slate-600" />
                    </div>
                  ))}
                </div>
              </div>
              <Button variant="ghost" size="sm" asChild className="w-full mt-2 lg:mt-3 text-[10px] lg:text-xs text-indigo-400 hover:text-indigo-300 hover:bg-white/5 h-auto py-1.5">
                <Link href="/profile/achievements">
                  {t.common.viewAll} {t.achievements.title} →
                </Link>
              </Button>
            </GlassCard>

            {/* Skill Mastery - Radar Chart - Full width on mobile */}
            <GlassCard className="col-span-2 lg:col-span-4 lg:row-span-3 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 lg:w-5 lg:h-5 text-purple-400" />
                <h3 className="font-bold text-white text-xs lg:text-sm uppercase tracking-wide">Skill Mastery</h3>
              </div>
              <div className="flex-1 min-h-[150px] lg:min-h-0">
                <SkillMastery skills={skills} />
              </div>
            </GlassCard>

            {/* Global Ranking - Full width on mobile */}
            <GlassCard className="col-span-2 lg:col-span-4 lg:row-span-3 flex flex-col">
              <GlobalRanking 
                rank={globalRank}
                totalUsers={totalUsers}
                currentUserId={user?._id}
                leaderboard={leaderboard?.slice(0, 5)}
              />
            </GlassCard>

            {/* Quick Actions - Full width */}
            <GlassCard className="col-span-2 lg:col-span-12 lg:row-span-1 flex items-center py-2.5 lg:py-4">
              <div className="flex items-center gap-3 lg:gap-6 w-full flex-wrap">
                {/* Quick Actions */}
                <div className="flex items-center gap-1.5 lg:gap-2 flex-wrap">
                  <h3 className="font-bold text-white text-xs lg:text-sm uppercase tracking-wide mr-1 lg:mr-2">{t.dashboard.quickActions}</h3>
                  <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/10 h-auto py-1.5 px-2 lg:px-3">
                    <Link href="/learn" className="gap-1.5 lg:gap-2">
                      <BookOpen className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                      <span className="text-[10px] lg:text-sm">{t.profile.continueLearning}</span>
                    </Link>
                  </Button>
                  <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/10 h-auto py-1.5 px-2 lg:px-3">
                    <Link href="/classes" className="gap-1.5 lg:gap-2">
                      <Target className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                      <span className="text-[10px] lg:text-sm">{t.classes.allClasses}</span>
                    </Link>
                  </Button>
                  <Button variant="ghost" size="sm" asChild className="text-white hover:bg-white/10 h-auto py-1.5 px-2 lg:px-3">
                    <Link href="/settings" className="gap-1.5 lg:gap-2">
                      <Sparkles className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                      <span className="text-[10px] lg:text-sm">{t.settings.title}</span>
                    </Link>
                  </Button>
                </div>

                {/* Divider */}
                <div className="h-8 w-px bg-white/10 hidden lg:block" />

                {/* Recent Activity */}
                <div className="flex-1 hidden lg:flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-400" />
                    <span className="font-bold text-white text-sm">Recent:</span>
                  </div>
                  {[
                    { action: 'Completed Level 3', icon: CheckCircle, color: 'text-emerald-400' },
                    { action: 'Earned 3 Stars', icon: Star, color: 'text-yellow-400' },
                    { action: 'New Achievement', icon: Trophy, color: 'text-amber-400' },
                  ].map((activity, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5">
                      <activity.icon className={`w-3 h-3 ${activity.color}`} />
                      <span className="text-xs text-white">{activity.action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>

          </div>
        </div>
      </div>
    </AppShell>
  );
}

// Glassmorphism Card Component
function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-3 lg:p-4 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}

// Magnetic Badge Component
function MagneticBadge({ badgeId }: { badgeId: string }) {
  const magnetic = useMagneticHover();
  const badge = ACHIEVEMENT_DISPLAY[badgeId as keyof typeof ACHIEVEMENT_DISPLAY];
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            ref={magnetic.ref}
            onMouseMove={magnetic.handleMouseMove}
            onMouseLeave={magnetic.handleMouseLeave}
            style={{ x: magnetic.springX, y: magnetic.springY }}
            whileHover={{ scale: 1.2 }}
            className="aspect-square rounded-lg bg-linear-to-br from-yellow-400/20 to-amber-400/20 border border-yellow-500/30 flex items-center justify-center cursor-pointer group relative"
          >
            <AchievementIcon type={badge?.iconType || 'star'} className="w-4 h-4 text-yellow-400" />
            <div className="absolute inset-0 rounded-lg bg-linear-to-br from-yellow-400/0 to-amber-400/0 group-hover:from-yellow-400/30 group-hover:to-amber-400/30 transition-all" />
          </motion.div>
        </TooltipTrigger>
        <TooltipContent className="bg-slate-900 border-slate-700">
          <p className="font-bold text-xs text-yellow-400">{badge?.name}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
