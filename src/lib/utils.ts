/**
 * General utility functions for the platform
 */

import { LessonStatus, DifficultyLevel } from "@/types";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with clsx
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Calculate XP based on score and difficulty
 */
export function calculateXP(
  score: number,
  difficulty: DifficultyLevel
): number {
  const difficultyMultiplier = {
    [DifficultyLevel.BEGINNER]: 1,
    [DifficultyLevel.INTERMEDIATE]: 1.5,
    [DifficultyLevel.ADVANCED]: 2,
    [DifficultyLevel.EXPERT]: 3,
  };

  const baseXP = Math.round(score * 10);
  return Math.round(baseXP * difficultyMultiplier[difficulty]);
}

/**
 * Determine lesson status based on completion
 */
export function getLessonStatus(
  isCompleted: boolean,
  isUnlocked: boolean
): LessonStatus {
  if (isCompleted) return LessonStatus.COMPLETED;
  if (isUnlocked) return LessonStatus.AVAILABLE;
  return LessonStatus.LOCKED;
}

/**
 * Format time in seconds to human-readable string
 */
export function formatTime(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m`;
}

/**
 * Format total time spent in a human-readable way
 */
export function formatTotalTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours === 0) {
    return `${minutes} minute${minutes !== 1 ? "s" : ""}`;
  }

  return `${hours} hour${hours !== 1 ? "s" : ""} ${minutes} minute${minutes !== 1 ? "s" : ""}`;
}

/**
 * Check if a lesson should be locked based on prerequisites
 */
export function isLessonLocked(
  lessonIndex: number,
  previousLessonCompleted: boolean,
  allPreviousCompleted: boolean
): boolean {
  if (lessonIndex === 0) {
    return false; // First lesson is always available
  }
  return !previousLessonCompleted;
}

/**
 * Calculate overall progress percentage
 */
export function calculateProgressPercentage(
  completedLessons: number,
  totalLessons: number
): number {
  if (totalLessons === 0) return 0;
  return Math.round((completedLessons / totalLessons) * 100);
}

/**
 * Get color class for difficulty level
 */
export function getDifficultyColor(difficulty: DifficultyLevel): string {
  switch (difficulty) {
    case DifficultyLevel.BEGINNER:
      return "text-emerald-600";
    case DifficultyLevel.INTERMEDIATE:
      return "text-blue-600";
    case DifficultyLevel.ADVANCED:
      return "text-orange-600";
    case DifficultyLevel.EXPERT:
      return "text-red-600";
    default:
      return "text-muted-foreground";
  }
}

/**
 * Get background color for difficulty level
 */
export function getDifficultyBgColor(difficulty: DifficultyLevel): string {
  switch (difficulty) {
    case DifficultyLevel.BEGINNER:
      return "bg-emerald-50";
    case DifficultyLevel.INTERMEDIATE:
      return "bg-blue-50";
    case DifficultyLevel.ADVANCED:
      return "bg-orange-50";
    case DifficultyLevel.EXPERT:
      return "bg-red-50";
    default:
      return "bg-muted";
  }
}

/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Debounce a function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function (...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Calculate streak (days of consecutive activity)
 */
export function calculateStreak(lastActiveDates: Date[]): number {
  if (lastActiveDates.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < lastActiveDates.length; i++) {
    const date = new Date(lastActiveDates[i]);
    date.setHours(0, 0, 0, 0);

    const expectedDate = new Date(today);
    expectedDate.setDate(expectedDate.getDate() - i);

    if (date.getTime() === expectedDate.getTime()) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

/**
 * Get level color value (for Tailwind CSS)
 */
export function getLevelColor(colorName: string): string {
  const colors: Record<string, string> = {
    emerald: "from-emerald-400 to-emerald-600",
    blue: "from-blue-400 to-blue-600",
    orange: "from-orange-400 to-orange-600",
    red: "from-red-400 to-red-600",
    purple: "from-purple-400 to-purple-600",
    pink: "from-pink-400 to-pink-600",
    cyan: "from-cyan-400 to-cyan-600",
  };

  return colors[colorName] || "from-gray-400 to-gray-600";
}

/**
 * Check if date is today
 */
export function isToday(date: Date): boolean {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

/**
 * Format date for display
 */
export function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}
