"use client";

import Link from "next/link";
import { formatTotalTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { useCurrentUser, useProgress } from "@/hooks/use-current-user";
import { Trophy } from "lucide-react";
import { useI18n } from "@/providers/i18n-provider";

// Temporary badges definition until moved to Convex
const BADGES = [
  { id: 'first-lesson', name: 'First Steps', description: 'Complete your first lesson', icon: '🎯' },
  { id: 'streak-7', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '🔥' },
  { id: 'perfect-score', name: 'Perfect Score', description: 'Get 100% on a quiz', icon: '⭐' },
  { id: 'xp-1000', name: 'Rising Star', description: 'Earn 1000 XP', icon: '🌟' },
];

export default function ProfilePage() {
  const { user, isLoading } = useCurrentUser();
  const progress = useProgress();
  const { t, locale } = useI18n();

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
    completedLessons: 0,
    completedExercises: 0,
    totalTimeSpent: 0,
    streakDays: progress.currentStreak,
    averageScore: 0,
    badges: [],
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
    <div className="flex h-screen bg-background">
      <UnifiedSidebar />
      
      <main className="flex-1 overflow-y-auto">
        {/* Top Navbar */}
        <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white">
                {t.profile.myProfile}
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              🔔
            </Button>
          </div>
        </nav>

        <div className="p-4 sm:p-6 space-y-6">
          {/* Profile Header */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
              {/* Avatar */}
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg">
                {userStats.displayName.charAt(0)}
              </div>

              {/* Profile Info */}
              <div className="flex-1 min-w-0 text-center sm:text-left">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  {userStats.displayName}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">@{userStats.username}</p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                  {t.profile.joined} {userStats.joinedDate.toLocaleDateString(getDateLocale(), {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="default" asChild className="flex-1 sm:flex-none">
                  <Link href="/learn">
                    {t.profile.continueLearning}
                  </Link>
                </Button>
                <Button variant="outline" asChild className="flex-1 sm:flex-none">
                  <Link href="/settings">
                    {t.settings.title}
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{t.dashboard.totalXP}</p>
              <p className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">{userStats.totalXP}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 hidden sm:block">{t.profile.experiencePoints}</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{t.dashboard.level}</p>
              <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{userStats.currentLevel}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 hidden sm:block">{t.profile.advancement}</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{t.profile.lessonsLabel}</p>
              <p className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {userStats.completedLessons}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 hidden sm:block">{t.profile.completed}</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{t.profile.time}</p>
              <p className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">
                {Math.round(userStats.totalTimeSpent / 3600)}h
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 hidden sm:block">
                {formatTotalTime(userStats.totalTimeSpent)}
              </p>
            </div>
          </div>

          {/* Achievement Rows */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Streak */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4">🔥 {t.profile.currentStreak}</h2>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl sm:text-4xl font-bold text-orange-600 dark:text-orange-400">
                  {userStats.streakDays}
                </p>
                <p className="text-gray-900 dark:text-white">{t.profile.days}</p>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-3">
                {userStats.streakDays > 0 ? t.profile.keepItUp : t.profile.completeToStart}
              </p>
              <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-orange-400 to-orange-600 transition-all duration-300"
                  style={{ width: `${Math.min((userStats.streakDays / 30) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Average Score */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4">📊 {t.profile.averageScore}</h2>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl sm:text-4xl font-bold text-blue-600 dark:text-blue-400">
                  {userStats.averageScore}
                </p>
                <p className="text-gray-900 dark:text-white">%</p>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-3">
                {userStats.averageScore > 0 ? t.profile.outstandingScore : t.profile.completeQuizzes}
              </p>
              <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-blue-400 to-blue-600 transition-all duration-300"
                  style={{ width: `${userStats.averageScore}%` }}
                />
              </div>
            </div>
          </div>

          {/* Badges Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4">🏆 {t.profile.badges}</h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 md:grid-cols-4">
              {userStats.badges.map((badgeId) => {
                const badge = BADGES.find(b => b.id === badgeId);
                return (
                  <div
                    key={badgeId}
                    className="rounded-lg bg-linear-to-br from-yellow-100 to-yellow-50 dark:from-yellow-900/30 dark:to-yellow-800/20 p-3 sm:p-4 text-center border-2 border-yellow-200 dark:border-yellow-700"
                  >
                    <div className="text-3xl sm:text-4xl mb-2">{badge?.icon || "⭐"}</div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm">
                      {badge?.name || "Unknown"}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 hidden sm:block">
                      {badge?.description || "Badge"}
                    </p>
                  </div>
                );
              })}

              {/* Locked Badges */}
              <div className="rounded-lg bg-gray-100 dark:bg-gray-800 p-3 sm:p-4 text-center border-2 border-gray-200 dark:border-gray-700 opacity-50">
                <div className="text-3xl sm:text-4xl mb-2">❓</div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm">{t.achievements.locked}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 hidden sm:block">{t.profile.moreBadges}</p>
              </div>
              <div className="rounded-lg bg-gray-100 dark:bg-gray-800 p-3 sm:p-4 text-center border-2 border-gray-200 dark:border-gray-700 opacity-50">
                <div className="text-3xl sm:text-4xl mb-2">❓</div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm">{t.achievements.locked}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 hidden sm:block">{t.profile.keepPracticing}</p>
              </div>
            </div>
          </div>

          {/* Statistics Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4">📈 {t.profile.detailedStats}</h2>
            <div className="space-y-3 text-sm sm:text-base text-gray-900 dark:text-white">
              <div className="flex justify-between items-center">
                <span>{t.profile.exercisesCompleted}</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {userStats.completedExercises}
                </span>
              </div>
              <div className="h-px bg-gray-200 dark:bg-gray-700" />
              <div className="flex justify-between items-center">
                <span>{t.profile.successRate}</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {userStats.averageScore}%
                </span>
              </div>
              <div className="h-px bg-gray-200 dark:bg-gray-700" />
              <div className="flex justify-between items-center">
                <span>{t.profile.totalTimeInvested}</span>
                <span className="font-semibold text-purple-600 dark:text-purple-400">
                  {formatTotalTime(userStats.totalTimeSpent)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
