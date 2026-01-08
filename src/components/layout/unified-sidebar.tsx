'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useClerk } from '@clerk/nextjs';
import { useCurrentUser } from '@/hooks/use-current-user';
import { 
  LayoutDashboard, 
  Trophy, 
  // Users, // HIDDEN: Dojo features
  // GraduationCap, // HIDDEN: Teacher features
  LogOut,
  Gamepad2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Settings,
  Flame,
  Globe
} from 'lucide-react';
import { useI18n } from '@/providers/i18n-provider';
import { Locale } from '@/lib/i18n';

interface UnifiedSidebarProps {
  isCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
}

export function UnifiedSidebar({ 
  isCollapsed: controlledCollapsed,
  onCollapsedChange
}: UnifiedSidebarProps) {
  const { signOut } = useClerk();
  const { user } = useCurrentUser();
  const pathname = usePathname();
  const { t, locale, setLocale } = useI18n();
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  // Use controlled or internal state
  const isCollapsed = controlledCollapsed ?? internalCollapsed;
  const setIsCollapsed = onCollapsedChange ?? setInternalCollapsed;

  const isAdmin = user?.role === 'admin';
  const userName = user?.displayName || user?.username || 'Student';
  const userEmail = user?.email || 'student@example.com';
  const userInitials = userName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);

  // Get streak data from user progress
  const progress = user?.progress;
  const streakDays = progress?.currentStreak ?? 0;
  const dailyGoal = { completed: 0, total: 3 };

  // Language options
  const languages: { code: Locale; name: string; nativeName: string; flag: string }[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
    { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
  ];

  const currentLanguage = languages.find(l => l.code === locale) || languages[0];

  const navItems = [
    { href: '/learn', icon: LayoutDashboard, label: t.nav.dashboard, show: true },
    { href: '/classes', icon: Gamepad2, label: t.nav.game, show: true },
    { href: '/profile', icon: Trophy, label: t.nav.achievements, show: true },
    // HIDDEN: Dojo features (kept for future use)
    // { href: '/dojo/join', icon: Users, label: t.nav.dojoClasses, show: true },
    // { href: '/teacher', icon: GraduationCap, label: t.nav.teacher, show: isTeacher },
    { href: '/admin', icon: Settings, label: 'Admin', show: isAdmin },
  ].filter(item => item.show);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <aside className={`
      ${isCollapsed ? 'w-16' : 'w-64'} 
      bg-linear-to-b from-slate-900 via-slate-900 to-slate-950 flex flex-col h-screen transition-all duration-300 ease-in-out relative border-r border-slate-800/50
    `}>
      {/* Collapse Toggle Button - Modern floating style */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-4 top-6 w-8 h-8 bg-emerald-600 hover:bg-emerald-500 rounded-full flex items-center justify-center transition-all shadow-2xl z-50 border-2 border-slate-800 hover:scale-110 group"
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-white group-hover:-translate-x-0.5 transition-transform" />
        )}
      </button>

      {/* Logo/Brand */}
      <div className={`px-4 pt-8 pb-6 ${isCollapsed ? 'flex flex-col items-center' : ''}`}>
        {isCollapsed ? (
          <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-2xl shadow-lg border-2 border-emerald-400/20">
            🌱
          </div>
        ) : (
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-2xl bg-linear-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold shadow-lg border-2 border-emerald-400/20">
              🌱
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              Sproutly
            </h1>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col justify-center px-3">
        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  relative flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 group
                  ${isCollapsed ? 'justify-center' : ''}
                  ${active
                    ? 'text-white bg-emerald-600/90 shadow-lg shadow-emerald-500/20 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50 hover:border hover:border-slate-700/50'
                  }
                `}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-white' : 'group-hover:text-emerald-400'}`} strokeWidth={2} />
                {!isCollapsed && <span className="tracking-wide">{item.label}</span>}
                
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800 text-white text-sm rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-2xl border border-slate-700">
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
        {/* Language Selector */}
        <div className={`px-2 py-3 ${isCollapsed ? 'flex flex-col items-center' : ''}`}>
          {!isCollapsed && (
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2 px-3">
              {t.nav.interfaceLanguage || 'Interface Language'}
            </p>
          )}
          
          <div className="relative">
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className={`
                ${isCollapsed ? 'w-10 h-10 justify-center' : 'w-full justify-between px-3'} 
                flex items-center gap-2 py-2 rounded-lg text-sm font-medium transition-all duration-200
                bg-slate-800/50 hover:bg-slate-700/50 text-white
              `}
              title={isCollapsed ? currentLanguage.nativeName : undefined}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{currentLanguage.flag}</span>
                {!isCollapsed && <span>{currentLanguage.nativeName}</span>}
              </div>
              {!isCollapsed && (
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${showLanguageMenu ? 'rotate-180' : ''}`} />
              )}
            </button>

            {/* Language Dropdown */}
            {showLanguageMenu && (
              <div className={`absolute ${isCollapsed ? 'left-full ml-2 bottom-0' : 'bottom-full left-0 right-0 mb-2'} bg-slate-800 rounded-lg border border-slate-700 overflow-hidden shadow-xl z-50`}>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLocale(lang.code);
                      setShowLanguageMenu(false);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors
                      ${locale === lang.code 
                        ? 'bg-emerald-600/20 text-emerald-400' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                      }
                    `}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span>{lang.nativeName}</span>
                    {locale === lang.code && (
                      <span className="ml-auto text-emerald-400">✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Compact language buttons when collapsed */}
          {isCollapsed && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg">
              <Globe className="w-4 h-4" />
            </div>
          )}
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
            <div className="bg-gradient-to-r from-orange-500/20 to-yellow-500/10 rounded-lg p-3 border border-orange-500/20">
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
                  className="h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full transition-all duration-500"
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
                className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-semibold text-sm relative"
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
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-semibold text-sm relative shrink-0">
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
                    <span>{t.nav.profile}</span>
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Settings className="w-4 h-4" />
                    <span>{t.nav.settings}</span>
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
                    <span>{t.nav.signOut}</span>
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
