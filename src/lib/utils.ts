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
