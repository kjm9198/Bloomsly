'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CollapsibleSidebar } from '@/components/layout/collapsible-sidebar';
import { getClassById, trackConfig, difficultyConfig, Track, Lesson } from '@/config/classes';
import { 
  ArrowLeft, 
  Clock, 
  Star, 
  Play, 
  CheckCircle2, 
  Lock,
  BookOpen,
  Target,
  Trophy
} from 'lucide-react';

// Mock lesson progress - in production, fetch from Convex
interface LessonProgress {
  lessonId: string;
  completed: boolean;
  score: number; // 0-100
  stars: 0 | 1 | 2 | 3;
}

// Simulated lesson progress
const mockLessonProgress: Record<string, LessonProgress> = {
  'eng-1-1': { lessonId: 'eng-1-1', completed: true, score: 95, stars: 3 },
  'eng-1-2': { lessonId: 'eng-1-2', completed: true, score: 88, stars: 2 },
  'eng-1-3': { lessonId: 'eng-1-3', completed: true, score: 100, stars: 3 },
  'eng-1-4': { lessonId: 'eng-1-4', completed: true, score: 76, stars: 1 },
  'eng-1-5': { lessonId: 'eng-1-5', completed: true, score: 92, stars: 2 },
  'eng-2-1': { lessonId: 'eng-2-1', completed: true, score: 85, stars: 2 },
  'eng-2-2': { lessonId: 'eng-2-2', completed: true, score: 90, stars: 2 },
  'eng-2-3': { lessonId: 'eng-2-3', completed: true, score: 78, stars: 1 },
  'eng-2-4': { lessonId: 'eng-2-4', completed: true, score: 82, stars: 2 },
  'eng-2-5': { lessonId: 'eng-2-5', completed: true, score: 95, stars: 3 },
  'eng-3-1': { lessonId: 'eng-3-1', completed: true, score: 88, stars: 2 },
  'eng-3-2': { lessonId: 'eng-3-2', completed: true, score: 75, stars: 1 },
  'eng-3-3': { lessonId: 'eng-3-3', completed: false, score: 0, stars: 0 },
  'cs-1-1': { lessonId: 'cs-1-1', completed: true, score: 100, stars: 3 },
  'cs-1-2': { lessonId: 'cs-1-2', completed: true, score: 95, stars: 3 },
  'cs-1-3': { lessonId: 'cs-1-3', completed: true, score: 98, stars: 3 },
  'cs-1-4': { lessonId: 'cs-1-4', completed: true, score: 92, stars: 2 },
  'cs-1-5': { lessonId: 'cs-1-5', completed: true, score: 100, stars: 3 },
  'cs-2-1': { lessonId: 'cs-2-1', completed: true, score: 85, stars: 2 },
  'cs-2-2': { lessonId: 'cs-2-2', completed: false, score: 0, stars: 0 },
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ClassDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [selectedTrack, setSelectedTrack] = useState<Track>(
    id.startsWith('cs-') ? 'cs' : 'english'
  );

  const classData = getClassById(id);

  if (!classData) {
    return (
      <CollapsibleSidebar selectedTrack={selectedTrack} onTrackChange={setSelectedTrack}>
        <div className="min-h-screen bg-slate-900 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-2">Class Not Found</h1>
            <p className="text-slate-400 mb-4">The class you&apos;re looking for doesn&apos;t exist.</p>
            <Link
              href="/classes"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              ← Back to Classes
            </Link>
          </div>
        </div>
      </CollapsibleSidebar>
    );
  }

  const config = trackConfig[classData.track];
  const difficulty = difficultyConfig[classData.difficulty];

  // Calculate class progress
  const completedLessons = classData.lessons.filter(
    l => mockLessonProgress[l.id]?.completed
  ).length;
  const totalLessons = classData.lessons.length;
  const progressPercent = Math.round((completedLessons / totalLessons) * 100);

  // Calculate stars
  const totalStars = classData.lessons.reduce(
    (sum, l) => sum + (mockLessonProgress[l.id]?.stars || 0),
    0
  );
  const maxStars = totalLessons * 3;
  const avgStars = completedLessons > 0 
    ? Math.round(totalStars / completedLessons) as 0 | 1 | 2 | 3
    : 0;

  // Get next lesson to continue
  const nextLesson = classData.lessons.find(
    l => !mockLessonProgress[l.id]?.completed
  );

  // Determine lesson status
  const getLessonStatus = (lesson: Lesson, index: number): 'completed' | 'available' | 'locked' => {
    const progress = mockLessonProgress[lesson.id];
    if (progress?.completed) return 'completed';
    
    // First lesson is always available
    if (index === 0) return 'available';
    
    // Check if previous lesson is completed
    const prevLesson = classData.lessons[index - 1];
    if (mockLessonProgress[prevLesson.id]?.completed) return 'available';
    
    return 'locked';
  };

  return (
    <CollapsibleSidebar selectedTrack={selectedTrack} onTrackChange={setSelectedTrack}>
      <div className={`
        min-h-screen transition-colors duration-500
        ${classData.track === 'english' 
          ? 'bg-linear-to-br from-slate-900 via-blue-950/30 to-slate-900' 
          : 'bg-linear-to-br from-slate-900 via-emerald-950/30 to-slate-900'
        }
      `}>
        <div className="max-w-4xl mx-auto px-6 py-8">
          
          {/* Back Button */}
          <Link
            href="/classes"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Classes</span>
          </Link>

          {/* Class Header */}
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6 mb-6">
            <div className="flex items-start gap-5">
              {/* Class Icon */}
              <div className={`
                w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0
                bg-linear-to-br ${config.gradient} shadow-lg
              `}>
                {classData.icon}
              </div>

              {/* Class Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-white truncate">
                    {classData.name}
                  </h1>
                  <span className={`
                    inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
                    ${difficulty.bgColor} ${difficulty.color} border ${difficulty.borderColor}
                  `}>
                    {difficulty.label}
                  </span>
                </div>
                
                <p className="text-slate-400 mb-4">{classData.description}</p>

                {/* Stats Row */}
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>{classData.estimatedMinutes} min</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    <span>{totalLessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i <= avgStars
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'fill-slate-600 text-slate-600'
                        }`}
                      />
                    ))}
                    <span className="text-slate-400 ml-1.5">{totalStars}/{maxStars}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Section */}
            <div className="mt-6 pt-6 border-t border-slate-700/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Class Progress</span>
                <span className="text-sm font-medium text-white">
                  {completedLessons}/{totalLessons} lessons completed
                </span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${config.progressColor}`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Action Button */}
            {nextLesson && (
              <button
                onClick={() => router.push(`/lesson/${nextLesson.id}`)}
                className={`
                  mt-6 w-full py-3 rounded-xl font-semibold text-white
                  bg-linear-to-r ${config.gradient}
                  hover:opacity-90 transition-all duration-200
                  flex items-center justify-center gap-2
                `}
              >
                <Play className="w-5 h-5" />
                {completedLessons === 0 ? 'Start First Lesson' : 'Continue Learning'}
              </button>
            )}

            {progressPercent === 100 && (
              <div className={`
                mt-6 w-full py-3 rounded-xl font-semibold text-white text-center
                bg-linear-to-r from-yellow-500 to-orange-500
                flex items-center justify-center gap-2
              `}>
                <Trophy className="w-5 h-5" />
                Class Completed! 🎉
              </div>
            )}
          </div>

          {/* Lessons List */}
          <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
            <div className="p-4 border-b border-slate-700/50">
              <h2 className="text-lg font-semibold text-white">Lessons</h2>
            </div>
            
            <div className="divide-y divide-slate-700/50">
              {classData.lessons.map((lesson, index) => {
                const status = getLessonStatus(lesson, index);
                const progress = mockLessonProgress[lesson.id];

                return (
                  <div
                    key={lesson.id}
                    className={`
                      flex items-center gap-4 p-4 transition-colors
                      ${status === 'locked' 
                        ? 'opacity-50 cursor-not-allowed' 
                        : 'hover:bg-slate-700/30 cursor-pointer'
                      }
                    `}
                    onClick={() => status !== 'locked' && router.push(`/lesson/${lesson.id}`)}
                  >
                    {/* Lesson Number/Status */}
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center shrink-0
                      ${status === 'completed' 
                        ? `bg-linear-to-br ${config.gradient}` 
                        : status === 'available'
                        ? 'bg-slate-700 border-2 border-slate-600'
                        : 'bg-slate-800'
                      }
                    `}>
                      {status === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : status === 'locked' ? (
                        <Lock className="w-4 h-4 text-slate-500" />
                      ) : (
                        <span className="text-sm font-semibold text-white">{index + 1}</span>
                      )}
                    </div>

                    {/* Lesson Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-medium truncate ${
                        status === 'locked' ? 'text-slate-500' : 'text-white'
                      }`}>
                        {lesson.title}
                      </h3>
                      <p className="text-sm text-slate-400 truncate">
                        {lesson.description}
                      </p>
                    </div>

                    {/* Time & Stars */}
                    <div className="flex items-center gap-4 shrink-0">
                      <div className="flex items-center gap-1 text-sm text-slate-400">
                        <Clock className="w-4 h-4" />
                        <span>{lesson.estimatedMinutes}m</span>
                      </div>
                      
                      {status === 'completed' && (
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3].map((i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i <= (progress?.stars || 0)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'fill-slate-600 text-slate-600'
                              }`}
                            />
                          ))}
                        </div>
                      )}

                      {status === 'available' && (
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${config.accentBg} text-white`}>
                          Start
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Star Requirements Info */}
          <div className="mt-6 bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-medium text-slate-300">Star Requirements</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-slate-400">60-79% = Pass</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
                <span className="text-slate-400">80-94% = Good</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
                <span className="text-slate-400">95-100% = Perfect</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CollapsibleSidebar>
  );
}
