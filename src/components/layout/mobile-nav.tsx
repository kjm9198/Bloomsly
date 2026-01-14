'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCurrentUser } from '@/hooks/use-current-user';
import { 
  LayoutDashboard, 
  Trophy, 
  Gamepad2,
  Settings,
  Flame,
  Home
} from 'lucide-react';
import { useI18n } from '@/providers/i18n-provider';
import { SproutlyLogo } from '@/components/ui/sproutly-logo';

export function MobileNav() {
  const { user } = useCurrentUser();
  const pathname = usePathname();
  const { t } = useI18n();

  const isAdmin = user?.role === 'admin';
  const userName = user?.displayName || user?.username || 'Student';
  const userInitials = userName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);

  // Get streak data from user progress
  const progress = user?.progress;
  const streakDays = progress?.currentStreak ?? 0;

  const navItems = [
    { href: '/learn', icon: LayoutDashboard, label: t.nav.dashboard, show: true },
    { href: '/game-hub', icon: Gamepad2, label: t.nav.game, show: true },
    { href: '/profile', icon: Trophy, label: t.nav.profile, show: true },
    { href: '/settings', icon: Settings, label: t.settings.title, show: true },
    { href: '/admin', icon: Settings, label: 'Admin', show: isAdmin },
  ].filter(item => item.show);

  // Bottom navigation items (main 4)
  const bottomNavItems = [
    { href: '/learn', icon: Home, label: t.nav.dashboard },
    { href: '/game-hub', icon: Gamepad2, label: t.nav.game },
    { href: '/profile', icon: Trophy, label: t.nav.profile },
    { href: '/settings', icon: Settings, label: t.settings.title },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      {/* Mobile Top Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-background/95 backdrop-blur-md border-b border-border z-40 px-4 flex items-center justify-between safe-area-top">
        {/* Logo */}
        <Link href="/learn" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-sm bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
            <SproutlyLogo className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-foreground">Sproutsly</span>
        </Link>
        
        {/* Right side: User Info & Streak */}
        <div className="flex items-center gap-3">
          {/* User avatar/initials */}
          <Link href="/profile" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-xs">
              {userInitials}
            </div>
          </Link>
          
          {/* Streak badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-orange-100 dark:bg-orange-900/30">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">{streakDays}</span>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border z-40 safe-area-bottom">
        <div className="flex items-center justify-around h-16 px-2">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex flex-col items-center justify-center gap-0.5 w-16 h-14 rounded-sm transition-all duration-200
                  ${active 
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : 'text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                <div className={`
                  w-10 h-10 flex items-center justify-center rounded-sm transition-all
                  ${active ? 'bg-indigo-100 dark:bg-indigo-900/30' : ''}
                `}>
                  <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
                </div>
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
