import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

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
      currentStreak: v.number(),
      lastActiveDate: v.number(),
    }),
    
    // CS track progress
    csTrackProgress: v.object({
      currentLevel: v.number(),
      totalXP: v.number(),
      completedLessons: v.array(v.string()),
      currentStreak: v.number(),
      lastActiveDate: v.number(),
    }),
    
    achievements: v.array(v.string()),
    dojoClasses: v.array(v.id("dojoClasses")),
  })
    .index("by_clerkId", ["clerkId"])
    .index("by_email", ["email"]),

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

  lessonProgress: defineTable({
    userId: v.id("users"),
    lessonId: v.string(),
    track: v.union(v.literal("english"), v.literal("cs")),
    status: v.union(
      v.literal("locked"),
      v.literal("available"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    score: v.number(),
    xpEarned: v.number(),
    completedAt: v.optional(v.number()),
    timeSpent: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_user_track", ["userId", "track"])
    .index("by_user_lesson", ["userId", "lessonId"]),

  exercises: defineTable({
    lessonId: v.string(),
    track: v.union(v.literal("english"), v.literal("cs")),
    type: v.string(),
    title: v.string(),
    description: v.string(),
    content: v.object({
      question: v.string(),
      context: v.optional(v.string()),
      options: v.optional(v.array(v.string())),
      correctAnswer: v.optional(v.union(v.string(), v.array(v.string()))),
      codeSnippet: v.optional(v.string()),
    }),
    hints: v.array(v.string()),
    difficulty: v.string(),
    aiGenerated: v.boolean(),
    order: v.number(),
    createdAt: v.number(),
  })
    .index("by_lessonId", ["lessonId"])
    .index("by_track", ["track"]),

  exerciseResults: defineTable({
    userId: v.id("users"),
    exerciseId: v.id("exercises"),
    lessonId: v.string(),
    track: v.union(v.literal("english"), v.literal("cs")),
    userAnswer: v.string(),
    isCorrect: v.boolean(),
    score: v.number(),
    completedAt: v.number(),
    timeSpent: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_exerciseId", ["exerciseId"])
    .index("by_user_lesson", ["userId", "lessonId"]),
});
