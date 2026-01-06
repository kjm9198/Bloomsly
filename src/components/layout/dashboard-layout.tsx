"use client";

import React, { useState } from "react";
import { UnifiedSidebar } from "./unified-sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - fixed position */}
      <UnifiedSidebar 
        isCollapsed={isCollapsed}
        onCollapsedChange={setIsCollapsed}
      />
      
      {/* Main Content - adjusts margin based on sidebar state */}
      <main 
        className={`
          flex-1 overflow-y-auto transition-all duration-300
          ${isCollapsed ? 'ml-0' : 'ml-0'}
        `}
      >
        <div className="h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
