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
  ChevronDown,
  ChevronRight,
  LogOut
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
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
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

  const isTeacher = user?.role === 'teacher';

  const navItems = [
    { href: '/learn', icon: Home, label: 'Dashboard', show: true },
    { href: '/profile', icon: Trophy, label: 'Achievements', show: true },
    { href: '/dojo/join', icon: Users, label: 'Dojo Classes', show: true },
    { href: '/teacher', icon: GraduationCap, label: 'Teacher', show: isTeacher },
  ].filter(item => item.show);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <aside className="w-64 bg-[#0F172A] flex flex-col h-screen">
      {/* User Profile Section */}
      <div className="p-4 border-b border-slate-800">
        <button
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className="w-full flex items-center gap-3 group relative"
        >
          {/* Avatar */}
          <div className="h-10 w-10 rounded-xl bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm shrink-0 shadow-lg">
            {userInitials}
          </div>
          
          {/* User Info */}
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-semibold text-white truncate">
              {userData.name}
            </p>
            <p className="text-xs text-slate-400 truncate">
              {userEmail}
            </p>
          </div>
          
          {/* Chevron */}
          <ChevronDown 
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              showProfileMenu ? 'rotate-180' : ''
            }`} 
          />
        </button>

        {/* Profile Dropdown Menu */}
        {showProfileMenu && (
          <div className="mt-3 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700/50 overflow-hidden">
            <Link
              href="/settings"
              className="flex items-center gap-3 px-4 py-2.5 text-slate-300 hover:text-white hover:bg-slate-700/50 text-sm font-medium transition-all duration-200"
              onClick={() => setShowProfileMenu(false)}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
              <ChevronRight className="w-4 h-4 ml-auto" />
            </Link>
            <button
              onClick={() => {
                setShowProfileMenu(false);
                signOut({ redirectUrl: '/auth/sign-in' });
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 text-sm font-medium transition-all duration-200"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </button>
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="p-4">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-slate-400 transition-colors" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-10 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 focus:bg-slate-800 transition-all duration-200"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-xs font-semibold text-slate-500 bg-slate-900/50 border border-slate-700/50 rounded">
            /
          </kbd>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group relative ${
                active
                  ? 'bg-slate-800 text-white shadow-lg shadow-slate-900/50'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {/* Active indicator bar */}
              {active && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full" />
              )}
              
              <Icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                active ? 'scale-110' : 'group-hover:scale-110'
              }`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Learning Track Selector */}
      <div className="p-4 border-t border-slate-800">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-1">
          Learning Track
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => onTrackChange?.('english')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              selectedTrack === 'english'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/50'
            }`}
          >
            <span className="text-base">🇬🇧</span>
            <span>English</span>
          </button>
          <button
            onClick={() => onTrackChange?.('cs')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              selectedTrack === 'cs'
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                : 'bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/50'
            }`}
          >
            <span className="text-base">💻</span>
            <span>CS</span>
          </button>
        </div>
      </div>

      {/* Settings Link at Bottom */}
      <div className="p-4 pt-0">
        <Link
          href="/settings"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
            pathname === '/settings'
              ? 'bg-slate-800 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
          }`}
        >
          <Settings className="w-5 h-5 shrink-0 group-hover:rotate-90 transition-transform duration-200" />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
