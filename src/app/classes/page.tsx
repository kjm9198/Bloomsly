'use client';

import { useState, useMemo } from 'react';
import { CollapsibleSidebar } from '@/components/layout/collapsible-sidebar';
import { ClassCard, ClassStatus } from '@/components/learning/class-card';
import { getClassesByTrack, trackConfig, Track, ClassData } from '@/config/classes';
import { BookOpen, Sparkles, Target } from 'lucide-react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useCurrentUser } from '@/hooks/use-current-user';

export default function ClassesPage() {
  const [selectedTrack, setSelectedTrack] = useState<Track>('english');
  const { user } = useCurrentUser();
  
  const classes = getClassesByTrack(selectedTrack);
  const config = trackConfig[selectedTrack];

  // Fetch user's class progress from Convex
  const classProgress = useQuery(
    api.functions.getClassProgress,
    user?._id ? { userId: user._id, track: selectedTrack } : 'skip'
  );

  // Create a progress map for quick lookup
  const progressMap = useMemo(() => {
    const map: Record<string, { status: ClassStatus; progress: number; stars: 0 | 1 | 2 | 3 }> = {};
    
    if (classProgress) {
      classProgress.forEach(cp => {
        map[cp.classId] = {
          status: cp.status as ClassStatus,
          progress: cp.lessonsCompleted > 0 
            ? Math.round((cp.lessonsCompleted / 7) * 100) // 7 lessons per class
            : 0,
          stars: (cp.starsEarned || 0) as 0 | 1 | 2 | 3,
        };
      });
    }
    
    return map;
  }, [classProgress]);

  // Determine class status based on progress and unlock requirements
  const getClassStatus = (classData: ClassData): { status: ClassStatus; progress: number; stars: 0 | 1 | 2 | 3 } => {
    const progress = progressMap[classData.id];
    
    // If we have progress data, use it
    if (progress) {
      return progress;
    }
    
    // Check if this is class 1, 2, or 3 (always available for now)
    const classNumber = parseInt(classData.id.split('-')[1]);
    if (classNumber <= 3) {
      return { status: 'available', progress: 0, stars: 0 };
    }
    
    // Check if previous class is completed (for sequential unlock)
    if (classData.requiredClassId) {
      const requiredProgress = progressMap[classData.requiredClassId];
      if (!requiredProgress || requiredProgress.status !== 'completed') {
        return { status: 'locked', progress: 0, stars: 0 };
      }
    }
    
    // Available if requirements met
    return { status: 'available', progress: 0, stars: 0 };
  };

  // Get required class name for tooltip
  const getRequiredClassName = (classData: ClassData): string | undefined => {
    if (!classData.requiredClassId) return undefined;
    const requiredClass = classes.find(c => c.id === classData.requiredClassId);
    return requiredClass?.name;
  };

  // Calculate overall progress stats
  const completedClasses = Object.values(progressMap).filter(p => p.status === 'completed').length;
  const totalStars = Object.values(progressMap).reduce((sum, p) => sum + p.stars, 0);
  const maxStars = classes.length * 3;

  return (
    <CollapsibleSidebar
      selectedTrack={selectedTrack}
      onTrackChange={setSelectedTrack}
    >
      <div className={`
        min-h-screen transition-colors duration-500
        ${selectedTrack === 'english' 
          ? 'bg-linear-to-br from-slate-900 via-blue-950/30 to-slate-900' 
          : 'bg-linear-to-br from-slate-900 via-emerald-950/30 to-slate-900'
        }
      `}>
        <div className="max-w-6xl mx-auto px-6 py-8">
          
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-xl bg-linear-to-br ${config.gradient}`}>
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white">
                {config.name} Classes
              </h1>
            </div>
            <p className="text-slate-400 text-lg">
              Master {selectedTrack === 'english' ? 'language skills' : 'programming concepts'} step by step
            </p>
          </div>

          {/* Progress Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {/* Classes Completed */}
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${config.accentBg}/20`}>
                  <Target className={`w-5 h-5 ${config.accent}`} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Progress</p>
                  <p className="text-white font-semibold text-lg">
                    {completedClasses}/{classes.length} Classes
                  </p>
                </div>
              </div>
            </div>

            {/* Stars Earned */}
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-500/20">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Stars Earned</p>
                  <p className="text-white font-semibold text-lg">
                    {totalStars}/{maxStars} ⭐
                  </p>
                </div>
              </div>
            </div>

            {/* Overall Progress Bar */}
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <p className="text-slate-400 text-sm mb-2">Overall Progress</p>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${config.progressColor}`}
                  style={{ width: `${(completedClasses / classes.length) * 100}%` }}
                />
              </div>
              <p className="text-white text-sm mt-1.5 font-medium">
                {Math.round((completedClasses / classes.length) * 100)}% Complete
              </p>
            </div>
          </div>

          {/* Difficulty Legend */}
          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
            <span className="text-slate-400">Difficulty:</span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500/50" />
              <span className="text-slate-300">Beginner</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-blue-500/50" />
              <span className="text-slate-300">Intermediate</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-orange-500/50" />
              <span className="text-slate-300">Advanced</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-500/50" />
              <span className="text-slate-300">Expert</span>
            </span>
          </div>

          {/* Classes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {classes.map((classData) => {
              const { status, progress, stars } = getClassStatus(classData);
              
              return (
                <ClassCard
                  key={classData.id}
                  classData={classData}
                  status={status}
                  progress={progress}
                  stars={stars}
                  track={selectedTrack}
                  requiredClassName={getRequiredClassName(classData)}
                />
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <div className={`
              inline-flex items-center gap-3 px-6 py-4 rounded-2xl
              bg-linear-to-r ${config.gradient} bg-opacity-20
              border border-white/10
            `}>
              <Sparkles className="w-5 h-5 text-white" />
              <p className="text-white font-medium">
                Complete all classes with 3 stars to become a{' '}
                <span className="font-bold">
                  {selectedTrack === 'english' ? 'Master Communicator' : 'Code Champion'}
                </span>!
              </p>
            </div>
          </div>
        </div>
      </div>
    </CollapsibleSidebar>
  );
}
