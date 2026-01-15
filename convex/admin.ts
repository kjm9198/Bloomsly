import { query, mutation } from "./_generated/server";
import { requireAdmin } from "./auth";
import { v } from "convex/values";

export const getSystemStats = query({
  handler: async (ctx) => {
    try {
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
        error: null,
      };
    } catch (err) {
      console.error("Error fetching system stats:", err);
      // Return safe defaults if there's an error
      return {
        totalStudents: 0,
        activeStudents: 0,
        adminCount: 0,
        error: "Failed to fetch statistics",
      };
    }
  },
});

export const getAllUsers = query({
  handler: async (ctx) => {
    try {
      await requireAdmin(ctx);
      // In production, add pagination!
      return await ctx.db.query("users").order("desc").collect();
    } catch (err) {
      console.error("Error fetching users:", err);
      return [];
    }
  }
});
