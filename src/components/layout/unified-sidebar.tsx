'use client';

import Link from 'next/link';
import { useClerk } from '@clerk/nextjs';
import { useCurrentUser } from '@/hooks/use-current-user';
import { Button } from '@/components/ui/button';

interface UnifiedSidebarProps {
  selectedTrack?: 'english' | 'cs';
  onTrackChange?: (track: 'english' | 'cs') => void;
}

export function UnifiedSidebar({ selectedTrack = 'english', onTrackChange }: UnifiedSidebarProps) {
  const { signOut } = useClerk();
  const { user } = useCurrentUser();
  
  const trackProgress = user ? (selectedTrack === 'english' ? user.englishTrackProgress : user.csTrackProgress) : null;

  const theme = {
    accent: selectedTrack === 'english' 
      ? 'from-blue-500 to-purple-600' 
      : 'from-green-500 to-teal-600',
  };

  const userData = {
    name: user?.displayName || user?.username || 'Student',
    level: trackProgress?.currentLevel || 1,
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

      {/* User Section */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full bg-linear-to-br ${theme.accent} flex items-center justify-center text-white font-bold text-xs`}>
            {userData.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">{userData.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Level {userData.level}</p>
          </div>
        </div>
        <button
          onClick={() => signOut({ redirectUrl: '/auth/sign-in' })}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 text-sm font-medium transition-colors"
        >
          🚪 Sign Out
        </button>
      </div>
    </aside>
  );
}
