'use client';

import React from "react";
import { motion } from "framer-motion";
import { Edit2, Trash2, User, Shield, Terminal } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";

// Fallback mock data if DB is empty for demo purposes
const mockUsers = [
  { _id: '1', displayName: "Jan Kowalski", email: "jan@example.com", ageTrack: "junior", progress: 85, subscription: { status: "active" }, role: "student" },
  { _id: '2', displayName: "An Nguyen", email: "an@sproutly.pl", ageTrack: "senior", progress: 40, subscription: { status: "none" }, role: "student" },
  { _id: '3', displayName: "Kasia Smith", email: "kasia@dev.io", ageTrack: "senior", progress: 12, subscription: { status: "active" }, role: "admin" },
];

export const UserTable = () => {
    // Attempt to fetch real users
    const users = useQuery(api.admin.getAllUsers);
    
    // Use mocks if loading or if we want to visualize the layout before data exists
    // For this "demo", if users is undefined (loading), we can show a loader or just wait.
    // If users is empty list, we might want to show that too.
    // Let's rely on real data if available, or empty list.
    const displayUsers = users || [];

  return (
    <div className="w-full">
        {/* The Glassmorphic Table */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/5 text-slate-400 uppercase text-xs tracking-widest">
              <tr>
                <th className="p-4 font-semibold">Student</th>
                <th className="p-4 font-semibold">Track</th>
                <th className="p-4 font-semibold">Role</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-slate-200">
              {displayUsers.length === 0 && users !== undefined && (
                  <tr><td colSpan={5} className="p-8 text-center text-slate-500">No users found.</td></tr>
              )}
               {users === undefined && (
                  <tr><td colSpan={5} className="p-8 text-center text-slate-500">Loading neural database...</td></tr>
              )}
              {displayUsers.map((user: any) => (
                <motion.tr 
                  key={user._id}
                  whileHover={{ backgroundColor: "rgba(99, 102, 241, 0.05)" }}
                  className="border-t border-white/5 group transition-colors"
                >
                  <td className="p-4 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${user.role === 'admin' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' : 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30'}`}>
                      {user.role === 'admin' ? <Shield size={20} /> : <User size={20} />}
                    </div>
                    <div>
                      <div className="font-medium text-white">{user.displayName || user.username || "Unknown"}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        user.ageTrack === 'senior' 
                        ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' 
                        : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                    }`}>
                      {user.ageTrack || 'N/A'}
                    </span>
                  </td>
                  <td className="p-4">
                     <div className="flex items-center gap-2">
                         <span className="text-sm font-mono text-slate-400 capitalize">{user.role}</span>
                     </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                        {/* We don't have real "active" status in provided schema, guessing based on sub or existence */}
                      <div className={`w-2 h-2 rounded-full ${user.subscription?.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`} />
                      <span className="text-sm capitalize">{user.subscription?.status || 'Active'}</span>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-all" title="Edit User">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-400 transition-all" title="Ban User">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
};
