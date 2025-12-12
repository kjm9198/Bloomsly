// Dashboard-related TypeScript types

export interface TrackConfig {
  id: 'english' | 'cs';
  name: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface UserProfile {
  name: string;
  level: number;
  avatarUrl: string;
  currentXP: number;
  nextLevelXP: number;
}

export interface Lesson {
  id: string;
  title: string;
  isCompleted: boolean;
  isLocked: boolean;
}

export interface Level {
  id: string;
  number: number;
  title: string;
  lessons: Lesson[];
  completedLessons: number;
  totalLessons: number;
}

export interface GiantClass {
  id: string;
  name: string;
  teacher: string;
  progress: number;
  studentsCount: number;
}

export interface StatSummary {
  totalXP: number;
  currentStreak: number;
  lessonsCompleted: number;
}

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface DashboardData {
  user: UserProfile;
  stats: StatSummary;
  levels: Level[];
  giantClasses: GiantClass[];
  tasks: TaskItem[];
  recentActivity: { day: string; value: number }[];
}
