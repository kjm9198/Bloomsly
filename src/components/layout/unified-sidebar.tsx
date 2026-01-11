'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useClerk } from '@clerk/nextjs';
import { useCurrentUser } from '@/hooks/use-current-user';
import { motion, AnimatePresence } from 'framer-motion';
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
  Globe,
  Check
} from 'lucide-react';
import { useI18n } from '@/providers/i18n-provider';
import { SproutlyLogo } from '@/components/ui/sproutly-logo';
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
  // MINI MODE: Default to collapsed for high-density UI
  const [internalCollapsed, setInternalCollapsed] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  // HOVER EXPANSION STATE
  const [isHovering, setIsHovering] = useState(false);

  // Use controlled or internal state
  const isCollapsed = controlledCollapsed ?? internalCollapsed;
  const setIsCollapsed = onCollapsedChange ?? setInternalCollapsed;
  
  // Determine if sidebar should show expanded (on hover or when pinned open)
  const isExpanded = !isCollapsed || isHovering;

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
    <motion.aside 
      onMouseEnter={() => isCollapsed && setIsHovering(true)}
      onMouseLeave={() => isCollapsed && setIsHovering(false)}
      animate={{ width: isExpanded ? 288 : 80 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-[#0f172a]/80 backdrop-blur-2xl flex flex-col h-screen relative border-r border-white/5 shadow-2xl"
    >
      {/* Logo/Brand */}
      <div className="px-4 pt-8 pb-4 flex flex-col items-center">
        <motion.div 
          animate={{ scale: isExpanded ? 1 : 0.9 }}
          className="w-12 h-12 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg"
        >
          <SproutlyLogo className="w-7 h-7 text-white" />
        </motion.div>
        <AnimatePresence>
          {isExpanded && (
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-2xl font-black text-white tracking-tight mt-3"
            >
              Sproutly
            </motion.h1>
          )}
        </AnimatePresence>
      </div>

      {/* Collapse Toggle Button - Simple icon under logo */}
      <div className={`px-4 pb-4 ${isCollapsed ? 'flex justify-center' : 'flex justify-end'}`}>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-muted hover:bg-accent text-muted-foreground hover:text-foreground transition-all border border-border"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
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
                  relative flex items-center gap-4 px-4 py-4 rounded-xl font-semibold transition-all duration-200 group
                  ${!isExpanded ? 'justify-center' : ''}
                  ${active
                    ? 'text-indigo-400 bg-indigo-600/20 shadow-[inset_0_0_10px_rgba(99,102,241,0.2)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <Icon className={`w-6 h-6 shrink-0 ${active ? 'text-indigo-400' : 'group-hover:text-indigo-400'}`} strokeWidth={2} />
                <AnimatePresence>
                  {isExpanded && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="tracking-wide"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                
                {/* Tooltip for mini mode */}
                {!isExpanded && (
                  <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800/95 text-white text-sm rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-2xl border border-white/10">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-border">
        {/* Language Selector */}
        <div className={`px-2 py-3 ${isCollapsed ? 'flex flex-col items-center' : ''}`}>
          {!isCollapsed && (
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-2 px-3">
              {t.nav.interfaceLanguage || 'Interface Language'}
            </p>
          )}
          
          <div className="relative">
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className={`
                ${isCollapsed ? 'w-10 h-10 justify-center' : 'w-full justify-between px-3'} 
                flex items-center gap-2 py-2 rounded-lg text-sm font-medium transition-all duration-200
                bg-muted hover:bg-accent text-foreground
              `}
              title={isCollapsed ? currentLanguage.nativeName : undefined}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{currentLanguage.flag}</span>
                {!isCollapsed && <span>{currentLanguage.nativeName}</span>}
              </div>
              {!isCollapsed && (
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${showLanguageMenu ? 'rotate-180' : ''}`} />
              )}
            </button>

            {/* Language Dropdown */}
            {showLanguageMenu && (
              <div className={`absolute ${isCollapsed ? 'left-full ml-2 bottom-0' : 'bottom-full left-0 right-0 mb-2'} bg-popover rounded-lg border border-border overflow-hidden shadow-xl z-50`}>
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
                        ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' 
                        : 'text-foreground hover:bg-accent'
                      }
                    `}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span>{lang.nativeName}</span>
                    {locale === lang.code && (
                      <Check className="ml-auto w-4 h-4 text-indigo-500" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Compact language buttons when collapsed */}
          {isCollapsed && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg">
              <Globe className="w-4 h-4" />
            </div>
          )}
        </div>

        {/* Streak/Goal Card */}
        <div className={`px-2 py-2 ${isCollapsed ? 'flex justify-center' : ''}`}>
          {isCollapsed ? (
            <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center relative group">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
                {streakDays}
              </span>
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg border border-border">
                {streakDays} day streak! 🔥
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/20 dark:to-amber-900/20 rounded-lg p-3 border border-orange-200 dark:border-orange-800/30">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-orange-200 dark:bg-orange-800/30 flex items-center justify-center">
                  <Flame className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{streakDays} day streak!</p>
                  <p className="text-xs text-muted-foreground">{dailyGoal.completed}/{dailyGoal.total} lessons today</p>
                </div>
              </div>
              <div className="h-1.5 bg-orange-200 dark:bg-orange-800/30 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-500"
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
                className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm relative"
              >
                {userInitials}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-sidebar" />
              </button>
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-sm rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg border border-border">
                {userName}
              </div>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors"
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm relative shrink-0">
                  {userInitials}
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-sidebar" />
                </div>
                
                {/* User Info */}
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-sm font-medium text-foreground truncate">{userName}</p>
                  <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
                </div>

                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`} />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-popover rounded-lg border border-border overflow-hidden shadow-xl z-50">
                  <Link
                    href="/profile"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-accent transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Trophy className="w-4 h-4" />
                    <span>{t.nav.profile}</span>
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-accent transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Settings className="w-4 h-4" />
                    <span>{t.nav.settings}</span>
                  </Link>
                  <div className="border-t border-border" />
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      signOut({ redirectUrl: '/auth/sign-in' });
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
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
    </motion.aside>
  );
}
