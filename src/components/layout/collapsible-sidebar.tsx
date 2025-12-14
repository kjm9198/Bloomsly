"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CollapsibleSidebarProps {
  side: "left" | "right";
  children: React.ReactNode;
  className?: string;
}

export function CollapsibleSidebar({
  side,
  children,
  className,
}: CollapsibleSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sidebarWidth = side === "left" ? "w-64" : "w-80";
  const collapsedWidth = "w-16";

  return (
    <aside
      className={cn(
        "relative bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out flex-shrink-0",
        side === "left" ? "border-r" : "border-l",
        isCollapsed ? collapsedWidth : sidebarWidth,
        className
      )}
    >
      {/* Collapse/Expand Button - INSIDE sidebar */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={cn(
          "absolute top-4 z-10 p-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-sm hover:shadow-md transition-all",
          side === "left" ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
        )}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {side === "left" ? (
          isCollapsed ? <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" /> : <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        ) : (
          isCollapsed ? <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        )}
      </button>

      {/* Sidebar Content */}
      <div
        className={cn(
          "h-full transition-opacity duration-300",
          isCollapsed && "opacity-0 pointer-events-none"
        )}
      >
        {children}
      </div>

      {/* Collapsed State - Show Icons Only */}
      {isCollapsed && (
        <div className="flex flex-col items-center gap-4 pt-20 px-2">
          {/* Add icon-only navigation here */}
          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center text-lg">
            📊
          </div>
          <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-lg">
            🇬🇧
          </div>
          <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-lg">
            💻
          </div>
        </div>
      )}
    </aside>
  );
}
