'use client';

import { Flame, BookOpen, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { UnifiedSidebar } from '@/components/layout/unified-sidebar';
import { Button } from '@/components/ui/button';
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
    <div className="flex h-screen bg-background">
      <UnifiedSidebar />
      
      {/* Main Content Area - takes remaining space */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Navbar */}
        <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
              {t.dashboard.subtitle}, <span className="text-emerald-600 dark:text-emerald-400">{userData.name}</span> 👋
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              🔔
            </Button>
          </div>
        </nav>

        <div className="p-4 sm:p-6 space-y-6">
          {/* Top Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {/* Total XP */}
            <div className="bg-linear-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border border-yellow-200 dark:border-yellow-700/50 rounded-lg p-4 h-auto sm:h-32">
              <div className="flex flex-row sm:flex-col h-full justify-between items-center sm:items-start gap-2">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  <span className="text-xs font-semibold text-yellow-900 dark:text-yellow-200 uppercase tracking-wide">{t.dashboard.totalXP}</span>
                </div>
                <div className="text-right sm:text-left">
                  <p className="text-2xl sm:text-3xl font-bold text-yellow-900 dark:text-yellow-100">{userData.currentXP.toLocaleString()}</p>
                  <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1 hidden sm:block">{t.dashboard.totalXP}</p>
                </div>
              </div>
            </div>

            {/* Streak */}
            <div className="bg-linear-to-br from-orange-50 to-red-100 dark:from-orange-900/20 dark:to-red-800/20 border border-orange-200 dark:border-orange-700/50 rounded-lg p-4 h-auto sm:h-32">
              <div className="flex flex-row sm:flex-col h-full justify-between items-center sm:items-start gap-2">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  <span className="text-xs font-semibold text-orange-900 dark:text-orange-200 uppercase tracking-wide">{t.dashboard.streak}</span>
                </div>
                <div className="text-right sm:text-left">
                  <p className="text-2xl sm:text-3xl font-bold text-orange-900 dark:text-orange-100">{userData.streak}</p>
                  <p className="text-xs text-orange-700 dark:text-orange-300 mt-1 hidden sm:block">{userData.streak > 0 ? t.dashboard.keepItUp : t.dashboard.startYourStreak}</p>
                </div>
              </div>
            </div>

            {/* Lessons Completed */}
            <div className="bg-linear-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-700/50 rounded-lg p-4 h-auto sm:h-32">
              <div className="flex flex-row sm:flex-col h-full justify-between items-center sm:items-start gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <span className="text-xs font-semibold text-purple-900 dark:text-purple-200 uppercase tracking-wide">{t.dashboard.lessonsCompleted}</span>
                </div>
                <div className="text-right sm:text-left">
                  <p className="text-2xl sm:text-3xl font-bold text-purple-900 dark:text-purple-100">{userData.completedLessons}</p>
                  <p className="text-xs text-purple-700 dark:text-purple-300 mt-1 hidden sm:block">{t.lessons.lesson}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Card */}
          <div className={`bg-linear-to-br ${PLATFORM_THEME.heroBg} rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between text-white relative overflow-hidden gap-4`}>
            <div className="relative z-10 flex-1 text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-bold mb-2">Sproutly</h2>
              <p className="text-white/80 text-sm mb-4">
                {t.dashboard.level} {userData.level} • {userData.completedLessons} {t.dashboard.lessonsCompleted.toLowerCase()}
              </p>
              
              <div className="mb-4 max-w-md mx-auto sm:mx-0">
                <div className="flex justify-between text-xs mb-1">
                  <span>{t.dashboard.xpToNextLevel.replace('{level}', String(userData.level + 1))}</span>
                  <span>{userData.currentXP % 1000} / 1000 XP</span>
                </div>
                <div className="bg-white/20 rounded-full h-2">
                  <div
                    className="bg-white h-full rounded-full transition-all duration-500"
                    style={{ width: `${((userData.currentXP % 1000) / 1000) * 100}%` }}
                  />
                </div>
              </div>

              <Button variant="default" size="lg" asChild className="bg-white text-slate-900 hover:bg-white/90 w-full sm:w-auto">
                <Link href={firstClass ? `/classes/${firstClass._id}` : '/classes'} className="gap-2">
                  {userData.completedLessons === 0 ? t.dashboard.startLesson : t.dashboard.continueLesson}
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>

            {/* Illustration placeholder */}
            <div className="relative z-10 w-32 h-24 sm:w-64 sm:h-48 bg-white/10 rounded-lg flex items-center justify-center text-4xl sm:text-6xl">
              💻
            </div>
          </div>

          {/* Weekly Activity Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t.dashboard.recentActivity}</h3>
            <div className="flex items-end justify-between gap-1 sm:gap-2 h-32 sm:h-40">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <div key={`activity-${index}`} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center h-full">
                    <div
                      className="w-full rounded-t bg-gray-200 dark:bg-gray-700 hover:bg-emerald-400 dark:hover:bg-emerald-600 transition-colors cursor-pointer"
                      style={{ height: '10px' }}
                      title={`${day}: 0 ${t.courses.lessons}`}
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">{day}</span>
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-center text-gray-500 dark:text-gray-400 mt-4">
              {t.lessons.keepPracticing} 📈
            </p>
          </div>

          {/* Available Classes */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t.classes.allClasses}</h3>
              <Link href="/classes" className="text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-500 font-medium">
                {t.common.viewAll} →
              </Link>
            </div>
            <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
              {classes && classes.length > 0 ? (
                classes.slice(0, 4).map((cls) => {
                  const progress = classProgress?.find(cp => cp.classId === cls._id);
                  return (
                    <Link 
                      key={cls._id}
                      href={`/classes/${cls._id}`} 
                      className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 min-w-40 sm:min-w-[200px] h-40 sm:h-44 flex flex-col justify-between hover:shadow-lg transition-shadow shrink-0"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-lg">{cls.icon}</span>
                          <span className={`text-xs font-medium ${progress?.status === 'completed' ? 'text-green-600 dark:text-green-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                            {progress?.status === 'completed' ? t.lessons.completed : progress?.starsEarned ? `${progress.starsEarned}⭐` : t.courses.start}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">{cls.name}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{cls.description}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 dark:text-gray-400">{cls.xpReward} XP</span>
                        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          {progress?.status === 'completed' ? t.classes.reviewClass : t.courses.start} →
                        </span>
                      </div>
                    </Link>
                  );
                })
              ) : (
                <>
                  {/* Placeholder when no classes */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-dashed border-gray-300 dark:border-gray-600 min-w-40 sm:min-w-[200px] h-40 sm:h-44 flex flex-col justify-center items-center">
                    <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">{t.admin.noUsers}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 text-center">{t.common.loading}</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link 
              href="/classes" 
              className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow text-center"
            >
              <span className="text-2xl mb-2 block">📚</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{t.classes.allClasses}</span>
            </Link>
            <Link 
              href="/profile" 
              className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow text-center"
            >
              <span className="text-2xl mb-2 block">🏆</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{t.achievements.title}</span>
            </Link>
            <Link 
              href="/dojo/join" 
              className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow text-center"
            >
              <span className="text-2xl mb-2 block">🥋</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{t.dojo.title}</span>
            </Link>
            <Link 
              href="/settings" 
              className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow text-center"
            >
              <span className="text-2xl mb-2 block">⚙️</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{t.settings.title}</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
