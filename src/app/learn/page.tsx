'use client';

import { Flame, BookOpen, Star, ChevronRight, Zap, Sparkles, PlayCircle, Trophy, Medal } from 'lucide-react';
import Link from 'next/link';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { UnifiedSidebar } from '@/components/layout/unified-sidebar';
import { MobileNav } from '@/components/layout/mobile-nav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { useI18n } from '@/providers/i18n-provider';
import { SproutlyLogo } from '@/components/ui/sproutly-logo';
import { useCustomCursor } from '@/components/ui/custom-cursor';
import { 
  containerVariants,
  fadeUpVariants,
  cardHoverVariants,
  buttonHoverVariants,
  statCounterVariants,
  glowVariants
} from '@/lib/animations';

export default function LearnPage() {
  // Enable custom cursor on desktop
  useCustomCursor();
  
  const { user, isLoading } = useCurrentUser();
  const { t, locale } = useI18n();
  
  // Fetch classes from Convex with user's language preference
  const classes = useQuery(
    api.functions.getClasses,
    { language: locale }
  );
  
  // Get user's class progress
  const classProgress = useQuery(
    api.functions.getUserClassProgress,
    user?._id ? { userId: user._id } : 'skip'
  );
  
  // Get leaderboard data
  const leaderboard = useQuery(
    api.functions.getLeaderboard,
    { limit: 10 }
  );

  // Calculate level from XP (every 1000 XP = 1 level)
  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  
  // Get user's progress (single track now)
  const progress = user?.progress;
  
  // Calculate completed lessons count from classProgress
  const completedLessonsCount = classProgress?.reduce((acc, cp) => acc + (cp.lessonsCompleted || 0), 0) ?? 0;
  
  // Use real user data - no hardcoded values
  const userData = user && progress ? {
    name: user.displayName || user.username || 'Student',
    level: calculateLevel(progress.totalXP),
    currentXP: progress.totalXP,
    nextLevelXP: calculateLevel(progress.totalXP) * 1000,
    streak: progress.currentStreak,
    completedLessons: completedLessonsCount,
  } : {
    name: 'Student',
    level: 1,
    currentXP: 0,
    nextLevelXP: 1000,
    streak: 0,
    completedLessons: 0,
  };

  // Calculate success score (percentage of progress)
  const successScore = Math.min(100, Math.round((userData.currentXP % 1000) / 10));

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  // Get first available lesson from classes
  const firstClass = classes?.[0];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar - Hidden on mobile */}
      <div className="hidden lg:block">
        <UnifiedSidebar />
      </div>
      
      {/* Mobile Navigation */}
      <MobileNav />
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden pt-16 pb-20 lg:pt-0 lg:pb-0">
        <div className="h-full max-w-7xl mx-auto px-4 py-4 lg:px-12 lg:py-12 lg:ml-8 lg:mr-6 overflow-y-auto">
          
          {/* Hero Greeting Section */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mb-8 lg:mb-12"
          >
            <motion.div
              variants={glowVariants}
              initial="rest"
              whileHover="hover"
            >
              <Card className="overflow-hidden border-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-xl cursor-pointer">
              <CardContent className="p-6 lg:p-10">
                <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8 lg:justify-between">
                  <div className="flex items-center gap-4 lg:gap-6 flex-1">
                    {/* Mascot/Avatar */}
                    <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg border-0 shrink-0">
                      <SproutlyLogo className="w-10 h-10 lg:w-12 lg:h-12 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h1 className="text-2xl lg:text-3xl font-bold mb-3 tracking-tight">
                        {t.dashboard.subtitle}, {userData.name}!
                      </h1>
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge className="bg-white/20 text-white border-0 hover:bg-white/30 text-sm py-1.5 px-3">
                          {t.dashboard.level} {userData.level}
                        </Badge>
                        <Badge className="bg-white/20 text-white border-0 hover:bg-white/30 text-sm py-1.5 px-3">
                          <Flame className="w-4 h-4 mr-1.5" />
                          {userData.streak} {t.dashboard.dayStreak}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  {/* Primary Action Button - HERO HIERARCHY */}
                  <motion.div
                    variants={buttonHoverVariants}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <Button 
                      size="lg" 
                      asChild 
                      className="bg-white text-indigo-600 hover:bg-white/95 shadow-2xl font-bold px-8 py-6 h-auto text-base shrink-0"
                    >
                      <Link href={firstClass ? `/classes/${firstClass._id}` : '/classes'} className="gap-3">
                        <PlayCircle className="w-5 h-5" />
                        {userData.completedLessons === 0 ? t.dashboard.startLearning : t.dashboard.continueLesson}
                      </Link>
                    </Button>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8 lg:mb-12"
          >
            {/* XP Card */}
            <motion.div 
              variants={statCounterVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >\n              <Card className="border-0 bg-card/50 backdrop-blur h-full cursor-pointer shadow-lg">

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-2">{userData.currentXP}</p>
                  <p className="text-sm text-muted-foreground">{t.dashboard.totalXP}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Streak Card */}
            <motion.div 
              variants={statCounterVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-0 bg-card/50 backdrop-blur h-full cursor-pointer shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                      <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-2">{userData.streak}</p>
                  <p className="text-sm text-muted-foreground">{t.dashboard.streak}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Lessons Card */}
            <motion.div 
              variants={statCounterVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-0 bg-card/50 backdrop-blur h-full cursor-pointer shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-2">{userData.completedLessons}</p>
                  <p className="text-sm text-muted-foreground">{t.lessons.lesson}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Level Card */}
            <motion.div 
              variants={statCounterVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-0 bg-card/50 backdrop-blur h-full cursor-pointer shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                      <Star className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-foreground mb-2">{userData.level}</p>
                  <p className="text-sm text-muted-foreground">{t.dashboard.level}</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Left Column - Tasks/Activity */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-2"
            >
              {/* Continue Learning Card */}
              <motion.div
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="border-0 bg-card/50 backdrop-blur cursor-pointer shadow-lg">
                <CardHeader className="pb-6 pt-6 px-6">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-bold text-foreground">{t.dashboard.yourLearningPath}</CardTitle>
                    <Link href="/classes">
                      <Badge variant="outline" className="cursor-pointer hover:bg-accent text-xs">
                        {t.dashboard.viewAll} <ChevronRight className="w-3 h-3 ml-1" />
                      </Badge>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 px-6 pb-6">
                  {classes?.slice(0, 2).map((cls) => {
                    const cp = classProgress?.find(p => p.classId === cls._id);
                    const lessonsCompleted = cp?.lessonsCompleted ?? 0;
                    const totalLessons = cls.totalLessons ?? 5;
                    const progressPercent = Math.round((lessonsCompleted / totalLessons) * 100);
                    const statusKey = progressPercent === 100 ? 'completed' : progressPercent > 0 ? 'inProgress' : 'notStarted';
                    const status = t.dashboard[statusKey];
                    
                    return (
                      <Link key={cls._id} href={`/classes/${cls._id}`}>
                        <motion.div 
                          className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent/50 transition-all cursor-pointer group"
                          whileHover={{ x: 2 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="w-10 h-10 rounded-lg bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-sm shrink-0">
                            <BookOpen className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="text-sm font-semibold text-foreground truncate pr-2">{cls.name}</h3>
                              <Badge 
                                variant={statusKey === 'completed' ? 'default' : statusKey === 'inProgress' ? 'secondary' : 'outline'}
                                className={`text-[10px] px-2 py-0 ${statusKey === 'completed' ? 'bg-emerald-500' : ''}`}
                              >
                                {status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <Progress value={progressPercent} className="h-1.5 flex-1" />
                              <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                                {lessonsCompleted}/{totalLessons}
                              </span>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                        </motion.div>
                      </Link>
                    );
                  })}
                  
                  {(!classes || classes.length === 0) && (
                    <div className="text-center py-4 text-muted-foreground">
                      <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">{t.dashboard.noClassesAvailable}</p>
                    </div>
                  )}
                </CardContent>
              </Card>              </motion.div>            </motion.div>

            {/* Right Column - Success Score & Leaderboard */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-6"
            >
              {/* Success Score */}
              <Card className="border-0 bg-card/50 backdrop-blur shadow-lg">
                <CardHeader className="pb-4 pt-6 px-6">
                  <CardTitle className="text-xl font-bold text-foreground">{t.dashboard.successScore}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between py-2">
                    {/* Circular Progress */}
                    <div className="relative w-20 h-20">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-muted"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="34"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${successScore * 2.136} 213.6`}
                          strokeLinecap="round"
                          className="text-indigo-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xl font-bold text-foreground">{successScore}%</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground flex-1 pl-3">
                      {successScore >= 80 ? t.dashboard.amazingWork : successScore >= 50 ? t.dashboard.keepGoing : t.dashboard.practiceMore}
                    </p>
                  </div>
                </CardContent>
              </Card>
              {/* Leaderboard */}
              <Card className="border-0 bg-card/50 backdrop-blur shadow-lg flex flex-col">
                <CardHeader className="pb-4 pt-6 px-6 shrink-0">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-5 h-5 text-amber-500" />
                    <CardTitle className="text-xl font-bold text-foreground">
                      {t.dashboard.leaderboard || 'Leaderboard'}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 overflow-y-auto flex-1 max-h-[400px] px-6 pb-6">
                  {leaderboard?.map((player, index) => {
                    const isCurrentUser = user?._id === player.userId;
                    return (
                      <motion.div
                        key={player.userId}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className={`flex items-center gap-2 p-2 rounded-lg transition-all ${
                          isCurrentUser 
                            ? 'bg-indigo-100 dark:bg-indigo-900/30 border border-indigo-500/50' 
                            : 'hover:bg-accent/50'
                        }`}
                      >
                        {/* Rank */}
                        <div className={`flex items-center justify-center w-6 h-6 rounded-full font-bold text-xs shrink-0 ${
                          index === 0 ? 'bg-amber-500 text-white' :
                          index === 1 ? 'bg-slate-400 text-white' :
                          index === 2 ? 'bg-orange-600 text-white' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {index < 3 ? <Medal className="w-3.5 h-3.5" /> : player.rank}
                        </div>
                        
                        {/* Avatar + Name */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground truncate text-xs">
                            {player.displayName}
                            {isCurrentUser && (
                              <span className="ml-1 text-[10px] text-indigo-600 dark:text-indigo-400">({t.dashboard.you || 'You'})</span>
                            )}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <div className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                              <Star className="w-2.5 h-2.5 text-purple-500" />
                              <span>Lv {player.level}</span>
                            </div>
                            <span className="text-muted-foreground text-[10px]">•</span>
                            <div className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                              <Zap className="w-2.5 h-2.5 text-amber-500" />
                              <span>{player.totalXP}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Streak */}
                        {player.streak > 0 && (
                          <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-orange-100 dark:bg-orange-900/30 shrink-0">
                            <Flame className="w-2.5 h-2.5 text-orange-500" />
                            <span className="text-[10px] font-semibold text-orange-600 dark:text-orange-400">{player.streak}</span>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                  
                  {(!leaderboard || leaderboard.length === 0) && (
                    <div className="text-center py-4 text-muted-foreground">
                      <Trophy className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-xs">No players yet</p>
                    </div>
                  )}
                  
                  {/* View full leaderboard link */}
                  <Link href="/profile" className="block mt-2">
                    <motion.div
                      className="flex items-center justify-center gap-1.5 p-2 rounded-lg bg-linear-to-r from-indigo-500/10 to-purple-500/10 hover:from-indigo-500/20 hover:to-purple-500/20 border border-indigo-500/20 transition-all cursor-pointer group"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Trophy className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                      <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">View Your Profile</span>
                      <ChevronRight className="w-3 h-3 text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
