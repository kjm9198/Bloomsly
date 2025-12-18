import { internalMutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Internal mutation used by Clerk webhook
 * Creates or updates a user in the database
 */
export const createOrUpdateUserInternal = internalMutation({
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
      achievements: [],
      dojoClasses: [],
    });
  },
});
