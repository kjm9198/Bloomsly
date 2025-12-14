'use client';

import { useState } from 'react';
import { Flame, BookOpen, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useQuery } from 'convex/react';
import { api } from '@/../convex/_generated/api';
import { trackConfigs } from '@/data/dashboard';
import { useCurrentUser } from '@/hooks/use-current-user';
import { UnifiedSidebar } from '@/components/layout/unified-sidebar';
import { Id } from '@/../convex/_generated/dataModel';
import { Button } from '@/components/ui/button';
import { CollapsibleSidebar } from '@/components/layout/collapsible-sidebar';
import { ModeToggle } from '@/components/ui/mode-toggle';

export default function LearnPage() {
  const [selectedTrack, setSelectedTrack] = useState<'english' | 'cs'>('english');
  const { user, isLoading } = useCurrentUser();
  
  // Fetch lesson progress from Convex
  // TODO: Use this to populate lesson cards with real progress data
  // const lessonProgress = useQuery(
  //   api.functions.getLessonProgress,
  //   user?._id ? { userId: user._id, track: selectedTrack } : 'skip'
  // );

  // Fetch student's enrolled dojo classes
  const dojoClasses = useQuery(
    api.functions.getStudentDojoClasses,
    user?._id ? { studentId: user._id } : 'skip'
  );
  
  const activeTrackConfig = trackConfigs.find(t => t.id === selectedTrack) || trackConfigs[0];
  
  // Calculate level from XP (every 1000 XP = 1 level)
  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  const calculateNextLevelXP = (level: number) => level * 1000;
  
  const trackProgress = user ? (selectedTrack === 'english' ? user.englishTrackProgress : user.csTrackProgress) : null;
  
  // Use real user data - start fresh with zeros for new users
  const userData = user && trackProgress ? {
    name: user.displayName,
    level: calculateLevel(trackProgress.totalXP),
    currentXP: trackProgress.totalXP,
    nextLevelXP: calculateNextLevelXP(calculateLevel(trackProgress.totalXP)),
    streak: trackProgress.currentStreak,
    completedLessons: trackProgress.completedLessons.length,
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }
  
  // Dynamic background based on track
  const trackTheme = {
    english: {
      bg: 'bg-linear-to-br from-blue-50 via-purple-50 to-pink-50',
      heroBg: 'from-slate-800 via-blue-900 to-purple-900',
      accent: 'from-blue-500 to-purple-600',
    },
    cs: {
      bg: 'bg-linear-to-br from-green-50 via-teal-50 to-emerald-50',
      heroBg: 'from-slate-800 via-teal-900 to-emerald-900',
      accent: 'from-green-500 to-teal-600',
    }
  };

  const theme = trackTheme[selectedTrack];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      {/* Left Sidebar with Collapse */}
      <CollapsibleSidebar side="left">
        <UnifiedSidebar selectedTrack={selectedTrack} onTrackChange={setSelectedTrack} />
      </CollapsibleSidebar>

      {/* Main Content - Full width with proper spacing */}
      <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
        {/* Top Navbar */}
        <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Welcome back, <span className="text-blue-600 dark:text-blue-400">{userData.name}</span> 👋
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <ModeToggle />
            <Button variant="ghost" size="icon">
              🔔
            </Button>
          </div>
        </nav>

        <div className="h-full p-5 space-y-4">
            {/* Top Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              {/* Total XP */}
              <div className="bg-linear-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg p-4 h-32">
                <div className="flex flex-col h-full justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-600" />
                    <span className="text-xs font-semibold text-yellow-900 uppercase tracking-wide">Total XP</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-yellow-900">{userData.currentXP.toLocaleString()}</p>
                    <p className="text-xs text-yellow-700 mt-1">{selectedTrack === 'english' ? 'English Track' : 'CS Track'} XP</p>
                  </div>
                </div>
              </div>

              {/* Streak */}
              <div className="bg-linear-to-br from-orange-50 to-red-100 border border-orange-200 rounded-lg p-4 h-32">
                <div className="flex flex-col h-full justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-600" />
                    <span className="text-xs font-semibold text-orange-900 uppercase tracking-wide">Day Streak</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-orange-900">{userData.streak}</p>
                    <p className="text-xs text-orange-700 mt-1">{userData.streak > 0 ? 'Keep it going!' : 'Start your streak today!'}</p>
                  </div>
                </div>
              </div>

              {/* Lessons Completed */}
              <div className="bg-linear-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4 h-32">
                <div className="flex flex-col h-full justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    <span className="text-xs font-semibold text-purple-900 uppercase tracking-wide">Lessons Done</span>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-purple-900">{userData.completedLessons}</p>
                    <p className="text-xs text-purple-700 mt-1">In {selectedTrack === 'english' ? 'English' : 'CS'} track</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Card */}
            <div className={`bg-linear-to-br ${theme.heroBg} rounded-xl p-6 h-64 flex items-center justify-between text-white relative overflow-hidden`}>
              <div className="relative z-10 flex-1">
                <h2 className="text-2xl font-bold mb-2">{activeTrackConfig.name} Track</h2>
                <p className="text-white/80 text-sm mb-4">
                  Level {userData.level} • {userData.completedLessons} lessons completed
                </p>
                
                <div className="mb-4 max-w-md">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Progress to Level {userData.level + 1}</span>
                    <span>{userData.currentXP % 1000} / 1000 XP</span>
                  </div>
                  <div className="bg-white/20 rounded-full h-2">
                    <div
                      className="bg-white h-full rounded-full transition-all duration-500"
                      style={{ width: `${((userData.currentXP % 1000) / 1000) * 100}%` }}
                    />
                  </div>
                </div>

                <Button variant="default" size="lg" asChild className="bg-white text-slate-900 hover:bg-white/90">
                  <Link href="/lesson/1" className="gap-2">
                    {userData.completedLessons === 0 ? 'Start Learning' : 'Continue Learning'}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>

              {/* Illustration placeholder */}
              <div className="relative z-10 w-64 h-48 bg-white/10 rounded-lg flex items-center justify-center text-6xl">
                {selectedTrack === 'english' ? '📚' : '💻'}
              </div>
            </div>

            {/* Lesson Progress Carousel */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Available Lessons</h3>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {/* Show first 2 sample lessons */}
                <Link href="/lesson/1" className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 min-w-[200px] h-44 flex flex-col justify-between hover:shadow-lg transition-shadow">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Level 1</span>
                      <span className="text-xs text-green-600 dark:text-green-400 font-medium">Start</span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Grammar Basics</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Learn fundamental English grammar</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-400">50 XP</span>
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">Begin →</span>
                  </div>
                </Link>

                <Link href="/lesson/2" className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 min-w-[200px] h-44 flex flex-col justify-between hover:shadow-lg transition-shadow">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Level 1</span>
                      <span className="text-xs text-green-600 dark:text-green-400 font-medium">Start</span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Sentence Structure</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Build well-formed sentences</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">60 XP</span>
                    <span className="text-xs font-semibold text-blue-600">Begin →</span>
                  </div>
                </Link>

                {/* Coming soon placeholder */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-dashed border-gray-300 dark:border-gray-600 min-w-[200px] h-44 flex flex-col justify-center items-center opacity-60">
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">More Lessons</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 text-center">Coming Soon</p>
                </div>
              </div>
            </div>

            {/* Dojo Classes Table */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Dojo Classes</h3>
                <Link href="/dojo" className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 font-medium">View All →</Link>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Class</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Teacher</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Progress</th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {dojoClasses && dojoClasses.length > 0 ? (
                      dojoClasses.slice(0, 3).map((dojoClass: { _id: Id<"dojoClasses">; name: string; icon?: string }) => (
                        <tr key={dojoClass._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{dojoClass.icon || '🥋'}</span>
                              <span className="font-semibold text-gray-900 dark:text-white">{dojoClass.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-600 dark:text-gray-400">Teacher</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 max-w-32">
                                <div
                                  className={`h-full rounded-full bg-linear-to-r ${theme.accent}`}
                                  style={{ width: '0%' }}
                                />
                              </div>
                              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">0%</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                              Active
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                          <p className="mb-2">You haven&apos;t joined any dojo classes yet</p>
                          <Link href="/dojo/join" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 font-medium text-sm">
                            Join a class →
                          </Link>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar with Collapse */}
        <CollapsibleSidebar side="right">
          <div className="p-4 space-y-4 h-full overflow-y-auto">
            {/* Profile Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-12 h-12 rounded-full bg-linear-to-br ${theme.accent} flex items-center justify-center text-white font-bold`}>
                {userData.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">{userData.name}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">Level {userData.level}</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500 dark:text-gray-400">Current XP</span>
                <span className="font-semibold text-gray-900 dark:text-white">{userData.currentXP} / {userData.nextLevelXP}</span>
              </div>
              <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-full rounded-full bg-linear-to-r ${theme.accent}`}
                  style={{ width: `${(userData.currentXP / userData.nextLevelXP) * 100}%` }}
                />
              </div>
            </div>
            <Link href="/profile" className="block text-center mt-3 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 font-medium">
              View Profile →
            </Link>
          </div>

          {/* Weekly Activity */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="text-xs font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">Weekly Activity</h3>
            <div className="flex items-end justify-between gap-1 h-32">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <div key={`activity-${index}`} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex items-end justify-center" style={{ height: '100px' }}>
                    <div
                      className="w-full rounded-t bg-gray-200 dark:bg-gray-700"
                      style={{ height: '8px' }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{day}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-3">
              Complete lessons to see your activity 📈
            </p>
          </div>

          {/* Quick Start */}
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wide">Quick Start</h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-start gap-2 p-2 rounded bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800">
                <div className="w-4 h-4 rounded border-2 border-blue-500 dark:border-blue-400 mt-0.5 shrink-0" />
                <span className="text-xs leading-tight text-gray-900 dark:text-gray-200">
                  Complete your first lesson to earn XP
                </span>
              </div>
              <div className="flex items-start gap-2 p-2 rounded bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800">
                <div className="w-4 h-4 rounded border-2 border-green-500 dark:border-green-400 mt-0.5 shrink-0" />
                <span className="text-xs leading-tight text-gray-900 dark:text-gray-200">
                  Join a Dojo class with your code
                </span>
              </div>
            </div>
          </div>
          </div>
        </CollapsibleSidebar>
      </div>
  );
}
