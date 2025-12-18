import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================
// XP & LEVELING SYSTEM
// ============================================

// XP rewards configuration
const XP_REWARDS = {
  THEORY_LESSON: 50,      // Complete a theory lesson
  EXERCISE_LESSON: 50,    // Complete an exercise lesson
  PRACTICE_QUIZ: 25,      // Complete a practice quiz
  FINAL_QUIZ: 100,        // Complete class final quiz
  PERFECT_BONUS: 20,      // 95%+ on any quiz
  FIRST_TIME_BONUS: 10,   // First time completing a lesson
};

// Calculate level from total XP (progressive curve)
// Level 1: 0 XP, Level 2: 100 XP, Level 3: 250 XP, Level 4: 450 XP...
// Formula: XP_needed = 50 * level * (level + 1) / 2
function calculateLevel(totalXP: number): number {
  let level = 1;
  let xpNeeded = 0;
  while (xpNeeded <= totalXP) {
    level++;
    xpNeeded = 50 * level * (level + 1) / 2;
  }
  return level - 1;
}

// Get XP needed for next level
function xpForLevel(level: number): number {
  return 50 * level * (level + 1) / 2;
}

// Calculate stars from quiz score
// 60-79% = 1 star, 80-94% = 2 stars, 95-100% = 3 stars
function calculateStars(score: number): number {
  if (score >= 95) return 3;
  if (score >= 80) return 2;
  if (score >= 60) return 1;
  return 0;
}

// User mutations
export const createOrUpdateUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    username: v.string(),
    displayName: v.string(),
    role: v.union(v.literal("student"), v.literal("teacher")),
    avatar: v.optional(v.string()),
  },
  async handler(ctx, args) {
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (existingUser) {
      await ctx.db.patch(existingUser._id, {
        displayName: args.displayName,
        avatar: args.avatar,
        email: args.email,
      });
      return existingUser._id;
    }

    return await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      username: args.username,
      displayName: args.displayName,
      role: args.role,
      avatar: args.avatar,
      createdAt: Date.now(),
      englishTrackProgress: {
        currentLevel: 1,
        totalXP: 0,
        completedLessons: [],
        completedClasses: [],
        currentStreak: 0,
        lastActiveDate: Date.now(),
      },
      csTrackProgress: {
        currentLevel: 1,
        totalXP: 0,
        completedLessons: [],
        completedClasses: [],
        currentStreak: 0,
        lastActiveDate: Date.now(),
      },
      dailyActivity: {
        date: new Date().toISOString().split('T')[0],
        lessonsCompleted: 0,
        xpEarned: 0,
      },
      achievements: [],
      dojoClasses: [],
    });
  },
});

// User queries
export const getUserByClerkId = query({
  args: { clerkId: v.string() },
  async handler(ctx, args) {
    return await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .first();
  },
});

export const getUserById = query({
  args: { userId: v.id("users") },
  async handler(ctx, args) {
    return await ctx.db.get(args.userId);
  },
});

// ============================================
// CLASS PROGRESS
// ============================================

export const getClassProgress = query({
  args: {
    userId: v.id("users"),
    track: v.union(v.literal("english"), v.literal("cs")),
  },
  async handler(ctx, args) {
    return await ctx.db
      .query("classProgress")
      .withIndex("by_user_track", (q) =>
        q.eq("userId", args.userId).eq("track", args.track)
      )
      .collect();
  },
});

export const getSingleClassProgress = query({
  args: {
    userId: v.id("users"),
    classId: v.string(),
  },
  async handler(ctx, args) {
    return await ctx.db
      .query("classProgress")
      .withIndex("by_user_class", (q) =>
        q.eq("userId", args.userId).eq("classId", args.classId)
      )
      .first();
  },
});

// Initialize or get class progress
export const initializeClassProgress = mutation({
  args: {
    userId: v.id("users"),
    classId: v.string(),
    track: v.union(v.literal("english"), v.literal("cs")),
    totalLessons: v.number(),
    isFirstClass: v.boolean(),
  },
  async handler(ctx, args) {
    const existing = await ctx.db
      .query("classProgress")
      .withIndex("by_user_class", (q) =>
        q.eq("userId", args.userId).eq("classId", args.classId)
      )
      .first();

    if (existing) return existing._id;

    return await ctx.db.insert("classProgress", {
      userId: args.userId,
      classId: args.classId,
      track: args.track,
      status: args.isFirstClass ? "available" : "locked",
      lessonsCompleted: 0,
      totalLessons: args.totalLessons,
      averageQuizScore: 0,
      starsEarned: 0,
      totalXPEarned: 0,
      startedAt: undefined,
      completedAt: undefined,
    });
  },
});

// ============================================
// LESSON PROGRESS & XP AWARDS
// ============================================

export const getLessonProgress = query({
  args: {
    userId: v.id("users"),
    track: v.union(v.literal("english"), v.literal("cs")),
  },
  async handler(ctx, args) {
    return await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_track", (q) =>
        q.eq("userId", args.userId).eq("track", args.track)
      )
      .collect();
  },
});

export const getSingleLessonProgress = query({
  args: {
    userId: v.id("users"),
    lessonId: v.string(),
  },
  async handler(ctx, args) {
    return await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", (q) =>
        q.eq("userId", args.userId).eq("lessonId", args.lessonId)
      )
      .first();
  },
});

export const getLessonsForClass = query({
  args: {
    userId: v.id("users"),
    classId: v.string(),
  },
  async handler(ctx, args) {
    return await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_class", (q) =>
        q.eq("userId", args.userId).eq("classId", args.classId)
      )
      .collect();
  },
});

// Complete a lesson and award XP
export const completeLesson = mutation({
  args: {
    userId: v.id("users"),
    lessonId: v.string(),
    classId: v.string(),
    track: v.union(v.literal("english"), v.literal("cs")),
    lessonType: v.union(v.literal("theory"), v.literal("exercise"), v.literal("quiz")),
    score: v.number(), // 0-100
    timeSpent: v.number(), // in seconds
  },
  async handler(ctx, args) {
    const user = await ctx.db.get(args.userId);
    if (!user) throw new Error("User not found");

    // Check if already completed
    const existing = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", (q) =>
        q.eq("userId", args.userId).eq("lessonId", args.lessonId)
      )
      .first();

    const isFirstCompletion = !existing || existing.status !== "completed";
    
    // Calculate XP reward
    let xpReward = 0;
    if (isFirstCompletion) {
      // Base XP based on lesson type
      if (args.lessonType === "theory" || args.lessonType === "exercise") {
        xpReward = XP_REWARDS.THEORY_LESSON;
      } else if (args.lessonType === "quiz") {
        // Check if this is a final quiz (ends with '-quiz' or is last lesson)
        xpReward = args.lessonId.includes("final") 
          ? XP_REWARDS.FINAL_QUIZ 
          : XP_REWARDS.PRACTICE_QUIZ;
      }
      
      // Perfect score bonus for quizzes
      if (args.lessonType === "quiz" && args.score >= 95) {
        xpReward += XP_REWARDS.PERFECT_BONUS;
      }
      
      // First time bonus
      xpReward += XP_REWARDS.FIRST_TIME_BONUS;
    }

    // Update or create lesson progress
    if (existing) {
      await ctx.db.patch(existing._id, {
        status: "completed",
        score: Math.max(existing.score, args.score),
        xpEarned: existing.xpEarned + xpReward,
        attempts: existing.attempts + 1,
        completedAt: Date.now(),
        timeSpent: existing.timeSpent + args.timeSpent,
      });
    } else {
      await ctx.db.insert("lessonProgress", {
        userId: args.userId,
        lessonId: args.lessonId,
        classId: args.classId,
        track: args.track,
        lessonType: args.lessonType,
        status: "completed",
        score: args.score,
        xpEarned: xpReward,
        attempts: 1,
        completedAt: Date.now(),
        timeSpent: args.timeSpent,
      });
    }

    // Update user's track progress
    if (isFirstCompletion && xpReward > 0) {
      const trackKey = args.track === "english" ? "englishTrackProgress" : "csTrackProgress";
      const currentProgress = user[trackKey];
      const newTotalXP = currentProgress.totalXP + xpReward;
      const newLevel = calculateLevel(newTotalXP);
      
      // Update streak
      const today = new Date().toISOString().split('T')[0];
      const lastActive = new Date(currentProgress.lastActiveDate).toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      
      let newStreak = currentProgress.currentStreak;
      if (lastActive === yesterday) {
        newStreak += 1; // Continue streak
      } else if (lastActive !== today) {
        newStreak = 1; // Start new streak
      }
      // If lastActive is today, keep current streak

      await ctx.db.patch(args.userId, {
        [trackKey]: {
          ...currentProgress,
          totalXP: newTotalXP,
          currentLevel: newLevel,
          completedLessons: [...new Set([...currentProgress.completedLessons, args.lessonId])],
          currentStreak: newStreak,
          lastActiveDate: Date.now(),
        },
        dailyActivity: {
          date: today,
          lessonsCompleted: (user.dailyActivity?.date === today ? user.dailyActivity.lessonsCompleted : 0) + 1,
          xpEarned: (user.dailyActivity?.date === today ? user.dailyActivity.xpEarned : 0) + xpReward,
        },
      });

      // Update class progress
      const classProgress = await ctx.db
        .query("classProgress")
        .withIndex("by_user_class", (q) =>
          q.eq("userId", args.userId).eq("classId", args.classId)
        )
        .first();

      if (classProgress) {
        const newLessonsCompleted = classProgress.lessonsCompleted + 1;
        const isClassComplete = newLessonsCompleted >= classProgress.totalLessons;
        
        // Recalculate average quiz score if this was a quiz
        let newAvgScore = classProgress.averageQuizScore;
        if (args.lessonType === "quiz") {
          // Get all quiz scores for this class
          const allLessons = await ctx.db
            .query("lessonProgress")
            .withIndex("by_user_class", (q) =>
              q.eq("userId", args.userId).eq("classId", args.classId)
            )
            .collect();
          
          const quizScores = allLessons
            .filter(l => l.lessonType === "quiz" && l.status === "completed")
            .map(l => l.score);
          
          if (quizScores.length > 0) {
            newAvgScore = quizScores.reduce((a, b) => a + b, 0) / quizScores.length;
          }
        }

        await ctx.db.patch(classProgress._id, {
          lessonsCompleted: newLessonsCompleted,
          status: isClassComplete ? "completed" : "in_progress",
          averageQuizScore: newAvgScore,
          starsEarned: calculateStars(newAvgScore),
          totalXPEarned: classProgress.totalXPEarned + xpReward,
          completedAt: isClassComplete ? Date.now() : undefined,
          startedAt: classProgress.startedAt || Date.now(),
        });

        // If class completed, unlock next class
        if (isClassComplete) {
          // Add to user's completed classes
          const trackProgress = user[trackKey];
          await ctx.db.patch(args.userId, {
            [trackKey]: {
              ...trackProgress,
              totalXP: newTotalXP,
              currentLevel: newLevel,
              completedClasses: [...new Set([...trackProgress.completedClasses, args.classId])],
              completedLessons: [...new Set([...trackProgress.completedLessons, args.lessonId])],
              currentStreak: newStreak,
              lastActiveDate: Date.now(),
            },
          });

          // Unlock next class
          const classNum = parseInt(args.classId.split('-')[1]);
          const nextClassId = `${args.track === 'english' ? 'eng' : 'cs'}-${classNum + 1}`;
          
          const nextClassProgress = await ctx.db
            .query("classProgress")
            .withIndex("by_user_class", (q) =>
              q.eq("userId", args.userId).eq("classId", nextClassId)
            )
            .first();

          if (nextClassProgress && nextClassProgress.status === "locked") {
            await ctx.db.patch(nextClassProgress._id, {
              status: "available",
            });
          }
        }
      }
    }

    return {
      xpEarned: xpReward,
      isFirstCompletion,
      newLevel: calculateLevel(user[args.track === "english" ? "englishTrackProgress" : "csTrackProgress"].totalXP + xpReward),
    };
  },
});

// Start a lesson (mark as in_progress)
export const startLesson = mutation({
  args: {
    userId: v.id("users"),
    lessonId: v.string(),
    classId: v.string(),
    track: v.union(v.literal("english"), v.literal("cs")),
    lessonType: v.union(v.literal("theory"), v.literal("exercise"), v.literal("quiz")),
  },
  async handler(ctx, args) {
    const existing = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", (q) =>
        q.eq("userId", args.userId).eq("lessonId", args.lessonId)
      )
      .first();

    if (existing) {
      if (existing.status !== "completed") {
        await ctx.db.patch(existing._id, { status: "in_progress" });
      }
      return existing._id;
    }

    return await ctx.db.insert("lessonProgress", {
      userId: args.userId,
      lessonId: args.lessonId,
      classId: args.classId,
      track: args.track,
      lessonType: args.lessonType,
      status: "in_progress",
      score: 0,
      xpEarned: 0,
      attempts: 0,
      timeSpent: 0,
    });
  },
});

// ============================================
// QUIZ TRACKING
// ============================================

export const saveQuizAnswer = mutation({
  args: {
    userId: v.id("users"),
    lessonId: v.string(),
    questionId: v.string(),
    userAnswer: v.string(),
    correctAnswer: v.string(),
    isCorrect: v.boolean(),
    attemptNumber: v.number(),
  },
  async handler(ctx, args) {
    return await ctx.db.insert("quizAnswers", {
      userId: args.userId,
      lessonId: args.lessonId,
      questionId: args.questionId,
      userAnswer: args.userAnswer,
      correctAnswer: args.correctAnswer,
      isCorrect: args.isCorrect,
      attemptNumber: args.attemptNumber,
      answeredAt: Date.now(),
    });
  },
});

export const getQuizAnswers = query({
  args: {
    userId: v.id("users"),
    lessonId: v.string(),
  },
  async handler(ctx, args) {
    return await ctx.db
      .query("quizAnswers")
      .withIndex("by_user_lesson", (q) =>
        q.eq("userId", args.userId).eq("lessonId", args.lessonId)
      )
      .collect();
  },
});

// ============================================
// USER STATS
// ============================================

export const getUserStats = query({
  args: { userId: v.id("users") },
  async handler(ctx, args) {
    const user = await ctx.db.get(args.userId);
    if (!user) return null;

    const englishProgress = user.englishTrackProgress;
    const csProgress = user.csTrackProgress;

    return {
      english: {
        level: englishProgress.currentLevel,
        totalXP: englishProgress.totalXP,
        xpToNextLevel: xpForLevel(englishProgress.currentLevel + 1) - englishProgress.totalXP,
        completedLessons: englishProgress.completedLessons.length,
        completedClasses: englishProgress.completedClasses.length,
        streak: englishProgress.currentStreak,
      },
      cs: {
        level: csProgress.currentLevel,
        totalXP: csProgress.totalXP,
        xpToNextLevel: xpForLevel(csProgress.currentLevel + 1) - csProgress.totalXP,
        completedLessons: csProgress.completedLessons.length,
        completedClasses: csProgress.completedClasses.length,
        streak: csProgress.currentStreak,
      },
      dailyActivity: user.dailyActivity,
      achievements: user.achievements,
    };
  },
});

// Dojo Classes
export const createDojoClass = mutation({
  args: {
    teacherId: v.id("users"),
    name: v.string(),
    color: v.string(),
    icon: v.string(),
  },
  async handler(ctx, args) {
    const classCode = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();

    return await ctx.db.insert("dojoClasses", {
      name: args.name,
      classCode: classCode,
      teacherId: args.teacherId,
      color: args.color,
      icon: args.icon,
      studentIds: [],
      createdAt: Date.now(),
    });
  },
});

export const joinDojoClass = mutation({
  args: {
    classCode: v.string(),
    studentId: v.id("users"),
  },
  async handler(ctx, args) {
    const dojoClass = await ctx.db
      .query("dojoClasses")
      .withIndex("by_classCode", (q) => q.eq("classCode", args.classCode))
      .first();

    if (!dojoClass) {
      throw new Error("Class not found");
    }

    if (dojoClass.studentIds.includes(args.studentId)) {
      return dojoClass._id;
    }

    await ctx.db.patch(dojoClass._id, {
      studentIds: [...dojoClass.studentIds, args.studentId],
    });

    const student = await ctx.db.get(args.studentId);
    if (student) {
      await ctx.db.patch(args.studentId, {
        dojoClasses: [...student.dojoClasses, dojoClass._id],
      });
    }

    return dojoClass._id;
  },
});

export const getClassByCode = query({
  args: { classCode: v.string() },
  async handler(ctx, args) {
    return await ctx.db
      .query("dojoClasses")
      .withIndex("by_classCode", (q) => q.eq("classCode", args.classCode))
      .first();
  },
});

export const getTeacherClasses = query({
  args: { teacherId: v.id("users") },
  async handler(ctx, args) {
    return await ctx.db
      .query("dojoClasses")
      .withIndex("by_teacherId", (q) => q.eq("teacherId", args.teacherId))
      .collect();
  },
});

export const getStudentDojoClasses = query({
  args: { studentId: v.id("users") },
  async handler(ctx, args) {
    const student = await ctx.db.get(args.studentId);
    if (!student || !student.dojoClasses.length) {
      return [];
    }

    // Fetch all enrolled classes
    const classes = await Promise.all(
      student.dojoClasses.map(classId => ctx.db.get(classId))
    );

    return classes.filter(c => c !== null);
  },
});

// Class Points
export const awardClassPoints = mutation({
  args: {
    classId: v.id("dojoClasses"),
    studentId: v.id("users"),
    points: v.number(),
    awardedBy: v.id("users"),
    reason: v.optional(v.string()),
  },
  async handler(ctx, args) {
    const existing = await ctx.db
      .query("classPoints")
      .withIndex("by_class_student", (q) =>
        q.eq("classId", args.classId).eq("studentId", args.studentId)
      )
      .first();

    if (existing) {
      return await ctx.db.patch(existing._id, {
        points: existing.points + args.points,
        awardedAt: Date.now(),
      });
    }

    return await ctx.db.insert("classPoints", {
      classId: args.classId,
      studentId: args.studentId,
      points: args.points,
      awardedBy: args.awardedBy,
      reason: args.reason,
      awardedAt: Date.now(),
    });
  },
});

export const getClassLeaderboard = query({
  args: { classId: v.id("dojoClasses") },
  async handler(ctx, args) {
    const points = await ctx.db
      .query("classPoints")
      .withIndex("by_classId", (q) => q.eq("classId", args.classId))
      .collect();

    // Group by student and sum points
    const studentPoints: Record<string, { studentId: string; points: number }> = {};
    for (const point of points) {
      const studentIdStr = point.studentId.toString();
      if (!studentPoints[studentIdStr]) {
        studentPoints[studentIdStr] = {
          studentId: studentIdStr,
          points: 0,
        };
      }
      studentPoints[studentIdStr].points += point.points;
    }

    return Object.values(studentPoints).sort((a, b) => b.points - a.points);
  },
});
