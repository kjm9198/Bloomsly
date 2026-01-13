"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useRouter } from "next/navigation";
import { useI18n } from "@/providers/i18n-provider";
import { Id } from "../../../../convex/_generated/dataModel";
import { motion } from "framer-motion";
import {
  Shield,
  Users,
  Search,
  Check,
  Zap,
  ToggleLeft,
  ToggleRight,
  RefreshCw,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  Star,
  Plus,
  Eye,
  Lock,
  Rocket,
  Trophy,
  Ruler,
  Puzzle,
  X,
  Banknote,
  AlertTriangle,
  Download,
  TrendingUp,
} from "lucide-react";

interface UserData {
  _id: Id<"users">;
  email: string;
  displayName: string;
  username: string;
  ageTrack: "junior" | "senior";
  createdAt: number;
  subscription: {
    status: "none" | "active" | "canceled" | "expired" | "past_due";
    currentPeriodEnd?: number;
  };
  adminOverride?: {
    hasAccess: boolean;
    reason: string;
    grantedAt: number;
    expiresAt?: number;
  };
  progress: {
    totalXP: number;
    currentLevel: number;
  };
  hasAccess: boolean;
}

interface Course {
  _id: Id<"courses">;
  name: string;
  description: string;
  icon: string;
  color: string;
  ageTrack: "junior" | "senior";
  difficulty: "beginner" | "intermediate" | "advanced";
  totalLessons: number;
  estimatedHours: number;
  isPublished: boolean;
}

interface Lesson {
  _id: Id<"lessons">;
  title: string;
  description: string;
  type: string;
  order: number;
  isFree?: boolean;
  xpReward: number;
}

export default function AdminPage() {
  const { user, isLoading: userLoading } = useCurrentUser();
  const router = useRouter();
  const { t, locale } = useI18n();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterAccess, setFilterAccess] = useState<"all" | "has-access" | "no-access">("all");
  const [isUpdating, setIsUpdating] = useState<Id<"users"> | null>(null);
  const [showUserManagement, setShowUserManagement] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<Id<"courses"> | null>(null);
  const [trackFilter, setTrackFilter] = useState<"all" | "junior" | "senior">("all");
  const [selectedGameId, setSelectedGameId] = useState<string>("code-playground");
  const [isUpdatingAccess, setIsUpdatingAccess] = useState<Id<"users"> | null>(null);
  const UNITS_CONFIG = [
    { name: "Basic Movement", IconComponent: Rocket },
    { name: "Pattern Recognition", IconComponent: Ruler },
    { name: "Problem Solving", IconComponent: Puzzle },
    { name: "Advanced", IconComponent: Trophy },
  ];

  // Transaction summary state for Legal Monitor
  interface TransactionSummary {
    totalRevenue: number;
    transactionCount: number;
    quarterlyBreakdown: { Q1: number; Q2: number; Q3: number; Q4: number };
    limit: number;
    remaining: number;
    percentUsed: number;
    isNearLimit: boolean;
    isOverLimit: boolean;
    currentQuarter: number;
    year: number;
  }
  
  const [transactionSummary, setTransactionSummary] = useState<TransactionSummary | null>(null);
  const [loadingTransactions, setLoadingTransactions] = useState(true);

  // Fetch transaction summary on mount
  useEffect(() => {
    async function fetchTransactions() {
      try {
        const res = await fetch('/api/admin/transactions');
        if (res.ok) {
          const data = await res.json();
          setTransactionSummary(data);
        }
      } catch (error) {
        console.error('Failed to fetch transaction summary:', error);
      } finally {
        setLoadingTransactions(false);
      }
    }
    fetchTransactions();
  }, []);
  
  // Fetch admin data
  const adminUsers = useQuery(api.subscriptions.adminGetUsers, {});
  const courses = useQuery(api.subscriptions.getCourses, { language: locale });
  const selectedCourseLessons = useQuery(
    api.subscriptions.getCourseLessons,
    selectedCourseId ? { courseId: selectedCourseId, language: locale } : "skip"
  );
  
  // Mutations
  const grantAccessMutation = useMutation(api.subscriptions.adminGrantAccess);
  const revokeAccessMutation = useMutation(api.subscriptions.adminRevokeAccess);
  const setLessonFreeMutation = useMutation(api.subscriptions.adminSetLessonFree);
  // Game access admin queries/mutations
  const gameAdminUsers = useQuery(api.functions.adminGetUsersWithGameAccess, {});
  const grantGameAccess = useMutation(api.functions.adminGrantGameAccess);
  const revokeGameAccess = useMutation(api.functions.adminRevokeGameAccess);
  const grantAllGameAccess = useMutation(api.functions.adminGrantAllGameAccess);
  const revokeAllGameAccess = useMutation(api.functions.adminRevokeAllGameAccess);

  // Redirect non-admins
  if (!userLoading && user?.role !== "admin") {
    router.push("/learn");
    return null;
  }

  if (userLoading || !adminUsers) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500" />
      </div>
    );
  }

  // Filter users
  const filteredUsers = adminUsers.filter((u: UserData) => {
    const matchesSearch = 
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    
    if (filterAccess === "all") return true;
    if (filterAccess === "has-access") return u.hasAccess;
    if (filterAccess === "no-access") return !u.hasAccess;
    
    return true;
  });

  // Filter courses by track
  const filteredCourses = courses?.filter((c: Course) => {
    if (trackFilter === "all") return true;
    return c.ageTrack === trackFilter;
  }) || [];

  // Stats
  const totalUsers = adminUsers.length;
  const usersWithAccess = adminUsers.filter((u: UserData) => u.hasAccess).length;

  // Helpers for game access panel
  const usersForGameAccess = (gameAdminUsers || []).filter((u: any) => u.role !== "admin");
  const hasUnitAccess = (user: any, unitIndex: number): boolean => {
    const access = (user.gameAccess || []).filter((a: any) => a.gameId === selectedGameId);
    const hasAll = access.some((a: any) => a.unitIndex === -1 && (!a.expiresAt || a.expiresAt > Date.now()));
    if (hasAll) return true;
    return access.some((a: any) => a.unitIndex === unitIndex && (!a.expiresAt || a.expiresAt > Date.now()));
  };
  const hasAllUnits = (user: any): boolean => {
    const access = (user.gameAccess || []).filter((a: any) => a.gameId === selectedGameId);
    return access.some((a: any) => a.unitIndex === -1 && (!a.expiresAt || a.expiresAt > Date.now()));
  };
  const toggleUnitAccess = async (userId: Id<"users">, unitIndex: number, currentlyHas: boolean) => {
    setIsUpdatingAccess(userId);
    try {
      if (currentlyHas) {
        await revokeGameAccess({ userId, gameId: selectedGameId, unitIndex });
      } else {
        await grantGameAccess({ userId, gameId: selectedGameId, unitIndex, reason: "Granted by admin" });
      }
    } finally {
      setIsUpdatingAccess(null);
    }
  };
  const toggleAllAccess = async (userId: Id<"users">, currentlyAll: boolean) => {
    setIsUpdatingAccess(userId);
    try {
      if (currentlyAll) {
        await revokeAllGameAccess({ userId, gameId: selectedGameId });
      } else {
        await grantAllGameAccess({ userId, gameId: selectedGameId, reason: "Full access granted" });
      }
    } finally {
      setIsUpdatingAccess(null);
    }
  };

  const handleToggleAccess = async (userId: Id<"users">, currentlyHasAccess: boolean) => {
    setIsUpdating(userId);
    try {
      if (currentlyHasAccess) {
        await revokeAccessMutation({ userId, reason: "Access revoked by admin" });
      } else {
        const oneMonthFromNow = Date.now() + (30 * 24 * 60 * 60 * 1000);
        await grantAccessMutation({ 
          userId, 
          reason: "Access granted by admin (1 month)",
          expiresAt: oneMonthFromNow
        });
      }
    } catch (error) {
      console.error("Failed to toggle access:", error);
    }
    setIsUpdating(null);
  };

  const handleToggleLessonFree = async (lessonId: Id<"lessons">, currentlyFree: boolean) => {
    try {
      await setLessonFreeMutation({ lessonId, isFree: !currentlyFree });
    } catch (error) {
      console.error("Failed to toggle lesson free status:", error);
    }
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string }> = {
      emerald: { bg: "bg-emerald-500/20", border: "border-emerald-500/30", text: "text-emerald-400" },
      blue: { bg: "bg-blue-500/20", border: "border-blue-500/30", text: "text-blue-400" },
      purple: { bg: "bg-purple-500/20", border: "border-purple-500/30", text: "text-purple-400" },
      orange: { bg: "bg-orange-500/20", border: "border-orange-500/30", text: "text-orange-400" },
      amber: { bg: "bg-amber-500/20", border: "border-amber-500/30", text: "text-amber-400" },
      cyan: { bg: "bg-cyan-500/20", border: "border-cyan-500/30", text: "text-cyan-400" },
    };
    return colors[color] || colors.emerald;
  };

  return (
    <div className="min-h-screen bg-slate-900 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-linear-to-br from-purple-500 to-pink-600">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{t.admin.title}</h1>
              <p className="text-slate-400 text-sm">Manage courses and user access</p>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-lg">
              <Users className="w-4 h-4 text-blue-400" />
              <span className="text-white font-medium">{totalUsers}</span>
              <span className="text-slate-400 text-sm">users</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/20 rounded-lg">
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 font-medium">{usersWithAccess}</span>
              <span className="text-emerald-400/70 text-sm">with access</span>
            </div>
          </div>
        </div>

        {/* ============================================ */}
        {/* LEGAL MONITOR - Działalność Nierejestrowana */}
        {/* ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="bg-slate-900/80 border border-white/10 rounded-[2rem] p-6 backdrop-blur-xl overflow-hidden relative">
            {/* Subtle glow effect */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/10 blur-[80px] rounded-full" />
            
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-600/20 border border-purple-500/30">
                  <Banknote className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h2 className="text-lg font-black italic text-white uppercase tracking-tight">
                    Monitor <span className="text-purple-400">Prawny</span>
                  </h2>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    Działalność_Nierejestrowana // Ewidencja_{transactionSummary?.year || 2026}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <a
                  href={`/api/admin/transactions?format=csv&year=${transactionSummary?.year || 2026}`}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold text-slate-400 uppercase hover:border-purple-500/30 hover:text-white transition-all"
                >
                  <Download size={14} /> Export CSV
                </a>
              </div>
            </div>

            {loadingTransactions ? (
              <div className="flex items-center justify-center py-8">
                <RefreshCw className="w-6 h-6 text-purple-400 animate-spin" />
              </div>
            ) : transactionSummary ? (
              <>
                {/* Main Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {/* Total Revenue */}
                  <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                    <p className="text-[9px] font-mono text-slate-500 uppercase mb-1">Przychód Roczny</p>
                    <p className="text-2xl font-black italic text-white">
                      {transactionSummary.totalRevenue.toFixed(2)} <span className="text-sm text-slate-400">PLN</span>
                    </p>
                  </div>
                  
                  {/* Limit */}
                  <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                    <p className="text-[9px] font-mono text-slate-500 uppercase mb-1">Limit Roczny</p>
                    <p className="text-2xl font-black italic text-purple-400">
                      {transactionSummary.limit.toFixed(2)} <span className="text-sm text-slate-400">PLN</span>
                    </p>
                  </div>
                  
                  {/* Remaining */}
                  <div className={`bg-white/5 border rounded-xl p-4 ${
                    transactionSummary.isOverLimit ? 'border-red-500/30' : 
                    transactionSummary.isNearLimit ? 'border-amber-500/30' : 'border-white/5'
                  }`}>
                    <p className="text-[9px] font-mono text-slate-500 uppercase mb-1">Pozostało</p>
                    <p className={`text-2xl font-black italic ${
                      transactionSummary.isOverLimit ? 'text-red-400' : 
                      transactionSummary.isNearLimit ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {transactionSummary.remaining.toFixed(2)} <span className="text-sm text-slate-400">PLN</span>
                    </p>
                  </div>
                  
                  {/* Transaction Count */}
                  <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                    <p className="text-[9px] font-mono text-slate-500 uppercase mb-1">Transakcje</p>
                    <p className="text-2xl font-black italic text-white">
                      {transactionSummary.transactionCount}
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-[10px] font-mono uppercase mb-2">
                    <span className="text-slate-500">Wykorzystanie Limitu</span>
                    <span className={`font-bold ${
                      transactionSummary.isOverLimit ? 'text-red-400' : 
                      transactionSummary.isNearLimit ? 'text-amber-400' : 'text-purple-400'
                    }`}>
                      {transactionSummary.percentUsed.toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(transactionSummary.percentUsed, 100)}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        transactionSummary.isOverLimit ? 'bg-red-500' : 
                        transactionSummary.isNearLimit ? 'bg-amber-500' : 'bg-purple-500'
                      } shadow-lg`}
                      style={{
                        boxShadow: transactionSummary.isOverLimit 
                          ? '0 0 20px rgba(239, 68, 68, 0.5)' 
                          : transactionSummary.isNearLimit 
                            ? '0 0 20px rgba(245, 158, 11, 0.5)'
                            : '0 0 20px rgba(168, 85, 247, 0.5)'
                      }}
                    />
                  </div>
                </div>

                {/* Quarterly Breakdown */}
                <div className="grid grid-cols-4 gap-3">
                  {(['Q1', 'Q2', 'Q3', 'Q4'] as const).map((q, idx) => {
                    const isCurrentQuarter = idx + 1 === transactionSummary.currentQuarter;
                    const amount = transactionSummary.quarterlyBreakdown[q];
                    return (
                      <div 
                        key={q}
                        className={`p-3 rounded-xl border transition-all ${
                          isCurrentQuarter 
                            ? 'bg-purple-600/10 border-purple-500/30' 
                            : 'bg-white/5 border-white/5'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-[10px] font-mono uppercase ${
                            isCurrentQuarter ? 'text-purple-400' : 'text-slate-500'
                          }`}>
                            {q}
                          </span>
                          {isCurrentQuarter && (
                            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                          )}
                        </div>
                        <p className={`text-sm font-black italic ${
                          isCurrentQuarter ? 'text-white' : 'text-slate-400'
                        }`}>
                          {amount.toFixed(0)} <span className="text-[10px] font-normal">PLN</span>
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Warning Banner */}
                {transactionSummary.isOverLimit && (
                  <div className="mt-6 p-4 bg-red-950/30 border border-red-500/30 rounded-xl flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-red-400 uppercase">Przekroczono Limit!</p>
                      <p className="text-[10px] font-mono text-red-400/70">
                        Musisz zarejestrować działalność gospodarczą. Skontaktuj się z księgowym.
                      </p>
                    </div>
                  </div>
                )}
                
                {transactionSummary.isNearLimit && !transactionSummary.isOverLimit && (
                  <div className="mt-6 p-4 bg-amber-950/30 border border-amber-500/30 rounded-xl flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-amber-400 uppercase">Zbliżasz się do limitu</p>
                      <p className="text-[10px] font-mono text-amber-400/70">
                        Pozostało {transactionSummary.remaining.toFixed(2)} PLN. Rozważ rejestrację JDG.
                      </p>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8 text-slate-400">
                <p className="text-sm">Brak danych transakcji</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* ============================================ */}
        {/* COURSES SECTION - Primary Focus */}
        {/* ============================================ */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              Courses
            </h2>
            <div className="flex gap-2">
              {(["all", "junior", "senior"] as const).map((track) => (
                <button
                  key={track}
                  onClick={() => setTrackFilter(track)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    trackFilter === track
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                  }`}
                >
                  {track === "all" ? "All" : track === "junior" ? "🧒 Junior" : "👨‍💻 Senior"}
                </button>
              ))}
            </div>
          </div>

          {/* Courses Grid */}
          {!courses || courses.length === 0 ? (
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-8 text-center">
              <BookOpen className="w-12 h-12 text-slate-500 mx-auto mb-3" />
              <h3 className="text-white font-medium mb-2">No courses yet</h3>
              <p className="text-slate-400 text-sm mb-4">
                Run seedCourses from the Convex Dashboard to create demo courses.
              </p>
              <a
                href="https://dashboard.convex.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Open Convex Dashboard
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCourses.map((course: Course) => {
                const colorClasses = getColorClasses(course.color);
                const isSelected = selectedCourseId === course._id;
                
                return (
                  <GlassCard
                    key={course._id}
                    onClick={() => setSelectedCourseId(isSelected ? null : course._id)}
                    className={`
                      cursor-pointer transition-all
                      ${isSelected 
                        ? `${colorClasses.bg} ${colorClasses.border} ring-2 ring-offset-2 ring-offset-slate-900 ring-emerald-500` 
                        : `hover:${colorClasses.bg} hover:${colorClasses.border}`
                      }
                    `}
                  >
                    <div className="p-4">
                      {/* Course Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{course.icon}</span>
                          <div>
                            <h3 className="text-white font-semibold">{course.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                                course.ageTrack === "junior" 
                                  ? "bg-orange-500/20 text-orange-400"
                                  : "bg-blue-500/20 text-blue-400"
                              }`}>
                                {course.ageTrack === "junior" ? "Junior" : "Senior"}
                              </span>
                              <span className={`px-2 py-0.5 rounded text-xs font-medium ${colorClasses.bg} ${colorClasses.text}`}>
                                {course.difficulty}
                              </span>
                            </div>
                          </div>
                        </div>
                        {course.isPublished ? (
                          <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs font-medium">
                            Live
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-slate-600/50 text-slate-400 rounded text-xs font-medium">
                            Draft
                          </span>
                        )}
                      </div>
                      
                      {/* Course Description */}
                      <p className="text-slate-400 text-sm mb-3 line-clamp-2">{course.description}</p>
                      
                      {/* Course Stats */}
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{course.totalLessons} lessons</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{course.estimatedHours}h</span>
                        </div>
                      </div>
                      
                      {/* Expand indicator */}
                      <div className="flex items-center justify-center mt-3 pt-3 border-t border-slate-700/50">
                        <span className={`text-xs ${colorClasses.text} flex items-center gap-1`}>
                          {isSelected ? (
                            <>Hide lessons <ChevronUp className="w-3 h-3" /></>
                          ) : (
                            <>View lessons <ChevronDown className="w-3 h-3" /></>
                          )}
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          )}
        </div>

        {/* ============================================ */}
        {/* LESSONS PANEL - Shows when course selected */}
        {/* ============================================ */}
        {selectedCourseId && selectedCourseLessons && (
          <GlassCard className="mb-6">
            <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Eye className="w-4 h-4 text-emerald-400" />
                Lessons in this course
              </h3>
              <span className="text-slate-400 text-sm">{selectedCourseLessons.length} lessons</span>
            </div>
            
            <div className="divide-y divide-slate-700/50">
              {selectedCourseLessons.length === 0 ? (
                <div className="p-6 text-center text-slate-400">
                  No lessons in this course yet.
                </div>
              ) : (
                selectedCourseLessons.map((lesson: Lesson, index: number) => (
                  <div key={lesson._id} className="p-4 flex items-center justify-between gap-4 hover:bg-slate-700/20">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-slate-400 text-sm font-medium shrink-0">
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-medium truncate">{lesson.title}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            lesson.type === "quiz" ? "bg-purple-500/20 text-purple-400" :
                            lesson.type === "python_challenge" ? "bg-cyan-500/20 text-cyan-400" :
                            "bg-emerald-500/20 text-emerald-400"
                          }`}>
                            {lesson.type.replace("_", " ")}
                          </span>
                        </div>
                        <p className="text-slate-400 text-sm truncate">{lesson.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Zap className="w-4 h-4" />
                        <span className="text-sm font-medium">{lesson.xpReward}</span>
                      </div>
                      
                      {/* Free/Demo Toggle */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleLessonFree(lesson._id, lesson.isFree || false);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          lesson.isFree 
                            ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30" 
                            : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                        }`}
                      >
                        <Star className={`w-4 h-4 ${lesson.isFree ? "fill-amber-400" : ""}`} />
                        {lesson.isFree ? "Demo" : "Paid"}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </GlassCard>
        )}

        {/* ============================================ */}
        {/* USER MANAGEMENT - Collapsible Section */}
        {/* ============================================ */}
        <GlassCard>
          {/* Collapsible Header */}
          <button
            onClick={() => setShowUserManagement(!showUserManagement)}
            className="w-full p-4 flex items-center justify-between hover:bg-slate-700/20 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-white font-semibold">User Access Management</span>
              <span className="px-2 py-0.5 bg-slate-700 text-slate-300 rounded text-sm">
                {usersWithAccess}/{totalUsers} with access
              </span>
            </div>
            {showUserManagement ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>
          
          {/* Collapsible Content */}
          {showUserManagement && (
            <>
              {/* Search & Filter */}
              <div className="p-4 border-t border-slate-700/50 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="flex gap-2">
                  {(["all", "has-access", "no-access"] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setFilterAccess(filter)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
                        filterAccess === filter
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                      }`}
                    >
                      {filter === "all" ? "All" : filter === "has-access" ? <><Check className="w-4 h-4" /> Access</> : <><X className="w-4 h-4" /> No Access</>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Users List - Compact */}
              <div className="max-h-96 overflow-y-auto">
                {filteredUsers.length === 0 ? (
                  <div className="p-6 text-center text-slate-400">
                    No users found.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-700/50">
                    {filteredUsers.map((u: UserData) => (
                      <div key={u._id} className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-700/20">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-linear-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                            {u.displayName[0]?.toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-white text-sm font-medium truncate">{u.displayName}</p>
                            <p className="text-slate-400 text-xs truncate">{u.email}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 shrink-0">
                          {u.hasAccess && u.adminOverride?.expiresAt && (
                            <span className="text-xs text-slate-500 hidden sm:inline">
                              {new Date(u.adminOverride.expiresAt).toLocaleDateString()}
                            </span>
                          )}
                          <button
                            onClick={() => handleToggleAccess(u._id, u.hasAccess)}
                            disabled={isUpdating === u._id}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                              u.hasAccess
                                ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                                : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                            } ${isUpdating === u._id ? "opacity-50" : ""}`}
                          >
                            {isUpdating === u._id ? (
                              <RefreshCw className="w-4 h-4 animate-spin" />
                            ) : u.hasAccess ? (
                              <ToggleRight className="w-4 h-4" />
                            ) : (
                              <ToggleLeft className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </GlassCard>

        {/* ============================================ */}
        {/* GAME ACCESS MANAGEMENT */}
        {/* ============================================ */}
        <GlassCard className="mt-6">
          <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              Game Access Management
            </h3>
            <div className="flex items-center gap-2">
              <label className="text-slate-400 text-sm">Game:</label>
              <select
                value={selectedGameId}
                onChange={(e) => setSelectedGameId(e.target.value)}
                className="bg-slate-700 text-white text-sm rounded-lg px-2 py-1 border border-slate-600"
              >
                <option value="code-playground">Code Playground</option>
                <option value="pattern-master">Pattern Master</option>
              </select>
            </div>
          </div>
          {!gameAdminUsers || gameAdminUsers.length === 0 ? (
            <div className="p-6 text-center text-slate-400">No users found.</div>
          ) : (
            <div className="p-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
              {usersForGameAccess.map((u: any) => {
                const allUnits = hasAllUnits(u);
                return (
                  <div key={u._id} className="rounded-xl border border-slate-700/50 p-4 bg-slate-800/30">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                          {u.displayName?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{u.displayName}</p>
                          <p className="text-slate-400 text-xs">{u.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleAllAccess(u._id, allUnits)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          allUnits ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-700 text-slate-300"
                        }`}
                      >
                        {allUnits ? "Full Access" : "Grant All"}
                      </button>
                    </div>
                    {/* Unit toggles - hidden when 'pattern-master' selected (no units) */}
                    {selectedGameId === "code-playground" && (
                      <div className="grid grid-cols-4 gap-2">
                        {UNITS_CONFIG.map((unit, idx) => {
                          const has = hasUnitAccess(u, idx) || allUnits;
                          return (
                            <button
                              key={idx}
                              onClick={() => toggleUnitAccess(u._id, idx, has)}
                              disabled={Boolean(isUpdatingAccess) || allUnits}
                              className={`flex flex-col items-center gap-1 p-3 rounded-xl text-xs transition-all ${
                                has ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-700/50 text-slate-300 hover:bg-slate-600"
                              } ${Boolean(isUpdatingAccess) || allUnits ? "opacity-50" : ""}`}
                            >
                              <unit.IconComponent className="w-5 h-5" />
                              <span className="font-medium truncate w-full text-center">{unit.name}</span>
                              {has ? <Check className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

function GlassCard({ children, className = '', onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return (
    <motion.div
      onClick={onClick}
      className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
