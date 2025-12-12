"use client";

import React, { useState } from "react";
import { Level, LessonStatus } from "@/types";
import { LessonCard } from "./lesson-card";
import { getLevelColor } from "@/lib/utils";
import { ProgressRing } from "../ui/progress-ring";

interface LevelNodeProps {
  level: Level;
  progress: number;
  completedLessons: number;
  isUnlocked: boolean;
  onLevelClick?: () => void;
  onLessonClick?: (lessonId: string) => void;
  userProgress: Record<string, LessonStatus>;
}

export function LevelNode({
  level,
  progress,
  completedLessons,
  isUnlocked,
  onLevelClick,
  onLessonClick,
  userProgress,
}: LevelNodeProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    if (isUnlocked) {
      setIsExpanded(!isExpanded);
      onLevelClick?.();
    }
  };

  const lockIcon = !isUnlocked && (
    <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/20 backdrop-blur-xs">
      <span className="text-2xl">🔒</span>
    </div>
  );

  return (
    <div className="group w-full max-w-xs">
      {/* Level Card */}
      <button
        onClick={handleClick}
        disabled={!isUnlocked}
        className={`relative w-full transition-all ${
          isUnlocked
            ? "cursor-pointer hover:shadow-lg"
            : "cursor-not-allowed opacity-50"
        }`}
      >
        <div
          className={`rounded-lg border-2 border-border bg-card p-4 text-left transition-all ${
            isExpanded ? "border-blue-500 shadow-lg" : ""
          }`}
        >
          {/* Progress Ring and Title */}
          <div className="flex items-center gap-4">
            <ProgressRing
              progress={progress}
              size={60}
              strokeWidth={4}
              color={getLevelColor(level.color)}
            />

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">
                {level.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {completedLessons} / {level.lessons.length} lessons
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full transition-all bg-linear-to-r ${getLevelColor(
                    level.color
                  )}`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {lockIcon}
        </div>
      </button>

      {/* Expanded Lessons List */}
      {isExpanded && isUnlocked && (
        <div className="mt-3 space-y-2 rounded-lg bg-muted p-3 border border-border">
          <p className="text-xs font-semibold text-card-foreground uppercase">
            Lessons in this level
          </p>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {level.lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                status={
                  userProgress[lesson.id] || LessonStatus.LOCKED
                }
                onClick={() => onLessonClick?.(lesson.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
