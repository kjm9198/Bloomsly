"use client";

import React, { useRef, useEffect, useState } from "react";
import { Level, Lesson, LessonStatus } from "@/types";
import { calculateProgressPercentage, getLevelColor } from "@/lib/utils";
import { LevelNode } from "./level-node";

interface LevelMapProps {
  levels: Level[];
  userProgress?: Record<string, LessonStatus>;
  onLevelClick?: (levelId: string) => void;
  onLessonClick?: (lessonId: string) => void;
}

export function LevelMap({
  levels,
  userProgress = {},
  onLevelClick,
  onLessonClick,
}: LevelMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasDimensions, setCanvasDimensions] = useState({
    width: 0,
    height: 0,
  });

  // Draw connecting lines between levels
  useEffect(() => {
    if (!canvasRef.current || levels.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const containerWidth = levels.length * 200;
    canvas.width = containerWidth;
    canvas.height = 150;

    setCanvasDimensions({ width: containerWidth, height: 150 });

    // Clear canvas
    ctx.fillStyle = "#f9fafb";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw connecting lines
    ctx.strokeStyle = "#d1d5db";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);

    for (let i = 0; i < levels.length - 1; i++) {
      const x1 = i * 200 + 100;
      const x2 = (i + 1) * 200 + 100;
      const y = 75;

      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.stroke();
    }

    // Draw nodes (optional, can be drawn with div instead)
    ctx.setLineDash([]);
    for (let i = 0; i < levels.length; i++) {
      const x = i * 200 + 100;
      const y = 75;

      // Check if level is completed
      const levelCompleted = levels[i].lessons.every(
        (lesson) => userProgress[lesson.id] === LessonStatus.COMPLETED
      );

      ctx.fillStyle = levelCompleted ? "#3b82f6" : "#e5e7eb";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [levels, userProgress]);

  const calculateLevelProgress = (level: Level) => {
    const completedLessons = level.lessons.filter(
      (lesson) => userProgress[lesson.id] === LessonStatus.COMPLETED
    ).length;
    return calculateProgressPercentage(completedLessons, level.lessons.length);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Canvas for connection lines */}
      <div className="relative w-full overflow-x-auto rounded-lg bg-muted py-4">
        <canvas
          ref={canvasRef}
          className="mx-auto min-w-max opacity-50"
        />
      </div>

      {/* Level nodes in horizontal scroll */}
      <div
        ref={containerRef}
        className="overflow-x-auto rounded-lg bg-card pb-4">
      >
        <div
          className="inline-flex min-w-full gap-6 px-6"
          style={{ width: "auto", minWidth: "100%" }}
        >
          {levels.map((level, index) => {
            const progress = calculateLevelProgress(level);
            const isUnlocked =
              index === 0 ||
              (index > 0 &&
                calculateLevelProgress(levels[index - 1]) === 100);
            const completedLessons = level.lessons.filter(
              (lesson) => userProgress[lesson.id] === LessonStatus.COMPLETED
            ).length;

            return (
              <div
                key={level.id}
                className="flex-shrink-0 snap-center"
              >
                <LevelNode
                  level={level}
                  progress={progress}
                  completedLessons={completedLessons}
                  isUnlocked={isUnlocked}
                  onLevelClick={() => onLevelClick?.(level.id)}
                  onLessonClick={onLessonClick}
                  userProgress={userProgress}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Summary */}
      <div className="grid grid-cols-2 gap-4 rounded-lg bg-blue-50 p-4 sm:grid-cols-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">
            {levels.filter((l) =>
              l.lessons.every(
                (lesson) => userProgress[lesson.id] === LessonStatus.COMPLETED
              )
            ).length}
          </p>
          <p className="text-xs text-muted-foreground">Levels Completed</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">
            {Object.values(userProgress).filter(
              (status) => status === LessonStatus.COMPLETED
            ).length}
          </p>
          <p className="text-xs text-muted-foreground">Lessons Done</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">
            {Math.round(
              (Object.values(userProgress).filter(
                (status) => status === LessonStatus.COMPLETED
              ).length /
                levels.reduce((sum, l) => sum + l.lessons.length, 0)) *
                100
            )}
            %
          </p>
          <p className="text-xs text-muted-foreground">Overall Progress</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">
            {Math.round(
              Object.keys(userProgress).filter(
                (key) => userProgress[key] !== LessonStatus.LOCKED
              ).length / levels.reduce((sum, l) => sum + l.lessons.length, 0) * 100
            )}
            %
          </p>
          <p className="text-xs text-muted-foreground">Unlocked</p>
        </div>
      </div>
    </div>
  );
}
