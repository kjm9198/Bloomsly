'use client';

import { UserProfile, TaskItem } from '@/types/dashboard';
import { CheckCircle, Circle } from 'lucide-react';
import Link from 'next/link';

interface RightSidebarCardsProps {
  user: UserProfile;
  recentActivity: { day: string; value: number }[];
  tasks: TaskItem[];
}

export default function RightSidebarCards({ user, recentActivity, tasks }: RightSidebarCardsProps) {
  const xpProgress = (user.currentXP / user.nextLevelXP) * 100;
  const maxActivityValue = Math.max(...recentActivity.map(a => a.value));

  return (
    <div className="space-y-4">
      {/* Profile Card */}
      <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {user.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-foreground">{user.name}</h3>
            <p className="text-sm text-muted-foreground">Level {user.level}</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">XP Progress</span>
            <span className="font-semibold text-foreground">
              {user.currentXP} / {user.nextLevelXP}
            </span>
          </div>
          <div className="bg-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full rounded-full transition-all"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        </div>
        
        <Link
          href="/profile"
          className="mt-4 block w-full text-center py-2 bg-muted hover:bg-accent text-card-foreground rounded-lg font-medium transition-colors text-sm"
        >
          View Profile
        </Link>
      </div>

      {/* Activity Chart */}
      <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
        <h3 className="font-semibold text-foreground mb-4">Weekly Activity</h3>
        
        <div className="flex items-end justify-between gap-2 h-32">
          {recentActivity.map((activity, index) => {
            const barHeight = (activity.value / maxActivityValue) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-muted rounded-t flex items-end" style={{ height: '100%' }}>
                  <div
                    className="w-full bg-gradient-to-t from-indigo-500 to-violet-500 rounded-t transition-all"
                    style={{ height: `${barHeight}%` }}
                    title={`${activity.value} minutes`}
                  />
                </div>
                <span className="text-xs text-muted-foreground font-medium">{activity.day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tasks List */}
      <div className="bg-card rounded-xl p-5 shadow-sm border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Tasks</h3>
          <Link href="/tasks" className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
            View All
          </Link>
        </div>
        
        <div className="space-y-3">
          {tasks.slice(0, 4).map((task) => (
            <div key={task.id} className="flex items-start gap-3">
              {task.completed ? (
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
              )}
              <span
                className={`text-sm ${
                  task.completed ? 'text-muted-foreground line-through' : 'text-card-foreground'
                }`}
              >
                {task.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
