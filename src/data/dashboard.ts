import { TrackConfig, DashboardData } from '@/types/dashboard';

// Track configurations with theme colors
export const trackConfigs: TrackConfig[] = [
  {
    id: 'english',
    name: 'English',
    gradientFrom: '#4f46e5', // indigo-600
    gradientTo: '#8b5cf6',   // violet-500
  },
  {
    id: 'cs',
    name: 'Computer Science',
    gradientFrom: '#059669', // emerald-600
    gradientTo: '#10b981',   // teal-500
  },
];

// Mock dashboard data
export const dashboardData: DashboardData = {
  user: {
    name: 'Alex Chen',
    level: 12,
    avatarUrl: '/avatars/default.png',
    currentXP: 2840,
    nextLevelXP: 3000,
  },
  stats: {
    totalXP: 15420,
    currentStreak: 7,
    lessonsCompleted: 34,
  },
  levels: [
    {
      id: 'level-1',
      number: 1,
      title: 'Foundations',
      completedLessons: 5,
      totalLessons: 5,
      lessons: [
        { id: 'l1-1', title: 'Introduction', isCompleted: true, isLocked: false },
        { id: 'l1-2', title: 'Basics Part 1', isCompleted: true, isLocked: false },
        { id: 'l1-3', title: 'Basics Part 2', isCompleted: true, isLocked: false },
        { id: 'l1-4', title: 'Practice Session', isCompleted: true, isLocked: false },
        { id: 'l1-5', title: 'Level 1 Quiz', isCompleted: true, isLocked: false },
      ],
    },
    {
      id: 'level-2',
      number: 2,
      title: 'Building Blocks',
      completedLessons: 3,
      totalLessons: 6,
      lessons: [
        { id: 'l2-1', title: 'Core Concepts', isCompleted: true, isLocked: false },
        { id: 'l2-2', title: 'Application', isCompleted: true, isLocked: false },
        { id: 'l2-3', title: 'Deep Dive', isCompleted: true, isLocked: false },
        { id: 'l2-4', title: 'Advanced Topics', isCompleted: false, isLocked: false },
        { id: 'l2-5', title: 'Challenge', isCompleted: false, isLocked: true },
        { id: 'l2-6', title: 'Level 2 Quiz', isCompleted: false, isLocked: true },
      ],
    },
    {
      id: 'level-3',
      number: 3,
      title: 'Mastery Path',
      completedLessons: 0,
      totalLessons: 6,
      lessons: [
        { id: 'l3-1', title: 'Expert Introduction', isCompleted: false, isLocked: true },
        { id: 'l3-2', title: 'Advanced Patterns', isCompleted: false, isLocked: true },
        { id: 'l3-3', title: 'Real-world Applications', isCompleted: false, isLocked: true },
        { id: 'l3-4', title: 'Project Work', isCompleted: false, isLocked: true },
        { id: 'l3-5', title: 'Capstone', isCompleted: false, isLocked: true },
        { id: 'l3-6', title: 'Final Assessment', isCompleted: false, isLocked: true },
      ],
    },
  ],
  giantClasses: [
    {
      id: 'class-1',
      name: 'English Fundamentals',
      teacher: 'Ms. Johnson',
      progress: 68,
      studentsCount: 24,
    },
    {
      id: 'class-2',
      name: 'Advanced Writing',
      teacher: 'Mr. Smith',
      progress: 45,
      studentsCount: 18,
    },
    {
      id: 'class-3',
      name: 'Literature Analysis',
      teacher: 'Dr. Williams',
      progress: 82,
      studentsCount: 20,
    },
  ],
  tasks: [
    { id: 'task-1', title: 'Complete Level 2 Lesson 4', completed: false },
    { id: 'task-2', title: 'Review vocabulary flashcards', completed: false },
    { id: 'task-3', title: 'Submit essay draft', completed: true },
    { id: 'task-4', title: 'Practice pronunciation', completed: false },
  ],
  recentActivity: [
    { day: 'Mon', value: 45 },
    { day: 'Tue', value: 60 },
    { day: 'Wed', value: 30 },
    { day: 'Thu', value: 75 },
    { day: 'Fri', value: 50 },
    { day: 'Sat', value: 20 },
    { day: 'Sun', value: 40 },
  ],
};
