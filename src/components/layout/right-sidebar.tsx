'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface TaskItem {
  id: string;
  title: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
}

const tasks: TaskItem[] = [
  {
    id: '1',
    title: 'Complete English Level 2',
    dueDate: 'Today',
    priority: 'high',
  },
  {
    id: '2',
    title: 'Practice CS algorithms',
    dueDate: 'Tomorrow',
    priority: 'medium',
  },
  {
    id: '3',
    title: 'Review vocabulary',
    dueDate: 'Dec 15',
    priority: 'low',
  },
];

const priorityColors = {
  high: 'text-red-600',
  medium: 'text-amber-600',
  low: 'text-green-600',
};

const priorityBgs = {
  high: 'bg-red-50',
  medium: 'bg-amber-50',
  low: 'bg-green-50',
};

export function RightSidebar() {
  return (
    <aside className="hidden xl:flex w-80 bg-sidebar border-l border-sidebar-border flex-col overflow-y-auto p-6 gap-6">
      {/* Profile Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-lg flex-shrink-0">
              AJ
            </div>
            <div className="flex-1">
              <p className="font-semibold text-foreground">Alex Johnson</p>
              <span className="inline-flex text-xs font-medium text-purple-700 bg-purple-50 px-2 py-1 rounded-full border border-purple-200 mt-1">
                Premium Member
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total XP</span>
              <span className="font-bold text-foreground">2,450</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Current Streak</span>
              <span className="font-bold text-orange-600 flex items-center gap-1">
                <span>🔥</span>
                5 days
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Level</span>
              <span className="font-bold text-foreground">2</span>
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
            {[65, 78, 45, 92, 88, 75, 100].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full bg-blue-200 rounded-t" style={{ height: `${(height / 100) * 120}px` }} />
                <span className="text-xs text-muted-foreground mt-1">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            Great streak! Keep it up! 🎉
          </p>
        </CardContent>
      </Card>

      {/* Task List */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`p-3 rounded-lg border ${priorityBgs[task.priority]} flex items-start gap-3 hover:shadow-sm transition-all duration-200`}
              >
                <input
                  type="checkbox"
                  className="mt-1 w-4 h-4 rounded border-gray-300 cursor-pointer"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{task.dueDate}</p>
                </div>
                <span className={`text-lg flex-shrink-0 ${priorityColors[task.priority]}`}>
                  {task.priority === 'high' && '●'}
                  {task.priority === 'medium' && '●'}
                  {task.priority === 'low' && '●'}
                </span>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200">
            View all tasks →
          </button>
        </CardContent>
      </Card>
    </aside>
  );
}
