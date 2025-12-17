'use client';

import Link from 'next/link';
import { useClerk } from '@clerk/nextjs';
import { useCurrentUser } from '@/hooks/use-current-user';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { LogOut } from 'lucide-react';

interface UnifiedSidebarProps {
  selectedTrack?: 'english' | 'cs';
  onTrackChange?: (track: 'english' | 'cs') => void;
  userData?: {
    name: string;
    level: number;
    currentXP: number;
    nextLevelXP: number;
    streak: number;
    completedLessons: number;
  };
}

export function UnifiedSidebar({ selectedTrack = 'english', onTrackChange, userData: propUserData }: UnifiedSidebarProps) {
  const { signOut } = useClerk();
  const { user } = useCurrentUser();
  
  const trackProgress = user ? (selectedTrack === 'english' ? user.englishTrackProgress : user.csTrackProgress) : null;

  const theme = {
    accent: selectedTrack === 'english' 
      ? 'from-blue-500 to-purple-600' 
      : 'from-green-500 to-teal-600',
  };

  const userData = propUserData || {
    name: user?.displayName || user?.username || 'Student',
    level: trackProgress?.currentLevel || 1,
    currentXP: trackProgress?.totalXP || 0,
    nextLevelXP: ((trackProgress?.currentLevel || 1) * 1000),
    streak: trackProgress?.currentStreak || 0,
    completedLessons: trackProgress?.completedLessons?.length || 0,
  };

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col h-screen shadow-sm">
      {/* Logo & Track Toggle */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2 mb-4">
          <div className={`h-10 w-10 rounded-lg bg-linear-to-br ${theme.accent} flex items-center justify-center`}>
            <span className="text-sm font-bold text-white">LP</span>
          </div>
          <span className="text-lg font-bold text-gray-900 dark:text-white">LearnPath</span>
        </div>
        
        {/* Track Toggle */}
        <div className="flex gap-2">
          <Button
            variant={selectedTrack === 'english' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onTrackChange?.('english')}
            className={`flex-1 text-xs ${
              selectedTrack === 'english'
                ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700 hover:bg-blue-200 dark:hover:bg-blue-900/60'
                : ''
            }`}
          >
            📚 English
          </Button>
          <Button
            variant={selectedTrack === 'cs' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onTrackChange?.('cs')}
            className={`flex-1 text-xs ${
              selectedTrack === 'cs'
                ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-200 dark:hover:bg-emerald-900/60'
                : ''
            }`}
          >
            💻 CS
          </Button>
        </div>
      </div>

      {/* Profile Section */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-12 h-12 rounded-full bg-linear-to-br ${theme.accent} flex items-center justify-center text-white font-bold text-sm`}>
            {userData.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{userData.name}</p>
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
              className={`h-full rounded-full bg-linear-to-r ${theme.accent} transition-all duration-300`}
              style={{ width: `${(userData.currentXP / userData.nextLevelXP) * 100}%` }}
            />
          </div>
        </div>
        <Link href="/profile" className="block text-center mt-3 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-500 font-medium">
          View Profile →
        </Link>
      </div>

      {/* Weekly Activity */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <h3 className="text-xs font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">Weekly Activity</h3>
        <div className="flex items-end justify-between gap-1 h-24">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
            <div key={`activity-${index}`} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end justify-center" style={{ height: '70px' }}>
                <div
                  className="w-full rounded-t bg-gray-200 dark:bg-gray-700"
                  style={{ height: '6px' }}
                />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">{day}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">
          Complete lessons to see your activity 📈
        </p>
      </div>

      {/* Quick Start */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <h3 className="text-xs font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">Quick Start</h3>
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

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <Link href="/learn" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm transition-colors">
          📊 Dashboard
        </Link>
        <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm transition-colors">
          🏆 Achievements
        </Link>
        <Link href="/dojo/join" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm transition-colors">
          🥋 Dojo Classes
        </Link>
        <Link href="/teacher" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm transition-colors">
          👨‍🏫 Teacher
        </Link>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Appearance</span>
          <ModeToggle />
        </div>
        <Button
          onClick={() => signOut({ redirectUrl: '/auth/sign-in' })}
          variant="outline"
          className="w-full justify-start gap-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 border-red-200 dark:border-red-900/50"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
