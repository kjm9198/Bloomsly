"use client";

import React from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  // Logic simplified as Sidebar is now handled globally via GhostSidebar in RootLayout
  // We keep this structure to maintain layout compatibility for existing routes
  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Main Content - Full width */}
      <main className="flex-1 w-full relative z-0">
        {children}
      </main>
    </div>
  );
}
