'use client';

import { useState, useCallback, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useClerk, useUser } from '@clerk/nextjs';
import { useCurrentUser } from '@/hooks/use-current-user';
import { 
  LayoutDashboard, 
  Trophy, 
  Users, 
  GraduationCap, 
  LogOut,
  BookOpen,
  ChevronLeft,
  ChevronDown,
  Settings,
  Flame
} from 'lucide-react';

interface UnifiedSidebarProps {
  selectedTrack?: 'english' | 'cs';
  onTrackChange?: (track: 'english' | 'cs') => void;
  isCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
}

const SIDEBAR_COLLAPSED_KEY = 'sidebar-collapsed';

// Custom hook to sync with localStorage
function useLocalStorageCollapsed() {
  const subscribe = useCallback((callback: () => void) => {
    window.addEventListener('storage', callback);
    return () => window.removeEventListener('storage', callback);
  }, []);
  
  const getSnapshot = useCallback(() => {
    return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
  }, []);
  
  const getServerSnapshot = useCallback(() => false, []);
  
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function UnifiedSidebar({ 
  selectedTrack = 'english', 
  onTrackChange,
  isCollapsed: controlledCollapsed,
  onCollapsedChange
}: UnifiedSidebarProps) {
  const { signOut } = useClerk();
  const { user: clerkUser } = useUser();
  const { user: convexUser } = useCurrentUser();
  const pathname = usePathname();
  
  const storedCollapsed = useLocalStorageCollapsed();
  const [localCollapsed, setLocalCollapsed] = useState(storedCollapsed);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Use controlled state if provided, else local state
  const isCollapsed = controlledCollapsed ?? localCollapsed;
  
  // Toggle collapse and persist
  const toggleCollapsed = () => {
    const newValue = !isCollapsed;
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(newValue));
    if (onCollapsedChange) {
      onCollapsedChange(newValue);
    } else {
      setLocalCollapsed(newValue);
    }
  };

  const isTeacher = convexUser?.role === 'teacher';
  
  // Get user display name from Clerk (priority: firstName > username > email)
  const userName = clerkUser?.firstName || 
                   clerkUser?.username || 
                   clerkUser?.emailAddresses?.[0]?.emailAddress?.split('@')[0] || 
                   convexUser?.displayName || 
                   'Student';
  const userEmail = clerkUser?.emailAddresses?.[0]?.emailAddress || convexUser?.email || '';
  const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'ST';

  // Mock streak data - in production, fetch from Convex
  const streakDays = 5;
  const dailyGoal = { completed: 2, total: 3 };

  const navItems = [
    { href: '/learn', icon: LayoutDashboard, label: 'Dashboard', show: true },
    { href: '/classes', icon: BookOpen, label: 'Classes', show: true },
    { href: '/profile', icon: Trophy, label: 'Achievements', show: true },
    { href: '/dojo/join', icon: Users, label: 'Dojo Classes', show: true },
    { href: '/teacher', icon: GraduationCap, label: 'Teacher', show: isTeacher },
  ].filter(item => item.show);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <aside className={`
      ${isCollapsed ? 'w-16' : 'w-56'} 
      bg-[#0A1628] flex flex-col h-screen transition-all duration-300 ease-in-out
    `}>
      {/* Logo/Brand with Collapse Toggle */}
      <div className={`px-3 py-5 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {isCollapsed ? (
          <div className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            SG
          </div>
        ) : (
          <>
            <h1 className="text-lg font-bold text-white tracking-tight">
              Small Giants
            </h1>
            <button
              onClick={toggleCollapsed}
              className="w-7 h-7 bg-slate-700/50 hover:bg-slate-600 rounded-md flex items-center justify-center transition-colors"
              aria-label="Collapse sidebar"
            >
              <ChevronLeft className="w-4 h-4 text-slate-400" />
            </button>
          </>
        )}
        {isCollapsed && (
          <button
            onClick={toggleCollapsed}
            className="absolute top-5 left-1/2 -translate-x-1/2 w-9 h-9 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm hover:opacity-90 transition-opacity"
            aria-label="Expand sidebar"
          >
            SG
          </button>
        )}
      </div>

      {/* Main Navigation - Centered */}
      <nav className="flex-1 flex flex-col justify-center px-2">
        <div className="space-y-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  relative flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 group
                  ${isCollapsed ? 'justify-center' : ''}
                  ${active
                    ? 'text-white bg-white/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }
                `}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                {!isCollapsed && <span>{item.label}</span>}
                
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-lg">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-slate-800/50">
        {/* Learning Track Selector */}
        <div className={`px-2 py-3 ${isCollapsed ? 'flex flex-col items-center gap-2' : ''}`}>
          {!isCollapsed && (
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2 px-3">
              Learning Track
            </p>
          )}
          <div className={`flex ${isCollapsed ? 'flex-col' : ''} gap-1.5`}>
            <button
              onClick={() => onTrackChange?.('english')}
              className={`
                ${isCollapsed ? 'w-10 h-10' : 'flex-1'} 
                flex items-center justify-center gap-1.5 px-2 py-2 rounded-md text-xs font-medium transition-all duration-200
                ${selectedTrack === 'english'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
                }
              `}
              title={isCollapsed ? 'English' : undefined}
            >
              <span>🇬🇧</span>
              {!isCollapsed && <span>English</span>}
            </button>
            <button
              onClick={() => onTrackChange?.('cs')}
              className={`
                ${isCollapsed ? 'w-10 h-10' : 'flex-1'} 
                flex items-center justify-center gap-1.5 px-2 py-2 rounded-md text-xs font-medium transition-all duration-200
                ${selectedTrack === 'cs'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
                }
              `}
              title={isCollapsed ? 'Computer Science' : undefined}
            >
              <span>💻</span>
              {!isCollapsed && <span>CS</span>}
            </button>
          </div>
        </div>

        {/* Streak/Goal Card */}
        <div className={`px-2 py-2 ${isCollapsed ? 'flex justify-center' : ''}`}>
          {isCollapsed ? (
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center relative group">
              <Flame className="w-5 h-5 text-orange-400" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                {streakDays}
              </span>
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg">
                {streakDays} day streak! 🔥
              </div>
            </div>
          ) : (
            <div className="bg-linear-to-r from-orange-500/20 to-yellow-500/10 rounded-lg p-3 border border-orange-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-orange-500/30 flex items-center justify-center">
                  <Flame className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{streakDays} day streak!</p>
                  <p className="text-xs text-slate-400">{dailyGoal.completed}/{dailyGoal.total} lessons today</p>
                </div>
              </div>
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-linear-to-r from-orange-500 to-yellow-500 rounded-full transition-all duration-500"
                  style={{ width: `${(dailyGoal.completed / dailyGoal.total) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className={`px-2 py-3 ${isCollapsed ? 'flex justify-center' : ''}`}>
          {isCollapsed ? (
            <div className="relative group">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm relative"
              >
                {userInitials}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0A1628]" />
              </button>
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg">
                {userName}
              </div>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm relative shrink-0">
                  {userInitials}
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0A1628]" />
                </div>
                
                {/* User Info */}
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-sm font-medium text-white truncate">{userName}</p>
                  <p className="text-xs text-slate-400 truncate">{userEmail}</p>
                </div>

                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`} />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-slate-800 rounded-lg border border-slate-700 overflow-hidden shadow-xl z-50">
                  <Link
                    href="/profile"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Trophy className="w-4 h-4" />
                    <span>Profile</span>
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </Link>
                  <div className="border-t border-slate-700" />
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      signOut({ redirectUrl: '/auth/sign-in' });
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
