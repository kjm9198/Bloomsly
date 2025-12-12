"use client";

import Link from "next/link";
import { formatTotalTime } from "@/lib/utils";
import { BADGES } from "@/config/exercises";

export default function ProfilePage() {
  // Mock user data - in a real app, this would come from authentication and a database
  const userStats = {
    username: "learner_pro",
    email: "learner@example.com",
    displayName: "Alex Johnson",
    joinedDate: new Date("2024-01-15"),
    totalXP: 4250,
    currentLevel: 3,
    completedLessons: 12,
    completedExercises: 47,
    totalTimeSpent: 34560, // seconds
    streakDays: 7,
    averageScore: 87.5,
    badges: ["first-lesson", "perfect-score", "streak-7"],
  };

  return (
    <div className="ml-64 min-h-screen bg-background">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
            <p className="text-sm text-muted-foreground mt-1">View and manage your profile</p>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors duration-200">
              ⚙️
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-sm cursor-pointer hover:opacity-90 transition-opacity duration-200">
              AJ
            </div>
          </div>
        </div>
      </nav>

      <div className="p-8 max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="rounded-xl bg-card shadow-sm border border-border p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="h-20 w-20 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              {userStats.displayName.charAt(0)}
            </div>

            {/* Profile Info */}
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-bold text-foreground">
                {userStats.displayName}
              </h1>
              <p className="text-card-foreground">@{userStats.username}</p>
              <p className="text-sm text-muted-foreground mt-2">
                Joined {userStats.joinedDate.toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Link
                href="/learn"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition-colors"
              >
                Continue Learning
              </Link>
              <button className="inline-flex items-center justify-center rounded-lg border-2 border-border px-4 py-2 font-semibold text-foreground hover:bg-muted transition-colors">
                Settings
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8 md:grid-cols-4">
          <div className="rounded-lg bg-card p-4 shadow border border-border">
            <p className="text-sm text-muted-foreground">Total XP</p>
            <p className="text-2xl font-bold text-blue-600">{userStats.totalXP}</p>
            <p className="text-xs text-muted-foreground mt-1">Experience Points</p>
          </div>

          <div className="rounded-lg bg-card p-4 shadow border border-border">
            <p className="text-sm text-muted-foreground">Current Level</p>
            <p className="text-2xl font-bold text-purple-600">{userStats.currentLevel}</p>
            <p className="text-xs text-muted-foreground mt-1">Advancement</p>
          </div>

          <div className="rounded-lg bg-card p-4 shadow border border-border">
            <p className="text-sm text-muted-foreground">Lessons Done</p>
            <p className="text-2xl font-bold text-emerald-600">
              {userStats.completedLessons}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Completed</p>
          </div>

          <div className="rounded-lg bg-card p-4 shadow border border-border">
            <p className="text-sm text-muted-foreground">Time Spent</p>
            <p className="text-2xl font-bold text-orange-600">
              {Math.round(userStats.totalTimeSpent / 3600)}h
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {formatTotalTime(userStats.totalTimeSpent)}
            </p>
          </div>
        </div>

        {/* Achievement Rows */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Streak */}
          <div className="rounded-lg bg-card p-6 shadow border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">🔥 Current Streak</h2>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-bold text-orange-600">
                {userStats.streakDays}
              </p>
              <p className="text-card-foreground">days</p>
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              Keep it up! Log in tomorrow to extend your streak.
            </p>
            <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-orange-400 to-orange-600"
                style={{ width: `${Math.min((userStats.streakDays / 30) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Average Score */}
          <div className="rounded-lg bg-card p-6 shadow border border-border">
            <h2 className="text-lg font-bold text-foreground mb-4">📊 Average Score</h2>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-bold text-blue-600">
                {userStats.averageScore}
              </p>
              <p className="text-card-foreground">%</p>
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              Outstanding! Keep practicing to improve further.
            </p>
            <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-blue-400 to-blue-600"
                style={{ width: `${userStats.averageScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Badges Section */}
        <div className="mt-8 rounded-lg bg-card p-6 shadow border border-border">
          <h2 className="text-lg font-bold text-foreground mb-4">🏆 Badges</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {userStats.badges.map((badgeId) => {
              const badge = BADGES[badgeId as keyof typeof BADGES];
              return (
                <div
                  key={badgeId}
                  className="rounded-lg bg-linear-to-br from-yellow-100 to-yellow-50 p-4 text-center border-2 border-yellow-200"
                >
                  <div className="text-4xl mb-2">{badge?.icon || "⭐"}</div>
                  <h3 className="font-semibold text-foreground text-sm">
                    {badge?.name || "Unknown"}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {badge?.description || "Badge"}
                  </p>
                </div>
              );
            })}

            {/* Locked Badges */}
            <div className="rounded-lg bg-muted p-4 text-center border-2 border-border opacity-50">
              <div className="text-4xl mb-2">❓</div>
              <h3 className="font-semibold text-card-foreground text-sm">Locked</h3>
              <p className="text-xs text-muted-foreground mt-1">More badges to earn</p>
            </div>
            <div className="rounded-lg bg-muted p-4 text-center border-2 border-border opacity-50">
              <div className="text-4xl mb-2">❓</div>
              <h3 className="font-semibold text-card-foreground text-sm">Locked</h3>
              <p className="text-xs text-muted-foreground mt-1">Keep practicing</p>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="mt-8 rounded-lg bg-card p-6 shadow border border-border">
          <h2 className="text-lg font-bold text-foreground mb-4">📈 Detailed Statistics</h2>
          <div className="space-y-3 text-card-foreground">
            <div className="flex justify-between items-center">
              <span>Exercises Completed</span>
              <span className="font-semibold text-blue-600">
                {userStats.completedExercises}
              </span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between items-center">
              <span>Success Rate</span>
              <span className="font-semibold text-emerald-600">
                {userStats.averageScore}%
              </span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between items-center">
              <span>Total Time Invested</span>
              <span className="font-semibold text-purple-600">
                {formatTotalTime(userStats.totalTimeSpent)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
