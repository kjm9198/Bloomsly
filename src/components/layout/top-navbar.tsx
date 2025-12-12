'use client';

import { IconButton } from '@/components/ui/icon-button';

export function TopNavbar() {
  return (
    <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
      <div className="ml-64 px-8 py-4 flex items-center justify-between">
        {/* Left: Welcome Message */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-purple-600">Alex</span> 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Ready to continue your learning journey?</p>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-muted rounded-lg border border-border">
            <span className="text-muted-foreground">🔍</span>
            <input
              type="text"
              placeholder="Search lessons..."
              className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-48">
            />
          </div>

          {/* Icons */}
          <IconButton icon="🔔" variant="ghost" />
          <IconButton icon="⚙️" variant="ghost" />

          {/* User Avatar */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-sm cursor-pointer hover:opacity-90 transition-opacity duration-200">
            AJ
          </div>
        </div>
      </div>
    </nav>
  );
}
