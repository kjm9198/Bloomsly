"use client";

import React from "react";
import { UnifiedSidebar } from "./unified-sidebar";
import { useSidebar } from "@/providers/sidebar-provider";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isCollapsed } = useSidebar();

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - fixed position */}
      <UnifiedSidebar />
      
      {/* Main Content - adjusts margin based on sidebar state */}
      <main 
        className="flex-1 overflow-y-auto transition-all duration-300"
        style={{ marginLeft: isCollapsed ? '5rem' : '15rem' }}
      >
        <div className="h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
