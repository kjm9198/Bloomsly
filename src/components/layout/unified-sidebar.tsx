'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useClerk } from '@clerk/nextjs';
import { useCurrentUser } from '@/hooks/use-current-user';
import { 
  Home, 
  Trophy, 
  Users, 
  GraduationCap, 
  Search,
  Settings,
  ChevronDown
} from 'lucide-react';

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
  const pathname = usePathname();
  const [showSettings, setShowSettings] = useState(false);
  
  const trackProgress = user ? (selectedTrack === 'english' ? user.englishTrackProgress : user.csTrackProgress) : null;

  const userData = propUserData || {
    name: user?.displayName || user?.username || 'Student',
    level: trackProgress?.currentLevel || 1,
    currentXP: trackProgress?.totalXP || 0,
    nextLevelXP: ((trackProgress?.currentLevel || 1) * 1000),
    streak: trackProgress?.currentStreak || 0,
    completedLessons: trackProgress?.completedLessons?.length || 0,
  };

  const userEmail = user?.email || 'student@example.com';
  const userInitials = userData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const navItems = [
    { href: '/learn', icon: Home, label: 'Dashboard' },
    { href: '/profile', icon: Trophy, label: 'Achievements' },
    { href: '/dojo/join', icon: Users, label: 'Dojo Classes' },
    { href: '/teacher', icon: GraduationCap, label: 'Teacher' },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <aside className="w-64 bg-gray-50 dark:bg-gray-900 flex flex-col h-screen">
      {/* Profile Section */}
      <div className="p-6">
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="w-full flex items-center gap-3 group"
        >
          <div className="h-12 w-12 rounded-2xl bg-gray-900 dark:bg-gray-800 flex items-center justify-center text-white font-semibold text-sm shrink-0">
            {userInitials}
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {userData.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {userEmail}
            </p>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showSettings ? 'rotate-180' : ''}`} />
        </button>

        {/* Settings Dropdown */}
        {showSettings && (
          <div className="mt-3 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
            <Link
              href="/settings"
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm transition-colors"
              onClick={() => setShowSettings(false)}
            >
              <Settings className="w-4 h-4" />
              Settings
            </Link>
            <button
              onClick={() => {
                setShowSettings(false);
                signOut({ redirectUrl: '/auth/sign-in' });
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 text-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="px-6 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-10 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-xs font-semibold text-gray-400 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded">
            /
          </kbd>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Track Selector at Bottom */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2 px-3">
          Learning Track
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => onTrackChange?.('english')}
            className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              selectedTrack === 'english'
                ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 shadow-sm'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            📚 English
          </button>
          <button
            onClick={() => onTrackChange?.('cs')}
            className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              selectedTrack === 'cs'
                ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 shadow-sm'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            💻 CS
          </button>
        </div>
      </div>
    </aside>
  );
}
