'use client';

import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { useSidebar } from "@/providers/sidebar-provider";

interface AppShellProps {
  children: React.ReactNode;
  className?: string;
  /** Whether to show the sidebar (default: true) */
  showSidebar?: boolean;
  /** Custom background class (default: bg-slate-950) */
  bgClass?: string;
}

/**
 * AppShell - Global layout wrapper that handles sidebar + content layout
 * Ensures content is never overlapped by the sidebar on any page
 */
export function AppShell({ 
  children, 
  className = "",
  showSidebar = true,
  bgClass = "bg-slate-950"
}: AppShellProps) {
  const { isCollapsed } = useSidebar();

  return (
    <div className={`flex h-screen w-full ${bgClass} overflow-hidden`}>
      {/* Desktop Sidebar - Fixed width, never overlaps content */}
      {showSidebar && (
        <div className={`hidden lg:block shrink-0 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-60'}`}>
          <UnifiedSidebar />
        </div>
      )}
      
      {/* Mobile Navigation */}
      {showSidebar && <MobileNav />}
      
      {/* Main Content Area - Takes up remaining space, never under sidebar */}
      <main className={`flex-1 h-full overflow-y-auto overflow-x-hidden pt-16 lg:pt-0 ${className}`}>
        {children}
      </main>
    </div>
  );
}
