"use client";

import Link from "next/link";
import { formatTotalTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { useCurrentUser, useProgress } from "@/hooks/use-current-user";
import { Trophy, Star, Flame, BookOpen, Clock, TrendingUp, Award, Calendar, Mail, Settings as SettingsIcon, Target, Zap, Gem, Sparkles, Crown, Rocket, CheckCircle, Gamepad2 } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/providers/i18n-provider";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";

// Achievement icon types for Lucide rendering
type AchievementIconType = 'star' | 'trophy' | 'target' | 'rocket' | 'flame' | 'crown' | 'zap' | 'gem' | 'sparkles';

// Achievement definitions with Lucide icon types
const ACHIEVEMENT_DISPLAY: Record<string, { iconType: AchievementIconType; name: string; description: string }> = {
  "first-star": { iconType: "star", name: "First Star", description: "Earn your first star" },
  "10-stars": { iconType: "star", name: "Star Collector", description: "Collect 10 stars" },
  "25-stars": { iconType: "star", name: "Star Master", description: "Collect 25 stars" },
  "50-stars": { iconType: "sparkles", name: "Star Legend", description: "Collect 50 stars" },
  "100-stars": { iconType: "trophy", name: "Star Champion", description: "Collect 100 stars" },
  "first-level": { iconType: "target", name: "First Steps", description: "Complete your first level" },
  "5-levels": { iconType: "rocket", name: "Getting Started", description: "Complete 5 levels" },
  "10-levels": { iconType: "flame", name: "On a Roll", description: "Complete 10 levels" },
  "25-levels": { iconType: "crown", name: "Level Master", description: "Complete 25 levels" },
  "first-optimal": { iconType: "zap", name: "Efficiency Expert", description: "Complete a level with optimal moves" },
  "5-optimal": { iconType: "gem", name: "Optimization Pro", description: "Complete 5 levels with optimal moves" },
  "first-perfect": { iconType: "sparkles", name: "Perfect Score", description: "Get 3 stars with optimal moves" },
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

export default function ProfilePage() {
  const { user, isLoading } = useCurrentUser();
  const progress = useProgress();
  const { t, locale } = useI18n();
  
  // Fetch real game stats from Convex
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });

  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  
  // Get date format based on locale
  const getDateLocale = () => {
    switch(locale) {
      case 'vi': return 'vi-VN';
      case 'pl': return 'pl-PL';
      default: return 'en-US';
    }
  };
  
  const userStats = user && progress ? {
    username: user.username || 'student',
    email: user.email || '',
    displayName: user.displayName || user.username || 'Student',
    joinedDate: user.createdAt ? new Date(user.createdAt) : new Date(),
    totalXP: progress.totalXP,
    currentLevel: calculateLevel(progress.totalXP),
    completedLessons: gameStats?.stats?.completedLevels || 0,
    completedExercises: gameStats?.stats?.totalAttempts || 0,
    totalTimeSpent: (gameStats?.stats?.estimatedMinutes || 0) * 60, // Convert to seconds
    streakDays: progress.currentStreak,
    averageScore: gameStats?.stats?.avgScore || 0,
    totalStars: gameStats?.stats?.totalStars || 0,
    optimalLevels: gameStats?.stats?.optimalLevels || 0,
    perfectLevels: gameStats?.stats?.perfectLevels || 0,
    badges: gameStats?.achievements?.map(a => a.achievementId) || [],
  } : {
    username: "student",
    email: "student@example.com",
    displayName: "Student",
    joinedDate: new Date(),
    totalXP: 0,
    currentLevel: 1,
    completedLessons: 0,
    completedExercises: 0,
    totalTimeSpent: 0,
    streakDays: 0,
    averageScore: 0,
    totalStars: 0,
    optimalLevels: 0,
    perfectLevels: 0,
    badges: [],
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">{t.profile.loadingProfile}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Desktop Sidebar - Hidden on mobile */}
      <div className="hidden lg:block">
        <UnifiedSidebar />
      </div>
      
      {/* Mobile Navigation */}
      <MobileNav />
      
      <main className="flex-1 overflow-y-auto pt-20 pb-24 lg:pt-0 lg:pb-0">
        {/* Modern Top Navbar */}
        <nav className="hidden lg:block sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {t.profile.myProfile}
                </h2>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link href="/settings" className="gap-2">
                  <SettingsIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.settings.title}</span>
                </Link>
              </Button>
            </div>
          </div>
        </nav>

        <div className="p-4 sm:p-8 lg:p-16 space-y-8 sm:space-y-12 lg:space-y-20">
          {/* Profile Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-xl bg-linear-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
              <CardContent className="p-4 sm:p-6 lg:p-8">
                <div className="flex flex-col items-center gap-4 sm:gap-6 lg:flex-row lg:items-start">
                  {/* Avatar */}
                  <Avatar className="h-20 w-20 sm:h-24 sm:w-24 ring-4 ring-emerald-500/20 shadow-2xl">
                    <AvatarFallback className="bg-linear-to-br from-emerald-500 to-teal-500 text-white text-2xl sm:text-3xl font-black">
                      {userStats.displayName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  {/* Profile Info */}
                  <div className="flex-1 text-center lg:text-left space-y-2 sm:space-y-3">
                    <div>
                      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-1 sm:mb-2">
                        {userStats.displayName}
                      </h1>
                      <div className="flex items-center gap-3 justify-center lg:justify-start flex-wrap">
                        <Badge variant="secondary" className="gap-1 text-sm">
                          <Mail className="w-3 h-3" />
                          @{userStats.username}
                        </Badge>
                        <Badge variant="secondary" className="gap-1 text-sm">
                          <Calendar className="w-3 h-3" />
                          {t.profile.joined} {userStats.joinedDate.toLocaleDateString(getDateLocale(), {
                            year: "numeric",
                            month: "long",
                          })}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 justify-center lg:justify-start pt-2">
                      <div className="text-center">
                        <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                          {userStats.currentLevel}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                          Level
                        </div>
                      </div>
                      <Separator orientation="vertical" className="h-12" />
                      <div className="text-center">
                        <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
                          {userStats.totalXP.toLocaleString()}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                          Total XP
                        </div>
                      </div>
                      <Separator orientation="vertical" className="h-12" />
                      <div className="text-center">
                        <div className="text-2xl font-black text-orange-600 dark:text-orange-400">
                          {userStats.streakDays}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                          Day Streak
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button size="lg" asChild className="shadow-lg hover:shadow-xl transition-all hover:scale-105">
                    <Link href="/learn" className="gap-2">
                      <Star className="w-5 h-5" />
                      {t.profile.continueLearning}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg bg-linear-to-br from-blue-50 to-cyan-100 dark:from-blue-900/20 dark:to-cyan-900/20">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-blue-900 dark:text-blue-100 uppercase tracking-wide">
                    {t.dashboard.totalXP}
                  </CardTitle>
                  <Star className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-1">
                  <p className="text-4xl font-black text-blue-900 dark:text-blue-100">
                    {userStats.totalXP.toLocaleString()}
                  </p>
                  <p className="text-xs font-medium text-blue-700 dark:text-blue-300">
                    {t.profile.experiencePoints}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-linear-to-br from-purple-50 to-violet-100 dark:from-purple-900/20 dark:to-violet-900/20">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-purple-900 dark:text-purple-100 uppercase tracking-wide">
                    {t.dashboard.level}
                  </CardTitle>
                  <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-1">
                  <p className="text-4xl font-black text-purple-900 dark:text-purple-100">
                    {userStats.currentLevel}
                  </p>
                  <p className="text-xs font-medium text-purple-700 dark:text-purple-300">
                    {t.profile.advancement}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-linear-to-br from-emerald-50 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-emerald-900 dark:text-emerald-100 uppercase tracking-wide">
                    {t.profile.lessonsLabel}
                  </CardTitle>
                  <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-1">
                  <p className="text-4xl font-black text-emerald-900 dark:text-emerald-100">
                    {userStats.completedLessons}
                  </p>
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    {t.profile.completed}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-linear-to-br from-orange-50 to-red-100 dark:from-orange-900/20 dark:to-red-900/20">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-orange-900 dark:text-orange-100 uppercase tracking-wide">
                    {t.profile.time}
                  </CardTitle>
                  <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-1">
                  <p className="text-4xl font-black text-orange-900 dark:text-orange-100">
                    {Math.round(userStats.totalTimeSpent / 3600)}h
                  </p>
                  <p className="text-xs font-medium text-orange-700 dark:text-orange-300">
                    {formatTotalTime(userStats.totalTimeSpent)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievement Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Streak Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <Flame className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{t.profile.currentStreak}</CardTitle>
                    <CardDescription>Keep your learning momentum going!</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <p className="text-5xl font-black text-orange-600 dark:text-orange-400">
                    {userStats.streakDays}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{t.profile.days}</p>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {userStats.streakDays > 0 ? t.profile.keepItUp : t.profile.completeToStart}
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Progress to 30 days</span>
                    <span className="font-semibold text-orange-600 dark:text-orange-400">
                      {Math.min(userStats.streakDays, 30)}/30
                    </span>
                  </div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-linear-to-r from-orange-500 to-red-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((userStats.streakDays / 30) * 100, 100)}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Average Score Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{t.profile.averageScore}</CardTitle>
                    <CardDescription>Your overall performance</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <p className="text-5xl font-black text-blue-600 dark:text-blue-400">
                    {userStats.averageScore}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">%</p>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {userStats.averageScore > 0 ? t.profile.outstandingScore : t.profile.completeQuizzes}
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Target: 90%</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      {userStats.averageScore}%
                    </span>
                  </div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-linear-to-r from-blue-500 to-purple-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${userStats.averageScore}%` }}
                      transition={{ duration: 1, delay: 0.7 }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Badges Section */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-500" />
                    {t.profile.badges}
                  </CardTitle>
                  <CardDescription>
                    {userStats.badges.length > 0 
                      ? `${userStats.badges.length} achievements unlocked!` 
                      : "Complete levels to unlock achievements"}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {/* Unlocked Badges */}
                {userStats.badges.map((badgeId) => {
                  const badge = ACHIEVEMENT_DISPLAY[badgeId as keyof typeof ACHIEVEMENT_DISPLAY];
                  return (
                    <motion.div
                      key={badgeId}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="rounded-2xl bg-linear-to-br from-yellow-100 to-amber-100 dark:from-yellow-900/30 dark:to-amber-900/30 p-4 text-center border-2 border-yellow-300 dark:border-yellow-700/50 shadow-lg hover:scale-105 transition-transform"
                    >
                      <div className="w-12 h-12 rounded-xl bg-linear-to-br from-amber-400 to-yellow-500 flex items-center justify-center mb-3">
                        <AchievementIcon type={badge?.iconType || 'star'} className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                        {badge?.name || badgeId}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {badge?.description || "Achievement unlocked!"}
                      </p>
                    </motion.div>
                  );
                })}

                {/* Locked Badges - show what's available to unlock */}
                {Object.entries(ACHIEVEMENT_DISPLAY)
                  .filter(([id]) => !userStats.badges.includes(id))
                  .slice(0, Math.max(0, 4 - userStats.badges.length)) // Show up to 4 total
                  .map(([id, badge]) => (
                  <div
                    key={`locked-${id}`}
                    className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-4 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 opacity-60"
                  >
                    <div className="w-12 h-12 rounded-xl bg-slate-300 dark:bg-slate-600 flex items-center justify-center mb-3">
                      <AchievementIcon type={badge.iconType} className="w-7 h-7 text-slate-400 dark:text-slate-500" />
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1">
                      {badge.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {badge.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Game Stats Card - New section */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Gamepad2 className="w-5 h-5 text-emerald-500" />
                    Game Progress
                  </CardTitle>
                  <CardDescription>Your Code Adventure statistics</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-yellow-100 dark:bg-yellow-800/30 flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div className="text-3xl font-black text-yellow-600 dark:text-yellow-400">
                    {userStats.totalStars}
                  </div>
                  <div className="text-sm text-yellow-700 dark:text-yellow-300">Total Stars</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-emerald-100 dark:bg-emerald-800/30 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                    {userStats.completedLessons}
                  </div>
                  <div className="text-sm text-emerald-700 dark:text-emerald-300">Levels Done</div>
                </div>
                <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-purple-100 dark:bg-purple-800/30 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-purple-500" />
                  </div>
                  <div className="text-3xl font-black text-purple-600 dark:text-purple-400">
                    {userStats.optimalLevels}
                  </div>
                  <div className="text-sm text-purple-700 dark:text-purple-300">Optimal Solves</div>
                </div>
                <div className="p-4 rounded-xl bg-pink-50 dark:bg-pink-900/20 text-center">
                  <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-pink-100 dark:bg-pink-800/30 flex items-center justify-center">
                    <Gem className="w-6 h-6 text-pink-500" />
                  </div>
                  <div className="text-3xl font-black text-pink-600 dark:text-pink-400">
                    {userStats.perfectLevels}
                  </div>
                  <div className="text-sm text-pink-700 dark:text-pink-300">Perfect (3★ + Optimal)</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Stats Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
                {t.profile.detailedStats}
              </CardTitle>
              <CardDescription>Your complete learning analytics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="font-medium text-slate-900 dark:text-white">{t.profile.exercisesCompleted}</span>
                  </div>
                  <span className="font-bold text-xl text-blue-600 dark:text-blue-400">
                    {userStats.completedExercises}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span className="font-medium text-slate-900 dark:text-white">{t.profile.successRate}</span>
                  </div>
                  <span className="font-bold text-xl text-emerald-600 dark:text-emerald-400">
                    {userStats.averageScore}%
                  </span>
                </div>

                <div className="flex justify-between items-center py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <span className="font-medium text-slate-900 dark:text-white">{t.profile.totalTimeInvested}</span>
                  </div>
                  <span className="font-bold text-xl text-purple-600 dark:text-purple-400">
                    {formatTotalTime(userStats.totalTimeSpent)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
