'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useClerk } from '@clerk/nextjs';
import { useCurrentUser } from '@/hooks/use-current-user';
import { 
  LayoutDashboard, 
  Trophy, 
  Users, 
  GraduationCap, 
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

export function UnifiedSidebar({ selectedTrack = 'english', onTrackChange }: UnifiedSidebarProps) {
  const { signOut } = useClerk();
  const { user } = useCurrentUser();
  const pathname = usePathname();

  const isTeacher = user?.role === 'teacher';

  const navItems = [
    { href: '/learn', icon: LayoutDashboard, label: 'Dashboard', show: true },
    { href: '/profile', icon: Trophy, label: 'Achievements', show: true },
    { href: '/dojo/join', icon: Users, label: 'Dojo Classes', show: true },
    { href: '/teacher', icon: GraduationCap, label: 'Teacher', show: isTeacher },
  ].filter(item => item.show);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <aside className="w-56 bg-[#0A1628] flex flex-col h-screen">
      {/* Logo/Brand */}
      <div className="px-6 py-8">
        <h1 className="text-xl font-bold text-white tracking-tight">
          LearnPath
        </h1>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 mt-8">
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'text-white bg-white/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Learning Track Selector */}
      <div className="px-4 py-4 border-t border-slate-800/50">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3 px-4">
          Learning Track
        </p>
        <div className="flex gap-1.5">
          <button
            onClick={() => onTrackChange?.('english')}
            className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 rounded-md text-xs font-medium transition-all duration-200 ${
              selectedTrack === 'english'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span>🇬🇧</span>
            <span>English</span>
          </button>
          <button
            onClick={() => onTrackChange?.('cs')}
            className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 rounded-md text-xs font-medium transition-all duration-200 ${
              selectedTrack === 'cs'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span>💻</span>
            <span>CS</span>
          </button>
        </div>
      </div>

      {/* Log out */}
      <div className="px-4 pb-6">
        <button
          onClick={() => signOut({ redirectUrl: '/auth/sign-in' })}
          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200 w-full"
        >
          <LogOut className="w-5 h-5" strokeWidth={1.5} />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
