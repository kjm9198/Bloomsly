"use client";

import { useState, ReactNode } from "react";
import { UnifiedSidebar } from "./unified-sidebar";

interface CollapsibleSidebarProps {
  children: ReactNode;
  selectedTrack?: 'english' | 'cs';
  onTrackChange?: (track: 'english' | 'cs') => void;
  // Legacy support - ignored now, sidebar is always on left
  side?: "left" | "right";
}

export function CollapsibleSidebar({
  children,
  selectedTrack = 'english',
  onTrackChange,
}: CollapsibleSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Check if children is a UnifiedSidebar (legacy pattern)
  // If so, we just render the sidebar and ignore children content
  const childArray = Array.isArray(children) ? children : [children];
  const hasUnifiedSidebar = childArray.some(
    (child: React.ReactNode) => {
      if (child && typeof child === 'object' && 'type' in child) {
        const type = (child as React.ReactElement).type;
        return typeof type === 'function' && (type.name === 'UnifiedSidebar' || (type as { displayName?: string }).displayName === 'UnifiedSidebar');
      }
      return false;
    }
  );

  if (hasUnifiedSidebar) {
    // Legacy pattern: CollapsibleSidebar wraps UnifiedSidebar
    // In this case, we render the updated sidebar with collapse support
    return (
      <UnifiedSidebar 
        selectedTrack={selectedTrack}
        onTrackChange={onTrackChange}
        isCollapsed={isCollapsed}
        onCollapsedChange={setIsCollapsed}
      />
    );
  }

  // New pattern: CollapsibleSidebar wraps sidebar + content
  return (
    <div className="flex h-screen overflow-hidden">
      <UnifiedSidebar 
        selectedTrack={selectedTrack}
        onTrackChange={onTrackChange}
        isCollapsed={isCollapsed}
        onCollapsedChange={setIsCollapsed}
      />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
