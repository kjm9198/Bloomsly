'use client';

import { Level } from '@/types/dashboard';
import { Lock, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface LevelCarouselProps {
  levels: Level[];
}

export default function LevelCarousel({ levels }: LevelCarouselProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">Your Learning Path</h3>
      
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
        {levels.map((level) => {
          const progress = (level.completedLessons / level.totalLessons) * 100;
          const isCompleted = level.completedLessons === level.totalLessons;
          const isLocked = level.completedLessons === 0 && level.number > 1;

          return (
            <div
              key={level.id}
              className="min-w-[280px] bg-card rounded-xl p-5 shadow-sm border border-border shrink-0"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Level {level.number}</p>
                  <h4 className="text-lg font-bold text-foreground">{level.title}</h4>
                </div>
                {isCompleted ? (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                ) : isLocked ? (
                  <Lock className="w-6 h-6 text-muted-foreground" />
                ) : null}
              </div>

              {/* Progress bar */}
              <div className="bg-muted rounded-full h-2 mb-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-sm text-muted-foreground mb-4">
                {level.completedLessons} of {level.totalLessons} lessons completed
              </p>

              {/* Lesson list preview */}
              <div className="space-y-2 mb-4">
                {level.lessons.slice(0, 3).map((lesson) => (
                  <div key={lesson.id} className="flex items-center gap-2 text-sm">
                    {lesson.isCompleted ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : lesson.isLocked ? (
                      <Lock className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <div className="w-4 h-4 border-2 border-muted-foreground rounded-full" />
                    )}
                    <span className={lesson.isLocked ? 'text-muted-foreground' : 'text-card-foreground'}>
                      {lesson.title}
                    </span>
                  </div>
                ))}
                {level.lessons.length > 3 && (
                  <p className="text-xs text-muted-foreground ml-6">
                    +{level.lessons.length - 3} more lessons
                  </p>
                )}
              </div>

              <Link
                href={isLocked ? '#' : `/lesson/${level.lessons.find(l => !l.isCompleted)?.id || level.lessons[0].id}`}
                className={`
                  block w-full text-center py-2 rounded-lg font-medium transition-colors
                  ${
                    isLocked
                      ? 'bg-muted text-muted-foreground cursor-not-allowed'
                      : isCompleted
                      ? 'bg-green-50 text-green-700 hover:bg-green-100'
                      : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                  }
                `}
                onClick={(e) => isLocked && e.preventDefault()}
              >
                {isLocked ? 'Locked' : isCompleted ? 'Review' : 'Continue'}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
