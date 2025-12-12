/**
 * Core TypeScript types for the Learning Platform
 */

/**
 * Learning tracks available on the platform
 */
export enum Track {
  ENGLISH = "english",
  COMPUTER_SCIENCE = "cs",
}

/**
 * Exercise types supported by the platform
 */
export enum ExerciseType {
  MULTIPLE_CHOICE = "multiple-choice",
  FILL_BLANK = "fill-blank",
  MATCHING = "matching",
  ESSAY = "essay",
  CODE_CHALLENGE = "code-challenge",
  DIALOGUE = "dialogue",
}

/**
 * Difficulty levels for lessons
 */
export enum DifficultyLevel {
  BEGINNER = "beginner",
  INTERMEDIATE = "intermediate",
  ADVANCED = "advanced",
  EXPERT = "expert",
}

/**
 * User progress status for a lesson
 */
export enum LessonStatus {
  LOCKED = "locked",
  AVAILABLE = "available",
  IN_PROGRESS = "in-progress",
  COMPLETED = "completed",
}

/**
 * Exercise result tracking
 */
export interface ExerciseResult {
  id: string;
  exerciseId: string;
  userId: string;
  userAnswer: string;
  isCorrect: boolean;
  score: number; // 0-100
  completedAt: Date;
  timeSpent: number; // seconds
}

/**
 * Individual exercise within a lesson
 */
export interface Exercise {
  id: string;
  lessonId: string;
  type: ExerciseType;
  title: string;
  description: string;
  prompt: string; // AI-generated or template
  content: {
    question: string;
    context?: string;
    options?: string[]; // for multiple choice
    correctAnswer?: string | string[];
    codeSnippet?: string; // for code challenges
  };
  aiGenerated: boolean;
  difficulty: DifficultyLevel;
  estimatedDuration: number; // seconds
  hints?: string[];
  order: number;
}

/**
 * A lesson contains multiple exercises
 */
export interface Lesson {
  id: string;
  levelId: string;
  title: string;
  description: string;
  topic: string; // e.g., "Variables", "Conditional Statements"
  difficulty: DifficultyLevel;
  exercises: Exercise[];
  estimatedDuration: number; // seconds
  imageUrl?: string;
  prerequisites?: string[]; // lesson IDs
  order: number;
}

/**
 * A level groups multiple lessons
 */
export interface Level {
  id: string;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  lessons: Lesson[];
  position: number; // horizontal position in level map
  color: string; // tailwind color for visualization
  unlockCriteria?: {
    previousLevelId?: string;
    minScore?: number; // percentage
  };
  rewards?: {
    xp: number;
    badge?: string;
  };
}

/**
 * User's progress tracking
 */
export interface UserProgress {
  id: string;
  userId: string;
  levelId: string;
  lessonId: string;
  status: LessonStatus;
  currentExerciseIndex: number;
  score: number; // percentage 0-100
  completedAt?: Date;
  startedAt: Date;
  totalTimeSpent: number; // seconds
  exerciseResults: ExerciseResult[];
}

/**
 * User profile and stats
 */
export interface UserStats {
  id: string;
  userId: string;
  totalXP: number;
  currentLevel: number;
  completedLessons: number;
  completedExercises: number;
  totalTimeSpent: number; // seconds
  streakDays: number;
  badges: string[];
  averageScore: number; // percentage
  lastActiveAt: Date;
}

/**
 * User account
 */
export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatar?: string;
  createdAt: Date;
  stats: UserStats;
}

/**
 * Response from AI generation
 */
export interface AIExerciseResponse {
  type: ExerciseType;
  title: string;
  description: string;
  content: {
    question: string;
    context?: string;
    options?: string[];
    correctAnswer?: string | string[];
  };
  hints: string[];
  difficulty: DifficultyLevel;
}

/**
 * Lesson completion data for progress tracking
 */
export interface LessonCompletionData {
  lessonId: string;
  score: number;
  timeSpent: number;
  exercisesCompleted: number;
  totalExercises: number;
}

/**
 * Database schema for lessons (future database migration)
 */
export interface LessonDatabase {
  id: string;
  levelId: string;
  title: string;
  description: string;
  topic: string;
  difficulty: DifficultyLevel;
  estimatedDuration: number;
  imageUrl?: string | null;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Database schema for levels
 */
export interface LevelDatabase {
  id: string;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  position: number;
  color: string;
  rewardXP: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Database schema for user progress
 */
export interface UserProgressDatabase {
  id: string;
  userId: string;
  levelId: string;
  lessonId: string;
  status: LessonStatus;
  currentExerciseIndex: number;
  score: number;
  completedAt?: Date | null;
  startedAt: Date;
  totalTimeSpent: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Database schema for exercises
 */
export interface ExerciseDatabase {
  id: string;
  lessonId: string;
  type: ExerciseType;
  title: string;
  description: string;
  prompt: string;
  content: Record<string, unknown>; // JSON
  aiGenerated: boolean;
  difficulty: DifficultyLevel;
  estimatedDuration: number;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
