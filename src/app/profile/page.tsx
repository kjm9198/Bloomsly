"use client";

import { useState } from "react";
import Link from "next/link";
import { formatTotalTime } from "@/lib/utils";
import { BADGES } from "@/config/exercises";
import { Button } from "@/components/ui/button";
import { CollapsibleSidebar } from "@/components/layout/collapsible-sidebar";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { useCurrentUser } from "@/hooks/use-current-user";

export default function ProfilePage() {
  const [selectedTrack, setSelectedTrack] = useState<'english' | 'cs'>('english');
  const { user, isLoading } = useCurrentUser();

  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  const calculateNextLevelXP = (level: number) => level * 1000;
  
  const trackProgress = user ? (selectedTrack === 'english' ? user.englishTrackProgress : user.csTrackProgress) : null;
  
  // Use real user data from Clerk and Convex
  const userStats = user && trackProgress ? {
    username: user.username || 'student',
    email: user.email || '',
    displayName: user.displayName || user.username || 'Student',
    joinedDate: user.createdAt ? new Date(user.createdAt) : new Date(),
    totalXP: trackProgress.totalXP,
    currentLevel: calculateLevel(trackProgress.totalXP),
    completedLessons: trackProgress.completedLessons?.length || 0,
    completedExercises: 0,
    totalTimeSpent: 0,
    streakDays: trackProgress.currentStreak,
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

  const userData = {
    name: userStats.displayName,
    level: userStats.currentLevel,
    currentXP: userStats.totalXP,
    nextLevelXP: calculateNextLevelXP(userStats.currentLevel),
    streak: userStats.streakDays,
    completedLessons: userStats.completedLessons,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      {/* Left Sidebar with Collapse */}
      <CollapsibleSidebar side="left">
        <UnifiedSidebar selectedTrack={selectedTrack} onTrackChange={setSelectedTrack} userData={userData} />
      </CollapsibleSidebar>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
        {/* Top Navbar */}
        <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              My Profile
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              🔔
            </Button>
          </div>
        </nav>

        <div className="h-full p-5 space-y-4">
          {/* Profile Header */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* Avatar */}
              <div className="h-20 w-20 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg transition-transform hover:scale-105">
                {userStats.displayName.charAt(0)}
              </div>

              {/* Profile Info */}
              <div className="flex-1 min-w-0">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {userStats.displayName}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">@{userStats.username}</p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                  Joined {userStats.joinedDate.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button variant="default" asChild>
                  <Link href="/learn">
                    Continue Learning
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/settings">
                    Settings
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total XP</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{userStats.totalXP}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Experience Points</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Current Level</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{userStats.currentLevel}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Advancement</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Lessons Done</p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {userStats.completedLessons}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Completed</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Time Spent</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {Math.round(userStats.totalTimeSpent / 3600)}h
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                {formatTotalTime(userStats.totalTimeSpent)}
              </p>
            </div>
          </div>

          {/* Achievement Rows */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Streak */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">🔥 Current Streak</h2>
              <div className="flex items-baseline gap-2">
                <p className="text-4xl font-bold text-orange-600 dark:text-orange-400">
                  {userStats.streakDays}
                </p>
                <p className="text-gray-900 dark:text-white">days</p>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                Keep it up! Log in tomorrow to extend your streak.
              </p>
              <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-orange-400 to-orange-600 transition-all duration-300"
                  style={{ width: `${Math.min((userStats.streakDays / 30) * 100, 100)}%` }}
                />
              </div>
            </div>

            {/* Average Score */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📊 Average Score</h2>
              <div className="flex items-baseline gap-2">
                <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                  {userStats.averageScore}
                </p>
                <p className="text-gray-900 dark:text-white">%</p>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                Outstanding! Keep practicing to improve further.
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
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">🏆 Badges</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {userStats.badges.map((badgeId) => {
                const badge = BADGES[badgeId as keyof typeof BADGES];
                return (
                  <div
                    key={badgeId}
                    className="rounded-lg bg-linear-to-br from-yellow-100 to-yellow-50 dark:from-yellow-900/30 dark:to-yellow-800/20 p-4 text-center border-2 border-yellow-200 dark:border-yellow-700 transition-transform hover:scale-105"
                  >
                    <div className="text-4xl mb-2">{badge?.icon || "⭐"}</div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                      {badge?.name || "Unknown"}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      {badge?.description || "Badge"}
                    </p>
                  </div>
                );
              })}

              {/* Locked Badges */}
              <div className="rounded-lg bg-gray-100 dark:bg-gray-800 p-4 text-center border-2 border-gray-200 dark:border-gray-700 opacity-50">
                <div className="text-4xl mb-2">❓</div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Locked</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">More badges to earn</p>
              </div>
              <div className="rounded-lg bg-gray-100 dark:bg-gray-800 p-4 text-center border-2 border-gray-200 dark:border-gray-700 opacity-50">
                <div className="text-4xl mb-2">❓</div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Locked</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Keep practicing</p>
              </div>
            </div>
          </div>

          {/* Statistics Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">📈 Detailed Statistics</h2>
            <div className="space-y-3 text-gray-900 dark:text-white">
              <div className="flex justify-between items-center">
                <span>Exercises Completed</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {userStats.completedExercises}
                </span>
              </div>
              <div className="h-px bg-gray-200 dark:bg-gray-700" />
              <div className="flex justify-between items-center">
                <span>Success Rate</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {userStats.averageScore}%
                </span>
              </div>
              <div className="h-px bg-gray-200 dark:bg-gray-700" />
              <div className="flex justify-between items-center">
                <span>Total Time Invested</span>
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
