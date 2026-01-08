'use client';

import { Flame, BookOpen, Star, ChevronRight, TrendingUp, Zap, Target } from 'lucide-react';
import Link from 'next/link';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { UnifiedSidebar } from '@/components/layout/unified-sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { motion } from 'framer-motion';
import { useI18n } from '@/providers/i18n-provider';
import { PLATFORM_THEME } from '@/lib/language-config';

export default function LearnPage() {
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

  // Calculate level from XP (every 1000 XP = 1 level)
  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  
  // Get user's progress (single track now)
  const progress = user?.progress;
  
  // Calculate completed lessons count from classProgress
  const completedLessonsCount = classProgress?.reduce((acc, cp) => acc + (cp.lessonsCompleted || 0), 0) ?? 0;
  
  // Use real user data - no hardcoded values
  const userData = user && progress ? {
    name: user.displayName,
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-muted-foreground">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  // Get first available lesson from classes
  const firstClass = classes?.[0];

  return (
    <div className="flex h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <UnifiedSidebar />
      
      {/* Main Content Area - takes remaining space */}
      <main className="flex-1 overflow-y-auto">
        {/* Modern Top Navbar with Glassmorphism */}
        <nav className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-10 w-10 ring-2 ring-emerald-500/20">
                <AvatarFallback className="bg-linear-to-br from-emerald-500 to-teal-500 text-white font-bold">
                  {userData.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t.dashboard.subtitle}, <span className="text-emerald-600 dark:text-emerald-400">{userData.name}</span> 👋
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1">
                  <Target className="w-3 h-3" />
                  Level {userData.level} • {userData.completedLessons} lessons complete
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="hidden sm:flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800">
                <Flame className="w-3 h-3" />
                {userData.streak} day streak
              </Badge>
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                🔔
              </Button>
            </div>
          </div>
        </nav>

        <div className="p-6 space-y-6 max-w-7xl mx-auto">
          {/* Modern Stats Cards with Animation */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Total XP Card */}
            <Card className="relative overflow-hidden border-0 shadow-lg bg-linear-to-br from-yellow-50 to-amber-100 dark:from-yellow-900/20 dark:to-amber-900/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 dark:bg-yellow-400/5 rounded-full blur-3xl" />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-yellow-900 dark:text-yellow-100 uppercase tracking-wide">
                    {t.dashboard.totalXP}
                  </CardTitle>
                  <div className="w-10 h-10 rounded-xl bg-yellow-500/20 dark:bg-yellow-500/10 flex items-center justify-center backdrop-blur-sm border border-yellow-500/20">
                    <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <p className="text-4xl font-black text-yellow-900 dark:text-yellow-100">
                    {userData.currentXP.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-1 text-yellow-700 dark:text-yellow-300">
                    <TrendingUp className="w-3 h-3" />
                    <span className="text-xs font-medium">Level {userData.level}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Streak Card */}
            <Card className="relative overflow-hidden border-0 shadow-lg bg-linear-to-br from-orange-50 to-red-100 dark:from-orange-900/20 dark:to-red-900/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400/10 dark:bg-orange-400/5 rounded-full blur-3xl" />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-orange-900 dark:text-orange-100 uppercase tracking-wide">
                    {t.dashboard.streak}
                  </CardTitle>
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 dark:bg-orange-500/10 flex items-center justify-center backdrop-blur-sm border border-orange-500/20">
                    <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <p className="text-4xl font-black text-orange-900 dark:text-orange-100">
                    {userData.streak}
                  </p>
                  <p className="text-xs font-medium text-orange-700 dark:text-orange-300">
                    {userData.streak > 0 ? t.dashboard.keepItUp : t.dashboard.startYourStreak}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Lessons Completed Card */}
            <Card className="relative overflow-hidden border-0 shadow-lg bg-linear-to-br from-purple-50 to-violet-100 dark:from-purple-900/20 dark:to-violet-900/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-400/10 dark:bg-purple-400/5 rounded-full blur-3xl" />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-purple-900 dark:text-purple-100 uppercase tracking-wide">
                    {t.dashboard.lessonsCompleted}
                  </CardTitle>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 dark:bg-purple-500/10 flex items-center justify-center backdrop-blur-sm border border-purple-500/20">
                    <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <p className="text-4xl font-black text-purple-900 dark:text-purple-100">
                    {userData.completedLessons}
                  </p>
                  <p className="text-xs font-medium text-purple-700 dark:text-purple-300">
                    {t.lessons.lesson}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Modern Hero Card with Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className={`relative overflow-hidden border-0 shadow-2xl bg-linear-to-br ${PLATFORM_THEME.heroBg}`}>
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40" />
              <CardContent className="relative z-10 p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                  <div className="flex-1 text-center lg:text-left">
                    <div className="flex items-center gap-2 justify-center lg:justify-start mb-3">
                      <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                        Level {userData.level}
                      </Badge>
                      <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
                        {userData.completedLessons} {t.dashboard.lessonsCompleted.toLowerCase()}
                      </Badge>
                    </div>
                    <h2 className="text-3xl font-black text-white mb-2">Sproutly</h2>
                    <p className="text-white/80 text-sm mb-6 max-w-md">
                      Keep learning every day to reach Level {userData.level + 1}!
                    </p>
                    
                    <div className="mb-6 max-w-md mx-auto lg:mx-0">
                      <div className="flex justify-between text-xs text-white/90 mb-2 font-medium">
                        <span>{t.dashboard.xpToNextLevel.replace('{level}', String(userData.level + 1))}</span>
                        <span>{userData.currentXP % 1000} / 1000 XP</span>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-full h-3 overflow-hidden border border-white/30">
                        <motion.div
                          className="bg-white h-full rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${((userData.currentXP % 1000) / 1000) * 100}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                    </div>

                    <Button 
                      size="lg" 
                      asChild 
                      className="bg-white text-slate-900 hover:bg-white/90 shadow-xl hover:shadow-2xl transition-all hover:scale-105 font-bold"
                    >
                      <Link href={firstClass ? `/classes/${firstClass._id}` : '/classes'} className="gap-2">
                        <Zap className="w-5 h-5" />
                        {userData.completedLessons === 0 ? t.dashboard.startLesson : t.dashboard.continueLesson}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>

                  {/* Illustration */}
                  <div className="relative w-48 h-48 lg:w-64 lg:h-64">
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 flex items-center justify-center text-7xl lg:text-8xl shadow-2xl">
                      💻
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Activity & Classes Section with Tabs */}
          <Tabs defaultValue="activity" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
              <TabsTrigger value="activity" className="gap-2">
                <TrendingUp className="w-4 h-4" />
                {t.dashboard.recentActivity}
              </TabsTrigger>
              <TabsTrigger value="classes" className="gap-2">
                <BookOpen className="w-4 h-4" />
                {t.classes.allClasses}
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="activity" className="mt-0">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl">Weekly Activity</CardTitle>
                  <CardDescription>Your learning progress this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between gap-2 h-48">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                      <div key={`activity-${index}`} className="flex-1 flex flex-col items-center gap-3">
                        <motion.div
                          className="w-full flex items-end justify-center h-full"
                          initial={{ height: 0 }}
                          animate={{ height: '100%' }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <div
                            className={`w-full rounded-t-xl transition-all cursor-pointer ${
                              index === 3 
                                ? 'bg-emerald-500 hover:bg-emerald-600 shadow-lg' 
                                : 'bg-slate-200 dark:bg-slate-700 hover:bg-emerald-400 dark:hover:bg-emerald-600'
                            }`}
                            style={{ height: index === 3 ? '80%' : '12%' }}
                            title={`${day}: ${index === 3 ? '2' : '0'} ${t.courses.lessons}`}
                          />
                        </motion.div>
                        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">{day}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-center text-slate-600 dark:text-slate-400 mt-6">
                    {t.lessons.keepPracticing} 📈
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="classes" className="mt-0">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {classes && classes.length > 0 ? (
                  classes.slice(0, 6).map((cls) => {
                    const progress = classProgress?.find(cp => cp.classId === cls._id);
                    return (
                      <Link key={cls._id} href={`/classes/${cls._id}`}>
                        <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer group">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-3xl">{cls.icon}</span>
                              <Badge variant={progress?.status === 'completed' ? 'default' : 'secondary'} className="gap-1">
                                {progress?.status === 'completed' ? (
                                  <>✓ {t.lessons.completed}</>
                                ) : progress?.starsEarned ? (
                                  <>{progress.starsEarned}⭐</>
                                ) : (
                                  t.courses.start
                                )}
                              </Badge>
                            </div>
                            <CardTitle className="text-lg group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                              {cls.name}
                            </CardTitle>
                            <CardDescription className="line-clamp-2">
                              {cls.description}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                <Zap className="w-4 h-4" />
                                {cls.xpReward} XP
                              </span>
                              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })
                ) : (
                  <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center h-48">
                      <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">{t.admin.noUsers}</p>
                      <p className="text-xs text-slate-500">{t.common.loading}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>

          {/* Quick Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: '/classes', icon: '📚', label: t.classes.allClasses, color: 'from-blue-500 to-purple-500' },
              { href: '/profile', icon: '🏆', label: t.achievements.title, color: 'from-amber-500 to-orange-500' },
              { href: '/dojo/join', icon: '🥋', label: t.dojo.title, color: 'from-emerald-500 to-teal-500' },
              { href: '/settings', icon: '⚙️', label: t.settings.title, color: 'from-slate-500 to-slate-600' },
            ].map((link, index) => (
              <Link key={link.href} href={link.href}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer group">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-linear-to-br ${link.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform`}>
                        {link.icon}
                      </div>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {link.label}
                      </span>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
