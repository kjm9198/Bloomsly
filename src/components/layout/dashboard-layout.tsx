"use client";

import React, { useState } from "react";
import { UnifiedSidebar } from "./unified-sidebar";
import { RightSidebar } from "./right-sidebar";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [leftSidebarCollapsed, setLeftSidebarCollapsed] = useState(false);
  const [rightSidebarCollapsed, setRightSidebarCollapsed] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<'english' | 'cs'>('english');

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar Toggle Button */}
      {!leftSidebarCollapsed && (
        <button
          onClick={() => setLeftSidebarCollapsed(true)}
          className="fixed top-4 left-64 z-50 bg-card border border-border rounded-lg p-1.5 shadow-sm hover:bg-accent transition-all"
          title="Collapse sidebar"
        >
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        </button>
      )}

      {leftSidebarCollapsed && (
        <button
          onClick={() => setLeftSidebarCollapsed(false)}
          className="fixed top-4 left-4 z-50 bg-card border border-border rounded-lg p-1.5 shadow-sm hover:bg-accent transition-all"
          title="Expand sidebar"
        >
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      )}

      {/* Left Sidebar */}
      {!leftSidebarCollapsed && (
        <UnifiedSidebar selectedTrack={selectedTrack} onTrackChange={setSelectedTrack} />
      )}

      {/* Main Content - Full width with proper spacing */}
      <main className="flex-1 overflow-y-auto">
        <div className="h-full">
          {children}
        </div>
      </main>

      {/* Right Sidebar Toggle Button */}
      <button
        onClick={() => setRightSidebarCollapsed(!rightSidebarCollapsed)}
        className="fixed top-4 right-4 z-50 bg-card border border-border rounded-lg p-1.5 shadow-sm hover:bg-accent transition-all"
        title={rightSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {rightSidebarCollapsed ? (
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {/* Right Sidebar */}
      {!rightSidebarCollapsed && <RightSidebar />}
    </div>
  );
}
