'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lock, Star, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { ClassData, difficultyConfig, trackConfig, Track } from '@/config/classes';

// Class status types
export type ClassStatus = 'locked' | 'available' | 'in-progress' | 'completed';

interface ClassCardProps {
  classData: ClassData;
  status: ClassStatus;
  progress?: number; // 0-100 percentage
  stars?: 0 | 1 | 2 | 3; // Earned stars
  track: Track;
  requiredClassName?: string; // Name of class needed to unlock
}

export function ClassCard({
  classData,
  status,
  progress = 0,
  stars = 0,
  track,
  requiredClassName,
}: ClassCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const config = trackConfig[track];
  const difficulty = difficultyConfig[classData.difficulty];

  // Determine card styles based on status
  const getCardStyles = () => {
    switch (status) {
      case 'locked':
        return 'bg-slate-800/30 border-slate-700/30 opacity-60 cursor-not-allowed';
      case 'completed':
        return `bg-slate-800/50 border-2 ${track === 'english' ? 'border-blue-500/50' : 'border-emerald-500/50'} shadow-lg`;
      case 'in-progress':
        return `bg-slate-800/50 border ${track === 'english' ? 'border-blue-500/30' : 'border-emerald-500/30'}`;
      case 'available':
      default:
        return 'bg-slate-800/50 border border-slate-700/50 hover:border-slate-600';
    }
  };

  // Render star rating
  const renderStars = () => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3].map((i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i <= stars
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-slate-600 text-slate-600'
            }`}
          />
        ))}
      </div>
    );
  };

  // Render action button based on status
  const renderActionButton = () => {
    switch (status) {
      case 'locked':
        return (
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Lock className="w-4 h-4" />
            <span className="truncate">Complete {requiredClassName} first</span>
          </div>
        );
      case 'completed':
        return (
          <div className={`flex items-center gap-2 text-sm font-medium ${config.accent}`}>
            <CheckCircle2 className="w-4 h-4" />
            <span>Review</span>
            <ChevronRight className="w-4 h-4 ml-auto" />
          </div>
        );
      case 'in-progress':
        return (
          <div className={`flex items-center gap-2 text-sm font-medium ${config.accent}`}>
            <span>Continue</span>
            <ChevronRight className="w-4 h-4 ml-auto" />
          </div>
        );
      case 'available':
      default:
        return (
          <div className={`flex items-center gap-2 text-sm font-medium ${config.accent}`}>
            <span>Start</span>
            <ChevronRight className="w-4 h-4 ml-auto" />
          </div>
        );
    }
  };

  const cardContent = (
    <div
      className={`
        relative rounded-xl p-5 transition-all duration-300
        ${getCardStyles()}
        ${status !== 'locked' ? 'hover:scale-[1.02] hover:shadow-xl' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Completion badge */}
      {status === 'completed' && (
        <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full ${config.accentBg} flex items-center justify-center shadow-lg`}>
          <CheckCircle2 className="w-5 h-5 text-white" />
        </div>
      )}

      {/* Lock overlay for locked cards */}
      {status === 'locked' && (
        <div className="absolute inset-0 bg-slate-900/40 rounded-xl flex items-center justify-center backdrop-blur-[1px]">
          <div className="bg-slate-800 rounded-full p-3">
            <Lock className="w-6 h-6 text-slate-400" />
          </div>
        </div>
      )}

      {/* Header: Icon + Title + Difficulty */}
      <div className="flex items-start gap-4 mb-4">
        {/* Class Icon */}
        <div className={`
          w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0
          ${status === 'locked' ? 'bg-slate-700/50' : `bg-linear-to-br ${config.gradient}`}
          shadow-lg
        `}>
          {classData.icon}
        </div>

        {/* Title & Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-semibold text-base truncate ${status === 'locked' ? 'text-slate-400' : 'text-white'}`}>
              {classData.name}
            </h3>
          </div>
          
          {/* Difficulty Badge */}
          <span className={`
            inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
            ${difficulty.bgColor} ${difficulty.color} border ${difficulty.borderColor}
          `}>
            {difficulty.label}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className={`text-sm mb-4 line-clamp-2 ${status === 'locked' ? 'text-slate-500' : 'text-slate-400'}`}>
        {classData.description}
      </p>

      {/* Stats Row: Time + Lessons + Stars */}
      <div className="flex items-center gap-4 mb-4 text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>{classData.estimatedMinutes} min</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span>{classData.lessons.length} lessons</span>
        </div>
        {status !== 'locked' && (
          <div className="ml-auto">
            {renderStars()}
          </div>
        )}
      </div>

      {/* Progress Bar (only for in-progress) */}
      {status === 'in-progress' && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${config.progressColor}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className={`
        pt-3 border-t border-slate-700/50
        ${status === 'locked' ? '' : 'group-hover:border-slate-600'}
      `}>
        {renderActionButton()}
      </div>

      {/* Hover glow effect for available/in-progress */}
      {(status === 'available' || status === 'in-progress') && isHovered && (
        <div className={`
          absolute inset-0 rounded-xl opacity-20 pointer-events-none
          bg-linear-to-br ${config.gradient}
        `} />
      )}
    </div>
  );

  // Wrap in Link if not locked
  if (status === 'locked') {
    return <div className="group">{cardContent}</div>;
  }

  return (
    <Link href={`/classes/${classData.id}`} className="group block">
      {cardContent}
    </Link>
  );
}

// Compact version for sidebar or smaller displays
export function ClassCardCompact({
  classData,
  status,
  progress = 0,
  stars = 0,
  track,
}: Omit<ClassCardProps, 'requiredClassName'>) {
  const config = trackConfig[track];
  
  return (
    <Link
      href={status === 'locked' ? '#' : `/classes/${classData.id}`}
      className={`
        flex items-center gap-3 p-3 rounded-lg transition-all duration-200
        ${status === 'locked' 
          ? 'bg-slate-800/30 opacity-50 cursor-not-allowed' 
          : 'bg-slate-800/50 hover:bg-slate-700/50'
        }
      `}
      onClick={(e) => status === 'locked' && e.preventDefault()}
    >
      {/* Icon */}
      <div className={`
        w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0
        ${status === 'locked' ? 'bg-slate-700/50' : `bg-linear-to-br ${config.gradient}`}
      `}>
        {status === 'locked' ? <Lock className="w-4 h-4 text-slate-400" /> : classData.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-medium truncate ${status === 'locked' ? 'text-slate-500' : 'text-white'}`}>
          {classData.name}
        </h4>
        {status === 'in-progress' && (
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${config.progressColor}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs text-slate-400">{progress}%</span>
          </div>
        )}
        {status === 'completed' && (
          <div className="flex items-center gap-0.5 mt-1">
            {[1, 2, 3].map((i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i <= stars ? 'fill-yellow-400 text-yellow-400' : 'fill-slate-600 text-slate-600'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Status indicator */}
      {status === 'completed' && (
        <CheckCircle2 className={`w-5 h-5 ${config.accent}`} />
      )}
    </Link>
  );
}
