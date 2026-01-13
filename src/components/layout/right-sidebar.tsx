'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useCurrentUser, useProgress } from '@/hooks/use-current-user';
import { BookOpen } from 'lucide-react';

export function RightSidebar() {
  const { user } = useCurrentUser();
  const progress = useProgress();
  
  // Get stats from single progress
  const totalXP = progress?.totalXP || 0;
  const currentStreak = progress?.currentStreak || 0;
  const calculateLevel = (xp: number) => Math.floor(xp / 1000) + 1;
  const level = calculateLevel(totalXP);
  
  const displayName = user?.displayName || 'Student';
  const initials = displayName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <aside className="hidden xl:flex w-80 bg-sidebar border-l border-sidebar-border flex-col overflow-y-auto p-5 gap-4 shadow-sm">
      {/* Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-lg shrink-0">
              {initials}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-foreground">{displayName}</p>
              <span className="inline-flex text-xs font-medium text-purple-700 bg-purple-50 px-2 py-1 rounded-sm border border-purple-200 mt-1">
                {user?.role === 'admin' ? 'Admin' : 'Student'}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total XP</span>
              <span className="font-bold text-foreground">{totalXP.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Current Streak</span>
              <span className="font-bold text-orange-600 flex items-center gap-1">
                <span>🔥</span>
                {currentStreak} {currentStreak === 1 ? 'day' : 'days'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Level</span>
              <span className="font-bold text-foreground">{level}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Graph */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 h-32">
            {[0, 0, 0, 0, 0, 0, 0].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-gray-100 rounded-t" style={{ height: '8px' }} />
                <span className="text-xs text-muted-foreground mt-1">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center flex items-center justify-center gap-1">
            <BookOpen className="w-3 h-3" /> Start learning to track your activity!
          </p>
        </CardContent>
      </Card>

      {/* Task List */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Start</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 rounded-sm border border-border bg-blue-50 flex items-start gap-3">
              <div className="w-4 h-4 rounded-sm border-2 border-blue-500 mt-1 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">Complete your first lesson</p>
                <p className="text-xs text-muted-foreground mt-1">Start with Grammar Basics</p>
              </div>
              <span className="text-lg shrink-0 text-blue-600">●</span>
            </div>
            <div className="p-3 rounded-sm border border-border bg-green-50 flex items-start gap-3">
              <div className="w-4 h-4 rounded-sm border-2 border-green-500 mt-1 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">Join a Dojo class</p>
                <p className="text-xs text-muted-foreground mt-1">Enter your class code</p>
              </div>
              <span className="text-lg shrink-0 text-green-600">●</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
