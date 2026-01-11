"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

interface SidebarContextType {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  toggle: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

const STORAGE_KEY = "sidebar-collapsed";

// Get initial state from localStorage (client-side only)
function getInitialCollapsed(): boolean {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "true";
  }
  return true; // Default collapsed on mobile-first
}

interface SidebarProviderProps {
  children: ReactNode;
  defaultCollapsed?: boolean;
}

export function SidebarProvider({ children, defaultCollapsed }: SidebarProviderProps) {
  const [isCollapsed, setIsCollapsedState] = useState<boolean>(() => 
    defaultCollapsed ?? getInitialCollapsed()
  );

  // Sync to localStorage when state changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, String(isCollapsed));
    }
  }, [isCollapsed]);

  // Listen for storage changes (cross-tab sync)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setIsCollapsedState(e.newValue === "true");
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setIsCollapsed = useCallback((collapsed: boolean) => {
    setIsCollapsedState(collapsed);
  }, []);

  const toggle = useCallback(() => {
    setIsCollapsedState((prev) => !prev);
  }, []);

  return (
    <SidebarContext.Provider value={{ isCollapsed, setIsCollapsed, toggle }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}

// Safe hook that returns defaults if outside provider (for gradual migration)
export function useSidebarSafe() {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    return {
      isCollapsed: true,
      setIsCollapsed: () => {},
      toggle: () => {},
    };
  }
  return context;
}
