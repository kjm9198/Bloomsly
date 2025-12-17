import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { DifficultyLevel } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTotalTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m`;
}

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
      return "text-gray-600";
  }
}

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
      return "bg-gray-50";
  }
}

export function getLevelColor(color: string): string {
  switch (color.toLowerCase()) {
    case "emerald":
      return "from-emerald-400 to-emerald-600";
    case "blue":
      return "from-blue-400 to-blue-600";
    case "purple":
      return "from-purple-400 to-purple-600";
    case "orange":
      return "from-orange-400 to-orange-600";
    case "red":
      return "from-red-400 to-red-600";
    case "pink":
      return "from-pink-400 to-pink-600";
    case "yellow":
      return "from-yellow-400 to-yellow-600";
    case "cyan":
      return "from-cyan-400 to-cyan-600";
    default:
      return "from-gray-400 to-gray-600";
  }
}

export function calculateProgressPercentage(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}
