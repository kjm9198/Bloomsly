'use client';

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import React from 'react';

export const AdminGuard = ({ children }: { children: React.ReactNode }) => {
  const user = useQuery(api.functions.getCurrentUser);

  // 1. While loading, show a subtle "scanning" animation matching the theme
  if (user === undefined) {
    return (
      <div className="h-screen w-full bg-[#020617] flex items-center justify-center">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-t-2 border-indigo-500 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-r-2 border-purple-500 animate-spin flex items-center justify-center"></div>
        </div>
      </div>
    );
  }

  // 2. If not an admin, show a 404. Do NOT say "Access Denied" 
  // (that confirms the page exists).
  if (!user || user.role !== "admin") {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-[#020617] text-slate-500 font-mono gap-4">
        <h1 className="text-4xl font-bold text-slate-700">404</h1>
        <p className="text-sm tracking-widest uppercase">System Error: Path not found.</p>
      </div>
    );
  }

  // 3. If admin, show the page
  return <>{children}</>;
};
