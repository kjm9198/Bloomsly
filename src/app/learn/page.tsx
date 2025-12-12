'use client';

import { useState } from 'react';
import { trackConfigs, dashboardData } from '@/data/dashboard';
import { Flame, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function LearnPage() {
  const [selectedTrack, setSelectedTrack] = useState<'english' | 'cs'>('english');
  
  const activeTrackConfig = trackConfigs.find(t => t.id === selectedTrack) || trackConfigs[0];
  const currentLevel = dashboardData.levels[1];

  return (
    <div className="h-screen overflow-hidden bg-background">
      <div className="flex h-full">
        {/* Main Content */}
        <div className="flex-1 p-3 overflow-y-auto">
          <div className="max-w-6xl">
            {/* Hero + Stats */}
            <div className="grid grid-cols-[1.5fr_1fr] gap-3 mb-3">
              <div
                className="rounded-xl p-4 text-white relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${activeTrackConfig.gradientFrom}, ${activeTrackConfig.gradientTo})`,
                  minHeight: '140px',
                }}
              >
                <div className="relative z-10">
                  <h2 className="text-xl font-bold mb-0.5">Level {currentLevel.number}</h2>
                  <p className="text-white/80 text-xs mb-3">Keep going! You&apos;re making progress.</p>
                  <div className="bg-white/20 rounded-full h-1.5 mb-1.5">
                    <div
                      className="bg-white h-full rounded-full"
                      style={{ width: `${Math.round((dashboardData.user.currentXP / dashboardData.user.nextLevelXP) * 100)}%` }}
                    />
                  </div>
                  <p className="text-xs text-white/70">{Math.round((dashboardData.user.currentXP / dashboardData.user.nextLevelXP) * 100)}% to next level</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-yellow-50/80 border border-yellow-200/50 rounded-lg p-2.5 text-center">
                  <Flame className="w-4 h-4 text-orange-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-foreground">{dashboardData.stats.currentStreak}</p>
                  <p className="text-xs text-muted-foreground">Streak</p>
                </div>
                <div className="bg-blue-50/80 border border-blue-200/50 rounded-lg p-2.5 text-center">
                  <BookOpen className="w-4 h-4 text-blue-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-foreground">{dashboardData.stats.lessonsCompleted}</p>
                  <p className="text-xs text-muted-foreground">Lessons</p>
                </div>
                <div className="bg-purple-50/80 border border-purple-200/50 rounded-lg p-2.5 text-center col-span-2">
                  <div className="text-purple-500 text-sm mb-0.5">⭐</div>
                  <p className="text-lg font-bold text-foreground">{dashboardData.stats.totalXP}</p>
                  <p className="text-xs text-muted-foreground">Total XP</p>
                </div>
              </div>
            </div>

            {/* Learning Path */}
            <div className="mb-3">
              <h3 className="text-xs font-bold text-foreground mb-2 uppercase tracking-wide">Learning Path</h3>
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {dashboardData.levels.map((level) => (
                  <div key={level.id} className="bg-card rounded-lg p-2.5 border border-border min-w-40 shrink-0 shadow-sm">
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="text-xs font-bold text-foreground">Level {level.number}</h4>
                      <span className="text-xs text-muted-foreground">{level.completedLessons}/{level.totalLessons}</span>
                    </div>
                    <div className="bg-muted rounded-full h-1 mb-1.5">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(level.completedLessons / level.totalLessons) * 100}%`,
                          background: `linear-gradient(90deg, ${activeTrackConfig.gradientFrom}, ${activeTrackConfig.gradientTo})`,
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{level.title}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Giant Classes */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wide">Giant Classes</h3>
                <Link href="/dojo" className="text-xs text-blue-600 hover:text-blue-700">View All</Link>
              </div>
              <div className="bg-card rounded-lg border border-border overflow-hidden shadow-sm">
                <table className="w-full text-xs">
                  <thead className="bg-muted border-b border-border">
                    <tr>
                      <th className="px-2.5 py-1.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Class</th>
                      <th className="px-2.5 py-1.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Teacher</th>
                      <th className="px-2.5 py-1.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Progress</th>
                      <th className="px-2.5 py-1.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Students</th>
                      <th className="px-2.5 py-1.5 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wide">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {dashboardData.giantClasses.slice(0, 3).map((giantClass) => (
                      <tr key={giantClass.id} className="hover:bg-muted/30">
                        <td className="px-2.5 py-2 font-semibold text-foreground">{giantClass.name}</td>
                        <td className="px-2.5 py-2 text-card-foreground">{giantClass.teacher}</td>
                        <td className="px-2.5 py-2">
                          <div className="flex items-center gap-1.5">
                            <div className="flex-1 bg-muted rounded-full h-1 max-w-16">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${giantClass.progress}%`,
                                  background: `linear-gradient(90deg, ${activeTrackConfig.gradientFrom}, ${activeTrackConfig.gradientTo})`,
                                }}
                              />
                            </div>
                            <span className="text-xs font-medium text-card-foreground min-w-8">{giantClass.progress}%</span>
                          </div>
                        </td>
                        <td className="px-2.5 py-2 text-muted-foreground">{giantClass.studentsCount}</td>
                        <td className="px-2.5 py-2 text-right">
                          <Link href={`/dojo/${giantClass.id}`} className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-64 bg-sidebar border-l border-sidebar-border p-3 h-full overflow-hidden flex flex-col">
          {/* Profile */}
          <div className="mb-3 pb-3 border-b border-sidebar-border">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ background: `linear-gradient(135deg, ${activeTrackConfig.gradientFrom}, ${activeTrackConfig.gradientTo})` }}
              >
                {dashboardData.user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-foreground truncate">{dashboardData.user.name}</h4>
                <p className="text-xs text-muted-foreground">Level {dashboardData.user.level}</p>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">XP</span>
                <span className="font-semibold text-foreground">{dashboardData.user.currentXP}/{dashboardData.user.nextLevelXP}</span>
              </div>
              <div className="bg-muted rounded-full h-1">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(dashboardData.user.currentXP / dashboardData.user.nextLevelXP) * 100}%`,
                    background: `linear-gradient(90deg, ${activeTrackConfig.gradientFrom}, ${activeTrackConfig.gradientTo})`,
                  }}
                />
              </div>
            </div>
            <Link href="/profile" className="block text-center mt-2 text-xs text-blue-600 hover:text-blue-700">View Profile</Link>
          </div>

          {/* Weekly Activity */}
          <div className="mb-3 pb-3 border-b border-sidebar-border">
            <h3 className="text-xs font-bold text-foreground mb-2 uppercase tracking-wide">Weekly Activity</h3>
            <div className="flex items-end justify-between gap-0.5 h-16">
              {dashboardData.recentActivity.map((activity, index) => {
                const maxValue = Math.max(...dashboardData.recentActivity.map(a => a.value));
                const barHeight = (activity.value / maxValue) * 100;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-0.5">
                    <div className="w-full bg-muted rounded-t flex items-end" style={{ height: '100%' }}>
                      <div
                        className="w-full rounded-t"
                        style={{
                          height: `${barHeight}%`,
                          background: `linear-gradient(to top, ${activeTrackConfig.gradientFrom}, ${activeTrackConfig.gradientTo})`,
                        }}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{activity.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tasks */}
          <div className="flex-1 overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wide">Tasks</h3>
              <Link href="/tasks" className="text-xs text-blue-600 hover:text-blue-700">View All</Link>
            </div>
            <div className="space-y-1.5">
              {dashboardData.tasks.slice(0, 3).map((task) => (
                <div key={task.id} className="flex items-start gap-1.5">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    readOnly
                    className="w-3 h-3 rounded border-gray-300 mt-0.5 shrink-0"
                  />
                  <span className={`text-xs leading-tight ${task.completed ? 'text-muted-foreground line-through' : 'text-card-foreground'}`}>
                    {task.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
