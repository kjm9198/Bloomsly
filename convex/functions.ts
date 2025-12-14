import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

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
        currentStreak: 0,
        lastActiveDate: Date.now(),
      },
      csTrackProgress: {
        currentLevel: 1,
        totalXP: 0,
        completedLessons: [],
        currentStreak: 0,
        lastActiveDate: Date.now(),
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

// Lesson progress mutations
// Add XP to user's track
export const addXPToTrack = mutation({
  args: {
    userId: v.id("users"),
    track: v.union(v.literal("english"), v.literal("cs")),
    xpAmount: v.number(),
  },
  async handler(ctx, args) {
    const user = await ctx.db.get(args.userId);
    if (!user) {
      throw new Error("User not found");
    }

    const trackKey = args.track === "english" ? "englishTrackProgress" : "csTrackProgress";
    const currentProgress = user[trackKey];
    const newTotalXP = currentProgress.totalXP + args.xpAmount;
    const newLevel = Math.floor(newTotalXP / 1000) + 1;

    await ctx.db.patch(args.userId, {
      [trackKey]: {
        ...currentProgress,
        totalXP: newTotalXP,
        currentLevel: newLevel,
        lastActiveDate: Date.now(),
      },
    });

    return { newTotalXP, newLevel };
  },
});

export const updateLessonProgress = mutation({
  args: {
    userId: v.id("users"),
    lessonId: v.string(),
    track: v.union(v.literal("english"), v.literal("cs")),
    score: v.number(),
    xpEarned: v.number(),
  },
  async handler(ctx, args) {
    const existing = await ctx.db
      .query("lessonProgress")
      .withIndex("by_user_lesson", (q) =>
        q.eq("userId", args.userId).eq("lessonId", args.lessonId)
      )
      .first();

    // Check if this is a first-time completion
    const isFirstCompletion = !existing || existing.status !== "completed";

    if (existing) {
      await ctx.db.patch(existing._id, {
        score: Math.max(existing.score, args.score),
        status: "completed",
        completedAt: Date.now(),
      });
    } else {
      await ctx.db.insert("lessonProgress", {
        userId: args.userId,
        lessonId: args.lessonId,
        track: args.track,
        status: "completed",
        score: args.score,
        xpEarned: args.xpEarned,
        completedAt: Date.now(),
        timeSpent: 0,
      });
    }

    // Award XP only on first completion
    if (isFirstCompletion) {
      const user = await ctx.db.get(args.userId);
      if (user) {
        const trackKey = args.track === "english" ? "englishTrackProgress" : "csTrackProgress";
        const currentProgress = user[trackKey];
        const newTotalXP = currentProgress.totalXP + args.xpEarned;
        const newLevel = Math.floor(newTotalXP / 1000) + 1;

        // Update user's XP and add lesson to completed list
        await ctx.db.patch(args.userId, {
          [trackKey]: {
            ...currentProgress,
            totalXP: newTotalXP,
            currentLevel: newLevel,
            completedLessons: [...currentProgress.completedLessons, args.lessonId],
            lastActiveDate: Date.now(),
          },
        });
      }
    }

    return { isFirstCompletion };
  },
});

// Get lesson progress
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
