'use client';

import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface NavItem {
  icon: string;
  label: string;
  href: string;
  badge?: string;
}

const navItems: NavItem[] = [
  { icon: '📊', label: 'Dashboard', href: '/learn' },
  { icon: '📚', label: 'Learning Path', href: '/learn' },
  { icon: '🥋', label: 'Dojo Classes', href: '/dojo/join' },
  { icon: '🏆', label: 'Achievements', href: '/profile' },
];

interface SidebarNavigationProps {
  isCollapsed?: boolean;
}

export function SidebarNavigation({ isCollapsed = false }: SidebarNavigationProps) {
  const [activeTrack, setActiveTrack] = useState<'english' | 'cs'>('english');

  return (
    <aside className={cn(
      "bg-sidebar border-r border-sidebar-border h-screen overflow-y-auto flex flex-col fixed left-0 top-0 transition-all duration-300",
      isCollapsed ? "w-20" : "w-64"
    )}>
      {/* Logo Section */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-3 mb-8 justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-purple-600">
            <span className="text-sm font-bold text-white">SG</span>
          </div>
          {!isCollapsed && <span className="text-lg font-bold text-foreground">Small Giants</span>}
        </Link>

        {/* Track Selector */}
        {!isCollapsed && <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Learning Track</p>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTrack('english')}
              className={cn(
                'flex-1 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                activeTrack === 'english'
                  ? 'bg-blue-100 text-blue-700 border border-blue-300'
                  : 'bg-muted text-muted-foreground border border-border hover:bg-accent'
              )}
            >
              📚 English
            </button>
            <button
              onClick={() => setActiveTrack('cs')}
              className={cn(
                'flex-1 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                activeTrack === 'cs'
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                  : 'bg-muted text-muted-foreground border border-border hover:bg-accent'
              )}
            >
              💻 CS
            </button>
          </div>
        </div>}
      </div>

      {/* Progress Summary */}
      {!isCollapsed && (
      <div className="p-6 border-b border-sidebar-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Current Progress</p>
        <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Level</p>
              <p className="text-2xl font-bold text-foreground mt-1">2</p>
            </div>
            <div className="flex-1 text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">XP</p>
              <p className="text-xl font-bold text-foreground mt-1">850</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-orange-600">
            <span>🔥</span>
            <span className="text-sm font-semibold">5 day streak</span>
          </div>
        </div>
      </div>)}

      {/* Navigation Items */}
      <nav className={cn("flex-1 space-y-2", isCollapsed ? "p-3" : "p-6")}>
        {!isCollapsed && <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Navigation</p>}
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center rounded-lg text-sm font-medium transition-all duration-200',
              'text-muted-foreground hover:bg-muted hover:text-foreground',
              isCollapsed ? 'justify-center px-3 py-3' : 'gap-3 px-4 py-3'
            )}
            title={isCollapsed ? item.label : undefined}
          >
            <span className="text-lg">{item.icon}</span>
            {!isCollapsed && <span className="flex-1">{item.label}</span>}
            {item.badge && (
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-red-500 text-white text-xs font-bold">
                {item.badge}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* Dojo Action */}
      {!isCollapsed && <div className="p-6 border-t border-sidebar-border space-y-3">
        <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-purple-50 text-purple-700 text-sm font-semibold hover:bg-purple-100 transition-all duration-200 border border-purple-200">
          <span>🥋 Join Dojo</span>
          <span className="text-lg">+</span>
        </button>
      </div>}

      {/* Profile Section */}
      <div className={cn("border-t border-sidebar-border", isCollapsed ? "p-3" : "p-6")}>
        <div className={cn(
          "flex items-center cursor-pointer hover:opacity-80 transition-opacity duration-200",
          isCollapsed ? "justify-center" : "gap-3"
        )}>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-sm shrink-0">
            AJ
          </div>
          {!isCollapsed && <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">Alex Johnson</p>
            <p className="text-xs text-muted-foreground truncate">@learner_pro</p>
          </div>}
        </div>
      </div>
    </aside>
  );
}
