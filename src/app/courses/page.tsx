"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useRouter } from "next/navigation";
import { useI18n } from "@/providers/i18n-provider";
import { Id } from "../../../convex/_generated/dataModel";
import {
  Lock,
  Clock,
  BookOpen,
  ChevronRight,
  Sparkles,
  Crown,
  Zap,
  Star,
  GraduationCap,
  Code,
  Rocket,
} from "lucide-react";

type AgeTrack = "junior" | "senior";
type Difficulty = "beginner" | "intermediate" | "advanced";

interface Course {
  _id: Id<"courses">;
  ageTrack: AgeTrack;
  name: { en: string; vi: string; pl: string };
  description: { en: string; vi: string; pl: string };
  icon: string;
  color: string;
  order: number;
  difficulty: Difficulty;
  estimatedHours: number;
  totalLessons: number;
  concepts: string[];
  isPublished: boolean;
}

interface LocalizedCourse extends Omit<Course, "name" | "description"> {
  name: string;
  description: string;
}

interface CourseWithProgress extends LocalizedCourse {
  progress?: {
    status: string;
    lessonsCompleted: number;
    xpEarned: number;
  };
}

export default function CoursesPage() {
  const { user, isLoading: userLoading } = useCurrentUser();
  const router = useRouter();
  const { t } = useI18n();
  
  // Fetch courses from Convex
  const coursesData = useQuery(
    api.subscriptions.getCourses,
    user ? { language: user.interfaceLanguage || "en" } : "skip"
  );

  // Check access separately
  const hasAccess = user?.subscription?.status === "active" || user?.adminOverride?.hasAccess === true;

  if (userLoading || !coursesData) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500" />
      </div>
    );
  }

  const courses = coursesData as CourseWithProgress[];
  const ageTrack = user?.ageTrack || "junior";

  // Filter courses by age track
  const filteredCourses = courses.filter((c: CourseWithProgress) => c.ageTrack === ageTrack);
  const otherTrackCourses = courses.filter((c: CourseWithProgress) => c.ageTrack !== ageTrack);

  const getColorClasses = (color: string) => {
    const colors: Record<string, { gradient: string; border: string; bg: string }> = {
      emerald: {
        gradient: "from-emerald-500 to-teal-600",
        border: "border-emerald-500/30",
        bg: "bg-emerald-500/10",
      },
      blue: {
        gradient: "from-blue-500 to-indigo-600",
        border: "border-blue-500/30",
        bg: "bg-blue-500/10",
      },
      purple: {
        gradient: "from-purple-500 to-pink-600",
        border: "border-purple-500/30",
        bg: "bg-purple-500/10",
      },
      orange: {
        gradient: "from-orange-500 to-red-600",
        border: "border-orange-500/30",
        bg: "bg-orange-500/10",
      },
      amber: {
        gradient: "from-amber-500 to-yellow-600",
        border: "border-amber-500/30",
        bg: "bg-amber-500/10",
      },
      cyan: {
        gradient: "from-cyan-500 to-blue-600",
        border: "border-cyan-500/30",
        bg: "bg-cyan-500/10",
      },
    };
    return colors[color] || colors.emerald;
  };

  const getDifficultyBadge = (difficulty: Difficulty) => {
    const config = {
      beginner: { color: "text-emerald-400 bg-emerald-500/20", label: t.lessons.available },
      intermediate: { color: "text-blue-400 bg-blue-500/20", label: t.lessons.inProgress },
      advanced: { color: "text-purple-400 bg-purple-500/20", label: t.lessons.completed },
    };
    return config[difficulty];
  };

  const handleCourseClick = (course: CourseWithProgress) => {
    if (!hasAccess && !course.progress) {
      // Show subscription modal or redirect to subscribe page
      // For now, we'll just show an alert
      return;
    }
    router.push(`/course/${course._id}`);
  };

  const CourseCard = ({ course, locked }: { course: CourseWithProgress; locked: boolean }) => {
    const colorClasses = getColorClasses(course.color);
    const difficultyBadge = getDifficultyBadge(course.difficulty);
    const progressPercent = course.progress 
      ? Math.round((course.progress.lessonsCompleted / course.totalLessons) * 100)
      : 0;

    return (
      <div
        onClick={() => !locked && handleCourseClick(course)}
        className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
          locked
            ? "opacity-75 cursor-not-allowed"
            : "cursor-pointer hover:scale-[1.02] hover:shadow-xl"
        } bg-slate-800/50 border ${colorClasses.border}`}
      >
        {/* Locked Overlay */}
        {locked && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
            <Lock className="w-8 h-8 text-slate-400 mb-2" />
            <p className="text-slate-400 text-sm font-medium">{t.courses.locked}</p>
          </div>
        )}

        {/* Card Content */}
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses.gradient}`}>
              <span className="text-2xl">{course.icon}</span>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyBadge.color}`}>
              {difficultyBadge.label}
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="text-lg font-bold text-white mb-2">{course.name}</h3>
          <p className="text-slate-400 text-sm mb-4 line-clamp-2">{course.description}</p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span>{course.totalLessons} {t.courses.lessons}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{course.estimatedHours}h</span>
            </div>
          </div>

          {/* Concepts Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {course.concepts.slice(0, 3).map((concept, i) => (
              <span
                key={i}
                className="px-2 py-1 rounded-full text-xs bg-slate-700/50 text-slate-300"
              >
                {concept}
              </span>
            ))}
            {course.concepts.length > 3 && (
              <span className="px-2 py-1 rounded-full text-xs bg-slate-700/50 text-slate-400">
                +{course.concepts.length - 3}
              </span>
            )}
          </div>

          {/* Progress or Start Button */}
          {course.progress ? (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Progress</span>
                <span className="text-white font-medium">{progressPercent}%</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${colorClasses.gradient} transition-all duration-500`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          ) : (
            <button
              className={`w-full py-2 rounded-lg font-medium text-white flex items-center justify-center gap-2 transition-all ${
                locked
                  ? "bg-slate-700 cursor-not-allowed"
                  : `bg-gradient-to-r ${colorClasses.gradient} hover:opacity-90`
              }`}
              disabled={locked}
            >
              {locked ? (
                <>
                  <Lock className="w-4 h-4" /> {t.courses.locked}
                </>
              ) : (
                <>
                  {t.courses.start} <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${
              ageTrack === "junior" ? "from-orange-500 to-yellow-500" : "from-blue-500 to-purple-600"
            }`}>
              {ageTrack === "junior" ? (
                <Rocket className="w-6 h-6 text-white" />
              ) : (
                <GraduationCap className="w-6 h-6 text-white" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                {ageTrack === "junior" ? `${t.courses.juniorTrack} (10-13)` : `${t.courses.seniorTrack} (14-18)`}
              </h1>
              <p className="text-slate-400 text-sm">
                {ageTrack === "junior"
                  ? "Fun, gamified coding adventures designed for young learners"
                  : "Professional-focused programming skills for career preparation"}
              </p>
            </div>
          </div>

          {/* Subscription Banner */}
          {!hasAccess && (
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Crown className="w-8 h-8 text-purple-400" />
                <div>
                  <h3 className="text-white font-bold">{t.courses.unlockAll}</h3>
                  <p className="text-slate-300 text-sm">
                    {t.subscribe.unlimitedAccess}
                  </p>
                </div>
              </div>
              <button
                onClick={() => router.push("/subscribe")}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg font-medium flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" /> {t.subscribe.pro}
              </button>
            </div>
          )}
        </div>

        {/* Main Courses Grid */}
        <div className="mb-12">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" />
            Your Courses
          </h2>
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course: CourseWithProgress) => (
                <CourseCard
                  key={course._id}
                  course={course}
                  locked={!hasAccess && !course.progress}
                />
              ))}
            </div>
          ) : (
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-8 text-center">
              <Code className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-white font-bold mb-2">No courses yet</h3>
              <p className="text-slate-400 text-sm">
                Courses for {ageTrack === "junior" ? "junior" : "senior"} track are coming soon!
              </p>
            </div>
          )}
        </div>

        {/* Other Track Preview */}
        {otherTrackCourses.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-slate-400" />
              {ageTrack === "junior" ? t.courses.seniorTrack : t.courses.juniorTrack}
              <span className="text-slate-400 text-sm font-normal">
                ({t.settings.preferences})
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-50">
              {otherTrackCourses.slice(0, 3).map((course: CourseWithProgress) => (
                <CourseCard key={course._id} course={course} locked={true} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
