"use client";

import React, { useState } from "react";
import { SidebarNavigation } from "./sidebar-navigation";
import { RightSidebar } from "./right-sidebar";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Sidebar */}
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
        <SidebarNavigation isCollapsed={sidebarCollapsed} />
      </div>

      {/* Sidebar Toggle Button */}
      <button
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className={`fixed top-4 z-50 bg-card border border-border rounded-lg p-1.5 shadow-sm hover:bg-muted transition-all duration-300 ${
          sidebarCollapsed ? 'left-24' : 'left-68'
        }`}
        title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {sidebarCollapsed ? (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Right Sidebar */}
      <RightSidebar />
    </div>
  );
}
