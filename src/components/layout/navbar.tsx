"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Track } from "@/types";

interface NavbarProps {
  userStats?: {
    totalXP?: number;
    username: string;
    avatar?: string;
    displayName?: string;
  };
  track?: Track;
  onToggleSidebar?: () => void;
}

export function Navbar({ userStats, track, onToggleSidebar }: NavbarProps) {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Toggle */}
          <div className="flex items-center gap-2">
            {onToggleSidebar && (
              <button
                onClick={onToggleSidebar}
                className="p-2 hover:bg-muted rounded-lg transition-colors md:hidden">
                aria-label="Toggle sidebar"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            )}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-purple-600">
                <span className="text-sm font-bold text-white">SG</span>
              </div>
              <span className="hidden font-bold text-foreground sm:inline">
                Small Giants
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden gap-8 md:flex">
            <Link
              href="/learn"
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                isActive("/learn")
                  ? "text-blue-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>📚</span>
              Learn
            </Link>
            <Link
              href="/profile"
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                isActive("/profile")
                  ? "text-blue-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>👤</span>
              Profile
            </Link>
          </div>

          {/* Track Indicator and User Stats */}
          <div className="flex items-center gap-4">
            {track && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-muted rounded-full text-sm font-medium">
                <span>
                  {track === Track.ENGLISH ? "📚 English" : "💻 Computer Science"}
                </span>
              </div>
            )}
            {userStats && (
              <div className="hidden flex-col items-end sm:flex">
                <p className="text-sm font-semibold text-foreground">
                  {userStats.displayName || userStats.username}
                </p>
                {userStats.totalXP && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <span>⭐</span>
                    {userStats.totalXP} XP
                  </p>
                )}
              </div>
            )}
            {userStats && (
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-purple-500 text-white font-bold text-sm shrink-0">
                {userStats.displayName
                  ? userStats.displayName
                      .split(" ")
                      .map((n: string) => n[0])
                      .join("")
                  : userStats.username.slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex gap-2 md:hidden">
            <Link
              href="/learn"
              className={`text-lg transition-colors ${
                isActive("/learn") ? "text-blue-600" : "text-muted-foreground"
              }`}
            >
              📚
            </Link>
            <Link
              href="/profile"
              className={`text-lg transition-colors ${
                isActive("/profile") ? "text-blue-600" : "text-muted-foreground"
              }`>
            >
              👤
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
