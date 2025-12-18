import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

// XP thresholds for leveling (progressive curve)
// Level 1: 0 XP, Level 2: 100 XP, Level 3: 250 XP, etc.
// Formula: XP_needed = 100 + (50 * (level - 1) * level) / 2

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    username: v.string(),
    displayName: v.string(),
    role: v.union(v.literal("student"), v.literal("teacher")),
    avatar: v.optional(v.string()),
    createdAt: v.number(),
    
    // English track progress
    englishTrackProgress: v.object({
      currentLevel: v.number(),
      totalXP: v.number(),
      completedLessons: v.array(v.string()),
      completedClasses: v.array(v.string()),
      currentStreak: v.number(),
      lastActiveDate: v.number(),
    }),
    
    // CS track progress
    csTrackProgress: v.object({
      currentLevel: v.number(),
      totalXP: v.number(),
      completedLessons: v.array(v.string()),
      completedClasses: v.array(v.string()),
      currentStreak: v.number(),
      lastActiveDate: v.number(),
    }),
    
    // Daily activity tracking
    dailyActivity: v.optional(v.object({
      date: v.string(), // YYYY-MM-DD format
      lessonsCompleted: v.number(),
      xpEarned: v.number(),
    })),
    
    achievements: v.array(v.string()),
    dojoClasses: v.array(v.id("dojoClasses")),
  })
    .index("by_clerkId", ["clerkId"])
    .index("by_email", ["email"]),

  // Track progress per class (separate from lessons)
  classProgress: defineTable({
    userId: v.id("users"),
    classId: v.string(), // e.g., "eng-1", "cs-1"
    track: v.union(v.literal("english"), v.literal("cs")),
    status: v.union(
      v.literal("locked"),
      v.literal("available"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    lessonsCompleted: v.number(),
    totalLessons: v.number(),
    averageQuizScore: v.number(), // 0-100
    starsEarned: v.number(), // 0-3 based on quiz scores
    totalXPEarned: v.number(),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
  })
    .index("by_userId", ["userId"])
    .index("by_user_track", ["userId", "track"])
    .index("by_user_class", ["userId", "classId"]),

  // Individual lesson progress  
  lessonProgress: defineTable({
    userId: v.id("users"),
    lessonId: v.string(), // e.g., "eng-1-1"
    classId: v.string(), // e.g., "eng-1"
    track: v.union(v.literal("english"), v.literal("cs")),
    lessonType: v.union(v.literal("theory"), v.literal("exercise"), v.literal("quiz")),
    status: v.union(
      v.literal("locked"),
      v.literal("available"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    score: v.number(), // 0-100 for quizzes, 100 for completed theory/exercises
    xpEarned: v.number(),
    attempts: v.number(), // Number of attempts (for quizzes)
    completedAt: v.optional(v.number()),
    timeSpent: v.number(), // In seconds
  })
    .index("by_userId", ["userId"])
    .index("by_user_track", ["userId", "track"])
    .index("by_user_lesson", ["userId", "lessonId"])
    .index("by_user_class", ["userId", "classId"]),

  // Quiz answers for detailed tracking
  quizAnswers: defineTable({
    userId: v.id("users"),
    lessonId: v.string(),
    questionId: v.string(),
    userAnswer: v.string(),
    correctAnswer: v.string(),
    isCorrect: v.boolean(),
    attemptNumber: v.number(),
    answeredAt: v.number(),
  })
    .index("by_user_lesson", ["userId", "lessonId"])
    .index("by_userId", ["userId"]),

  dojoClasses: defineTable({
    name: v.string(),
    classCode: v.string(),
    teacherId: v.id("users"),
    color: v.string(),
    icon: v.string(),
    studentIds: v.array(v.id("users")),
    createdAt: v.number(),
  })
    .index("by_classCode", ["classCode"])
    .index("by_teacherId", ["teacherId"]),

  classPoints: defineTable({
    classId: v.id("dojoClasses"),
    studentId: v.id("users"),
    points: v.number(),
    awardedBy: v.id("users"),
    reason: v.optional(v.string()),
    awardedAt: v.number(),
  })
    .index("by_classId", ["classId"])
    .index("by_studentId", ["studentId"])
    .index("by_class_student", ["classId", "studentId"]),
});
