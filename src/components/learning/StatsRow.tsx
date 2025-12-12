'use client';

import { StatSummary } from '@/types/dashboard';
import { Flame, Zap, BookOpen } from 'lucide-react';

interface StatsRowProps {
  stats: StatSummary;
}

export default function StatsRow({ stats }: StatsRowProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {/* Total XP */}
      <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total XP</p>
            <p className="text-2xl font-bold text-foreground">{stats.totalXP.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Streak */}
      <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <Flame className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Day Streak</p>
            <p className="text-2xl font-bold text-foreground">{stats.currentStreak}</p>
          </div>
        </div>
      </div>

      {/* Lessons Completed */}
      <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Lessons Done</p>
            <p className="text-2xl font-bold text-foreground">{stats.lessonsCompleted}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
