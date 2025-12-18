"use client";

import { ReactNode, useSyncExternalStore, useCallback } from "react";
import { UnifiedSidebar } from "./unified-sidebar";

interface CollapsibleSidebarProps {
  children: ReactNode;
  selectedTrack?: 'english' | 'cs';
  onTrackChange?: (track: 'english' | 'cs') => void;
  // Legacy support - ignored now, sidebar is always on left
  side?: "left" | "right";
}

const SIDEBAR_COLLAPSED_KEY = 'sidebar-collapsed';

export function CollapsibleSidebar({
  children,
  selectedTrack = 'english',
  onTrackChange,
}: CollapsibleSidebarProps) {
  // Sync with localStorage for persistence
  const subscribe = useCallback((callback: () => void) => {
    window.addEventListener('storage', callback);
    return () => window.removeEventListener('storage', callback);
  }, []);
  
  const getSnapshot = useCallback(() => {
    return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
  }, []);
  
  const getServerSnapshot = useCallback(() => false, []);
  
  const isCollapsed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setIsCollapsed = (value: boolean) => {
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(value));
    // Dispatch storage event to sync across components
    window.dispatchEvent(new StorageEvent('storage', { key: SIDEBAR_COLLAPSED_KEY }));
  };

  // Check if children is a UnifiedSidebar (legacy pattern)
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
    return (
      <UnifiedSidebar 
        selectedTrack={selectedTrack}
        onTrackChange={onTrackChange}
        isCollapsed={isCollapsed}
        onCollapsedChange={setIsCollapsed}
      />
    );
  }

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
