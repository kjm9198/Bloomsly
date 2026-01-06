'use client';

import { use, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UnifiedSidebar } from '@/components/layout/unified-sidebar';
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
  Code
} from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';
import { useI18n } from '@/providers/i18n-provider';
import { Id } from '../../../../convex/_generated/dataModel';

// ============================================
// Types
// ============================================

interface PageProps {
  params: Promise<{ id: string }>;
}

// Theme configuration for Sproutly (single CS track)
const config = {
  name: 'Sproutly',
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

  // Loading state
  if (!classData || !lessons) {
    return (
      <div className="flex h-screen bg-background">
        <UnifiedSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="min-h-screen flex items-center justify-center bg-slate-900">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500" />
          </div>
        </main>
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

  // Get lesson type icon
  const getLessonTypeIcon = (type?: string) => {
    switch (type) {
      case 'theory':
        return <BookOpen className="w-3 h-3" />;
      case 'code_along':
        return <Code className="w-3 h-3" />;
      case 'exercise':
        return <PenTool className="w-3 h-3" />;
      case 'quiz':
        return <FileQuestion className="w-3 h-3" />;
      case 'project':
        return <Target className="w-3 h-3" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <UnifiedSidebar />
      
      <main className="flex-1 overflow-y-auto">
        {/* Top Navbar */}
        <nav className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-800 px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <Link
              href="/classes"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Classes</span>
            </Link>
          </div>
        </nav>

        <div className="min-h-screen transition-colors duration-500 p-4 sm:p-6 bg-gradient-to-br from-slate-900 via-emerald-950/30 to-slate-900">
          <div className="max-w-4xl mx-auto">

            {/* Class Header */}
            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-4 sm:p-6 mb-4 sm:mb-6">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                {/* Class Icon */}
                <div className={`
                  w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shrink-0
                  bg-gradient-to-br ${config.gradient} shadow-lg
                `}>
                  {classData.icon}
                </div>

                {/* Class Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <h1 className="text-xl sm:text-2xl font-bold text-white">
                      {classData.name}
                    </h1>
                  </div>
                  
                  <p className="text-sm sm:text-base text-slate-400 mb-4">{classData.description}</p>

                  {/* Stats Row */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
                      <span>{classData.estimatedMinutes} min</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
                      <span>{totalLessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
                      <span>+{classData.xpReward} XP</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <StarDisplay stars={avgStars} />
                      <span className="text-slate-400 ml-1.5">{totalStars}/{maxStars}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Section */}
              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-700/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs sm:text-sm text-slate-400">Class Progress</span>
                  <span className="text-xs sm:text-sm font-medium text-white">
                    {completedLessons}/{totalLessons} lessons completed
                  </span>
                </div>
                <div className="h-2 sm:h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${config.progressColor}`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Action Button */}
              {nextLesson && (
                <button
                  onClick={() => router.push(`/lesson/${nextLesson._id}`)}
                  className={`
                    mt-4 sm:mt-6 w-full py-3 rounded-xl font-semibold text-white
                    bg-gradient-to-r ${config.gradient}
                    hover:opacity-90 transition-all duration-200
                    flex items-center justify-center gap-2
                  `}
                >
                  <Play className="w-5 h-5" />
                  {completedLessons === 0 ? 'Start First Lesson' : 'Continue Learning'}
                </button>
              )}

              {progressPercent === 100 && (
                <div className="mt-4 sm:mt-6 w-full py-3 rounded-xl font-semibold text-white text-center bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Class Completed! 🎉
                </div>
              )}
            </div>

            {/* Lessons List */}
            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
              <div className="p-3 sm:p-4 border-b border-slate-700/50">
                <h2 className="text-base sm:text-lg font-semibold text-white">Lessons</h2>
              </div>
              
              <div className="divide-y divide-slate-700/50">
                {lessons.map((lesson: { _id: string; title: string; type?: string }, index: number) => {
                  const status = getLessonStatus(lesson._id, index);
                  const progress = progressMap[lesson._id];

                  return (
                    <div
                      key={lesson._id}
                      className={`
                        flex items-center gap-3 sm:gap-4 p-3 sm:p-4 transition-colors
                        ${status === 'locked' 
                          ? 'opacity-50 cursor-not-allowed' 
                          : 'hover:bg-slate-700/30 cursor-pointer'
                        }
                      `}
                      onClick={() => status !== 'locked' && router.push(`/lesson/${lesson._id}`)}
                    >
                      {/* Lesson Number/Status */}
                      <div className={`
                        w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0
                        ${status === 'completed' 
                          ? `bg-gradient-to-br ${config.gradient}` 
                          : status === 'available'
                          ? 'bg-slate-700 border-2 border-slate-600'
                          : 'bg-slate-800'
                        }
                      `}>
                        {status === 'completed' ? (
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        ) : status === 'locked' ? (
                          <Lock className="w-3 h-3 sm:w-4 sm:h-4 text-slate-500" />
                        ) : (
                          <span className="text-sm font-semibold text-white">{index + 1}</span>
                        )}
                      </div>

                      {/* Lesson Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className={`font-medium text-sm sm:text-base truncate ${
                            status === 'locked' ? 'text-slate-500' : 'text-white'
                          }`}>
                            {lesson.title}
                          </h3>
                          {lesson.type && (
                            <span className={`
                              inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs
                              ${lesson.type === 'quiz' ? 'bg-purple-500/20 text-purple-400' :
                                lesson.type === 'exercise' ? 'bg-blue-500/20 text-blue-400' :
                                lesson.type === 'code_along' ? 'bg-cyan-500/20 text-cyan-400' :
                                lesson.type === 'project' ? 'bg-amber-500/20 text-amber-400' :
                                'bg-emerald-500/20 text-emerald-400'}
                            `}>
                              {getLessonTypeIcon(lesson.type)}
                              <span className="hidden sm:inline">{lesson.type.replace('_', ' ')}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Stars & Actions */}
                      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                        {status === 'completed' && (
                          <StarDisplay stars={progress?.stars || 0} />
                        )}

                        {status === 'available' && (
                          <div className={`px-2 sm:px-3 py-1 rounded-full text-xs font-medium ${config.accentBg} text-white`}>
                            Start
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {lessons.length === 0 && (
                  <div className="p-8 text-center text-slate-400">
                    No lessons available yet.
                  </div>
                )}
              </div>
            </div>

            {/* Star Requirements Info */}
            <div className="mt-4 sm:mt-6 bg-slate-800/30 rounded-xl p-3 sm:p-4 border border-slate-700/30">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 text-slate-400" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">Star Requirements</span>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-slate-400">60%+</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="flex gap-0.5">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                  </div>
                  <span className="text-slate-400">80%+</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="flex gap-0.5">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                  </div>
                  <span className="text-slate-400">95%+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
