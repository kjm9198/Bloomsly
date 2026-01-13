"use client";

import React from "react";
import { Lesson, LessonStatus } from "@/types";
import { formatTime, getDifficultyColor, getDifficultyBgColor } from "@/lib/utils";
import { Lock, BookOpen, Play, CheckCircle } from "lucide-react";

interface LessonCardProps {
  lesson: Lesson;
  status: LessonStatus;
  onClick?: () => void;
  compact?: boolean;
}

// Icon components for status
const StatusIcon = ({ status, className }: { status: LessonStatus; className?: string }) => {
  switch (status) {
    case LessonStatus.LOCKED:
      return <Lock className={className} />;
    case LessonStatus.AVAILABLE:
      return <BookOpen className={className} />;
    case LessonStatus.IN_PROGRESS:
      return <Play className={className} />;
    case LessonStatus.COMPLETED:
      return <CheckCircle className={className} />;
    default:
      return <BookOpen className={className} />;
  }
};

export function LessonCard({
  lesson,
  status,
  onClick,
  compact = false,
}: LessonCardProps) {
  const isLocked = status === LessonStatus.LOCKED;
  const isCompleted = status === LessonStatus.COMPLETED;
  const isInProgress = status === LessonStatus.IN_PROGRESS;

  const statusColor = {
    [LessonStatus.LOCKED]: "text-muted-foreground",
    [LessonStatus.AVAILABLE]: "text-blue-500",
    [LessonStatus.IN_PROGRESS]: "text-orange-500",
    [LessonStatus.COMPLETED]: "text-emerald-500",
  };

  if (compact) {
    return (
      <button
        onClick={onClick}
        disabled={isLocked}
        className={`flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm transition-colors ${
          isLocked
            ? "cursor-not-allowed text-muted-foreground"
            : "cursor-pointer hover:bg-card"
        }`}
      >
        <StatusIcon status={status} className={`w-4 h-4 ${statusColor[status]}`} />
        <span className={isLocked ? "line-through" : ""}>{lesson.title}</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={isLocked}
      className={`group relative w-full text-left transition-all ${
        isLocked ? "cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      <div
        className={`rounded-sm border-2 p-4 transition-all ${
          isLocked
            ? "border-border bg-muted opacity-50"
            : isCompleted
              ? "border-emerald-200 bg-emerald-50"
              : isInProgress
                ? "border-orange-200 bg-orange-50"
                : "border-blue-200 bg-blue-50 group-hover:shadow-md"
        }`}
      >
        {/* Header */}
        <div className="mb-2 flex items-start justify-between">
          <div className="flex-1">
            <h4 className="font-semibold text-foreground">{lesson.title}</h4>
            <p className="text-xs text-muted-foreground">{lesson.topic}</p>
          </div>
          <span className={`${statusColor[status]}`}>
            <StatusIcon status={status} className="w-6 h-6" />
          </span>
        </div>

        {/* Description */}
        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
          {lesson.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span
            className={`inline-block rounded-sm px-2 py-1 text-xs font-medium ${getDifficultyBgColor(
              lesson.difficulty
            )} ${getDifficultyColor(lesson.difficulty)}`}
          >
            {lesson.difficulty.charAt(0).toUpperCase() +
              lesson.difficulty.slice(1)}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatTime(lesson.estimatedDuration)}
          </span>
        </div>

        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center rounded-sm bg-card/50 backdrop-blur-xs">
            <span className="text-sm font-semibold text-muted-foreground">
              Complete previous lesson to unlock
            </span>
          </div>
        )}
      </div>
    </button>
  );
}
