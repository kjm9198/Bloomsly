'use client';

import { use, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Clock, 
  Star, 
  Play, 
  CheckCircle2, 
  Lock,
  BookOpen,
  Target,
  Trophy,
  PenTool,
  FileQuestion,
  Zap,
  Code,
  Hexagon,
  ChevronRight
} from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../../../../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { useI18n } from '@/providers/i18n-provider';
import { Id } from '../../../../../convex/_generated/dataModel';

// ============================================
// Types
// ============================================

interface PageProps {
  params: Promise<{ id: string }>;
}

const UNIT_BADGES = [
  { label: "THE BASICS", color: "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]" },
  { label: "FLOW CONTROL", color: "bg-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.5)]" },
  { label: "FLOW CONTROL", color: "bg-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.5)]" },
  { label: "DATA SCIENCE", color: "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]" },
  { label: "ADVANCED", color: "bg-pink-600 text-white shadow-[0_0_15px_rgba(219,39,119,0.5)]" },
  { label: "MASTERY", color: "bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]" },
];

const UNIT_TITLES = [
  "Unit 1: The Neural Link", // Basic Vars
  "Unit 2: The Logic Gate", // Control Flow
  "Unit 3: The Loop Cycle", // Iteration
  "Unit 4: The Data Archive", // Structures
  "Unit 5: Advanced Systems",
  "Unit 6: Master Architect"
];

// Theme configuration for Sproutly (single CS track)
const config = {
  name: 'Sproutsly',
  gradient: 'from-emerald-600 to-teal-500',
  accent: 'text-emerald-400',
  accentBg: 'bg-emerald-500',
  progressColor: 'bg-gradient-to-r from-emerald-600 to-teal-500'
};

// ============================================
// Star Display Component
// ============================================

function StarDisplay({ stars, size = 'sm' }: { stars: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };
  
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3].map((i) => (
        <Star
          key={i}
          className={`${sizeClasses[size]} ${
            i <= stars 
              ? 'fill-yellow-400 text-yellow-400' 
              : 'fill-slate-600 text-slate-600'
          }`}
        />
      ))}
    </div>
  );
}

// ============================================
// Main Page Component
// ============================================

export default function ClassDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useCurrentUser();
  const { locale } = useI18n();
  const [selectedUnit, setSelectedUnit] = useState<number>(0);

  // Fetch class data from Convex
  const classData = useQuery(
    api.functions.getClass,
    { classId: id as Id<"classes">, language: locale }
  );

  // Fetch lessons for this class
  const lessons = useQuery(
    api.functions.getLessonsByClass,
    classData ? { classId: classData._id, language: locale } : 'skip'
  );

  // Fetch user's lesson progress for this class
  const lessonProgressList = useQuery(
    api.functions.getUserLessonProgressForClass,
    user?._id && classData ? { userId: user._id, classId: classData._id } : 'skip'
  );

  // Create progress map
  const progressMap = useMemo(() => {
    const map: Record<string, { completed: boolean; score: number; stars: number }> = {};
    
    if (lessonProgressList) {
      lessonProgressList.forEach((lp: { lessonId: string; status: string; score?: number }) => {
        const stars = (lp.score || 0) >= 95 ? 3 : (lp.score || 0) >= 80 ? 2 : (lp.score || 0) >= 60 ? 1 : 0;
        map[lp.lessonId] = {
          completed: lp.status === 'completed',
          score: lp.score || 0,
          stars,
        };
      });
    }
    
    return map;
  }, [lessonProgressList]);

  // Group lessons into Units (Chunks of 4)
  const units = useMemo(() => {
    if (!lessons) return [];
    const chunks = [];
    for (let i = 0; i < lessons.length; i += 4) {
        chunks.push(lessons.slice(i, i + 4));
    }
    return chunks;
  }, [lessons]);

  // Loading state
  if (!classData || !lessons) {
    return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
             <div className="animate-spin rounded-none h-12 w-12 border-t-2 border-b-2 border-emerald-500" />
             <p className="text-emerald-500/50 font-mono text-sm uppercase tracking-widest">Initializing Neural Link...</p>
          </div>
        </div>
    );
  }

  // Calculate class progress
  const completedLessons = Object.values(progressMap).filter(p => p.completed).length;
  const totalLessons = lessons.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  // Calculate stars
  const totalStars = Object.values(progressMap).reduce((sum, p) => sum + p.stars, 0);
  const maxStars = totalLessons * 3;
  const avgStars = completedLessons > 0 
    ? Math.round(totalStars / completedLessons)
    : 0;

  // Get next lesson to continue
  const nextLesson = lessons.find(
    (l: { _id: string }) => !progressMap[l._id]?.completed
  );

  // Determine lesson status
  const getLessonStatus = (lessonId: string, index: number): 'completed' | 'available' | 'locked' => {
    const progress = progressMap[lessonId];
    if (progress?.completed) return 'completed';
    if (index === 0) return 'available';
    const prevLesson = lessons[index - 1];
    if (progressMap[prevLesson._id]?.completed) return 'available';
    return 'locked';
  };

  const getLessonIcon = (type?: string, isLocked?: boolean) => {
    if (isLocked) return <Lock className="w-5 h-5 text-slate-600" />;
    switch (type) {
        case 'theory': return <BookOpen className="w-5 h-5 text-blue-400" />;
        case 'python_challenge': return <Code className="w-5 h-5 text-yellow-400" />;
        case 'quiz': return <FileQuestion className="w-5 h-5 text-purple-400" />;
        case 'project': return <Trophy className="w-5 h-5 text-red-500" />;
        default: return <Star className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="bg-[#020617] min-h-screen w-full relative">
      {/* Blueprint Grid Background */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.02] z-0"
        style={{
          backgroundImage: 'linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />

      {/* Top Header Bar - Sticky */}
      <div className="sticky top-0 left-0 right-0 z-50 bg-[#020617]/95 backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center justify-between px-8 py-4">
          {/* Left: Title + Unit Tabs */}
          <div className="flex items-center gap-4">
            <Link
              href="/game-hub"
              className="text-slate-500 hover:text-slate-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-white font-bold text-2xl tracking-tight uppercase">
              GAME HUB
            </h1>
            
            {/* Unit Tabs - Next to title */}
            <div className="flex items-center gap-2 ml-6">
              {units.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedUnit(idx)}
                  className={`
                    px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap
                    ${idx === selectedUnit
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/50' 
                      : 'bg-white/5 text-slate-500 hover:bg-white/10 hover:text-slate-300'
                    }
                  `}
                >
                  U{idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-blue-400" />
              <span className="text-white font-bold">{completedLessons}</span>
              <span className="text-slate-500 text-sm">/ {totalLessons}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-white font-bold">{totalStars * 20}</span>
              <span className="text-slate-500 text-sm">XP</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-white font-bold">{totalStars}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Hub Content - Centered */}
      <div className="pb-20 px-6 flex items-center justify-center min-h-screen">
        <div className="w-full max-w-7xl mx-auto">
          
          {/* Current Unit - Animated Sector Transitions */}
          <AnimatePresence mode="wait">
          <motion.section
            key={selectedUnit}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="mb-16"
          >
            {/* Unit Header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-white font-bold text-xl mb-1">
                  {UNIT_TITLES[selectedUnit] || `Unit ${selectedUnit + 1}`}
                </h2>
                <p className="text-slate-500 text-sm">
                  {units[selectedUnit]?.length || 0} missions
                </p>
              </div>
              <div className="text-slate-600 text-xs uppercase tracking-widest">
                Sector {String.fromCharCode(65 + selectedUnit)}
              </div>
            </div>

            {/* Mission Grid */}
            <div className="grid grid-cols-4 gap-8">
              {units[selectedUnit]?.map((lesson, idx) => {
                const isFirst = idx === 0;
                const prevLesson = idx > 0 ? units[selectedUnit][idx - 1] : null;
                const isPrevCompleted = prevLesson && progressMap[prevLesson._id]?.completed || false;
                const isUnlocked = isFirst || isPrevCompleted;
                const lessonProgress = progressMap[lesson._id];

                return (
                  <motion.button
                    key={lesson._id}
                    onClick={() => {
                      if (isUnlocked) {
                        router.push(`/lesson/${lesson._id}`);
                      }
                    }}
                    disabled={!isUnlocked}
                    className={`
                      relative group w-full
                      ${!isUnlocked ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
                    `}
                    whileHover={isUnlocked ? { scale: 1.02 } : {}}
                    whileTap={isUnlocked ? { scale: 0.98 } : {}}
                  >
                    {/* Mission Card - Squared 144×176 */}
                    <div
                      className={`
                        relative w-full rounded-lg overflow-hidden border-2 shadow-xl
                        transition-all duration-300
                        ${lessonProgress?.completed 
                          ? 'bg-linear-to-br from-purple-900/50 to-purple-800/30 border-purple-500'
                          : isUnlocked
                          ? 'bg-linear-to-br from-blue-900/30 to-blue-800/20 border-blue-500/50 group-hover:border-blue-400'
                          : 'bg-slate-900/50 border-slate-700/30'
                        }
                      `}
                      style={{
                        width: '144px',
                        height: '176px'
                      }}
                    >
                      {/* Lock Overlay */}
                      {!isUnlocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10">
                          <Lock className="w-8 h-8 text-slate-600" />
                        </div>
                      )}

                      {/* Content */}
                      <div className="relative z-0 h-full flex flex-col items-center justify-center p-4 text-center">
                        {/* Number */}
                        <div
                          className={`
                            text-4xl font-black mb-2
                            ${lessonProgress?.completed 
                              ? 'text-purple-300' 
                              : isUnlocked 
                              ? 'text-blue-300' 
                              : 'text-slate-700'
                            }
                          `}
                        >
                          {idx + 1}
                        </div>

                        {/* Title */}
                        <div
                          className={`
                            text-xs font-bold uppercase tracking-wide mb-2 line-clamp-2
                            ${lessonProgress?.completed 
                              ? 'text-purple-200' 
                              : isUnlocked 
                              ? 'text-blue-200' 
                              : 'text-slate-600'
                            }
                          `}
                        >
                          {typeof lesson.title === 'string' 
                            ? lesson.title 
                            : (lesson.title as any)?.[locale] || (lesson.title as any)?.en || 'Untitled'
                          }
                        </div>

                        {/* Stars */}
                        {lessonProgress?.completed && (
                          <div className="flex gap-1 mt-auto">
                            {[...Array(lessonProgress.stars || 3)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-3 h-3 text-yellow-400 fill-yellow-400"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Mission Label Below */}
                    <div className="mt-2 text-center">
                      <span className="text-slate-400 text-xs uppercase tracking-wide">
                        Mission {(selectedUnit * 10) + idx + 1}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.section>
          </AnimatePresence>

          {/* Sector Navigation (Bottom) */}
          <div className="flex items-center justify-center gap-4 mt-16 pb-8">
            <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors group">
              <div className="w-2 h-2 rounded-full bg-purple-400 group-hover:bg-purple-300" />
              <span className="text-xs uppercase tracking-widest font-semibold">
                Sector {String.fromCharCode(65 + selectedUnit)}
              </span>
            </button>
            
            <ChevronRight className="w-4 h-4 text-slate-600" />
            
            <button className="flex items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors group">
              <div className="w-2 h-2 rounded-full bg-slate-600 group-hover:bg-slate-400" />
              <span className="text-xs uppercase tracking-widest font-semibold">
                Sector {String.fromCharCode(66 + selectedUnit)}
              </span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
