import { query, mutation } from "./_generated/server";
import { requireAdmin } from "./auth";
import { v } from "convex/values";

export const getSystemStats = query({
  handler: async (ctx) => {
    // This helper enforces the security check
    await requireAdmin(ctx);

    const students = await ctx.db.query("users").collect();
    
    // In a real app, you might want to optimize these counts with internal mutations or scheduled jobs
    // if the table grows huge. For now, this is fine.
    const totalStudents = students.length;
    const activeStudents = students.filter(s => s.role === "student").length; // Minimal filter example
    const adminCount = students.filter(s => s.role === "admin").length;

    return {
      totalStudents,
      activeStudents,
      adminCount,
    };
  },
});

export const getAllUsers = query({
  handler: async (ctx) => {
    await requireAdmin(ctx);
    // In production, add pagination!
    return await ctx.db.query("users").order("desc").collect();
  }
});
