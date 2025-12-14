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
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen shadow-sm">
      {/* Logo & Track Toggle */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-4">
          <div className={`h-10 w-10 rounded-lg bg-linear-to-br ${theme.accent} flex items-center justify-center`}>
            <span className="text-sm font-bold text-white">LP</span>
          </div>
          <span className="text-lg font-bold text-foreground">LearnPath</span>
        </div>
        
        {/* Track Toggle */}
        <div className="flex gap-2">
          <Button
            variant={selectedTrack === 'english' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onTrackChange?.('english')}
            className={`flex-1 text-xs ${
              selectedTrack === 'english'
                ? 'bg-blue-100 text-blue-700 border border-blue-300 hover:bg-blue-200'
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
                ? 'bg-emerald-100 text-emerald-700 border border-emerald-300 hover:bg-emerald-200'
                : ''
            }`}
          >
            💻 CS
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <Link href="/learn" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground text-sm transition-colors">
          📊 Dashboard
        </Link>
        <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground text-sm transition-colors">
          🏆 Achievements
        </Link>
        <Link href="/dojo/join" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground text-sm transition-colors">
          🥋 Dojo Classes
        </Link>
        <Link href="/teacher" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground text-sm transition-colors">
          👨‍🏫 Teacher
        </Link>
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full bg-linear-to-br ${theme.accent} flex items-center justify-center text-white font-bold text-xs`}>
            {userData.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-foreground truncate">{userData.name}</p>
            <p className="text-xs text-muted-foreground">Level {userData.level}</p>
          </div>
        </div>
        <button
          onClick={() => signOut({ redirectUrl: '/auth/sign-in' })}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 text-sm font-medium transition-colors"
        >
          🚪 Sign Out
        </button>
      </div>
    </aside>
  );
}
