"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProgressRing } from "../ui/progress-ring";
import { Track } from "@/types";

interface TrackProgress {
  currentLevel: number;
  totalXP: number;
  currentStreak: number;
}

interface SidebarProps {
  activeTrack: Track;
  onTrackChange: (track: Track) => void;
  englishProgress: TrackProgress;
  csProgress: TrackProgress;
  dojoClasses?: Array<{ id: string; name: string; code: string; color: string }>;
  userStats?: {
    username: string;
    displayName: string;
  };
  isCollapsed?: boolean;
}

export function Sidebar({
  activeTrack,
  onTrackChange,
  englishProgress,
  csProgress,
  dojoClasses = [],
  userStats,
  isCollapsed = false,
}: SidebarProps) {
  const pathname = usePathname();
  const currentProgress = activeTrack === Track.ENGLISH ? englishProgress : csProgress;
  const [showDojoList, setShowDojoList] = useState(false);

  const isActive = (path: string) => pathname.includes(path);

  const trackConfig = {
    [Track.ENGLISH]: {
      label: "English Learning",
      icon: "📚",
      color: "from-blue-400 to-purple-600",
      accentColor: "blue",
    },
    [Track.COMPUTER_SCIENCE]: {
      label: "Computer Science",
      icon: "💻",
      color: "from-emerald-400 to-cyan-600",
      accentColor: "emerald",
    },
  };

  const config = trackConfig[activeTrack];

  if (isCollapsed) {
    return (
      <div className="w-20 bg-card border-r border-border shadow-sm flex flex-col items-center py-4 gap-6">
        {/* Track Icons */}
        <button
          onClick={() => onTrackChange(Track.ENGLISH)}
          className={`text-2xl p-2 rounded-lg transition-all ${
            activeTrack === Track.ENGLISH
              ? "bg-blue-100 text-blue-600"
              : "text-muted-foreground hover:text-foreground"
          }`}
          title="English Learning"
        >
          📚
        </button>
        <button
          onClick={() => onTrackChange(Track.COMPUTER_SCIENCE)}
          className={`text-2xl p-2 rounded-lg transition-all ${
            activeTrack === Track.COMPUTER_SCIENCE
              ? "bg-emerald-100 text-emerald-600"
              : "text-muted-foreground hover:text-foreground"
          }`}
          title="Computer Science"
        >
          💻
        </button>

        <div className="w-full h-px bg-border" />

        {/* Nav Icons */}
        <Link
          href="/learn"
          className={`text-xl p-2 rounded-lg transition-all ${
            isActive("/learn") ? "bg-muted text-foreground" : "text-muted-foreground"
          }`}
          title="Learn"
        >
          🎯
        </Link>
        <Link
          href="/profile"
          className={`text-xl p-2 rounded-lg transition-all ${
            isActive("/profile") ? "bg-muted text-foreground" : "text-muted-foreground"
          }`}
          title="Profile"
        >
          👤
        </Link>
      </div>
    );
  }

  return (
    <aside className="w-64 bg-card border-r border-border shadow-sm h-screen overflow-y-auto flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2 mb-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-purple-600">
            <span className="text-sm font-bold text-white">SG</span>
          </div>
          <span className="font-bold text-foreground">Small Giants</span>
        </Link>

        {/* Track Toggle */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase">Learning Track</p>
          <div className="flex gap-2">
            <button
              onClick={() => onTrackChange(Track.ENGLISH)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTrack === Track.ENGLISH
                  ? "bg-blue-100 text-blue-700"
                  : "bg-muted text-card-foreground hover:bg-accent"
              }`}
            >
              📚 English
            </button>
            <button
              onClick={() => onTrackChange(Track.COMPUTER_SCIENCE)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTrack === Track.COMPUTER_SCIENCE
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-muted text-card-foreground hover:bg-accent"
              }`}
            >
              💻 CS
            </button>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="p-6 border-b border-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase mb-4">{config.label}</p>
        <div className="flex items-center gap-4">
          <ProgressRing
            progress={(currentProgress.currentLevel / 8) * 100}
            size={80}
            strokeWidth={3}
            color={config.color}
            showLabel={false}
          />
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">
              Level {currentProgress.currentLevel}
            </p>
            <p className="text-2xl font-bold text-foreground">
              {currentProgress.totalXP.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">XP</p>
            <div className="mt-2 flex items-center gap-1 text-orange-500">
              <span>🔥</span>
              <span className="text-sm font-semibold">{currentProgress.currentStreak}</span>
              <span className="text-xs">day streak</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6 space-y-1">
        <p className="text-xs font-semibold text-muted-foreground uppercase mb-3">Navigation</p>
        <Link
          href="/learn"
          className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            isActive("/learn")
              ? "bg-blue-50 text-blue-700"
              : "text-card-foreground hover:bg-muted"
          }`}
        >
          🎯 Learning Path
        </Link>
        <Link
          href="/profile"
          className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            isActive("/profile")
              ? "bg-blue-50 text-blue-700"
              : "text-card-foreground hover:bg-muted"
          }`}
        >
          👤 Profile
        </Link>
        <Link
          href="/settings"
          className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            isActive("/settings")
              ? "bg-blue-50 text-blue-700"
              : "text-card-foreground hover:bg-muted"
          }`}
        >
          ⚙️ Settings
        </Link>
      </nav>

      {/* Dojo Classes */}
      <div className="p-6 border-t border-border space-y-3">
        <button
          onClick={() => setShowDojoList(!showDojoList)}
          className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-purple-50 text-purple-700 text-sm font-semibold hover:bg-purple-100 transition-all"
        >
          <span>🥋 Dojo Classes</span>
          <span className="text-lg">{showDojoList ? "−" : "+"}</span>
        </button>

        {showDojoList && dojoClasses.length > 0 && (
          <div className="space-y-2">
            {dojoClasses.map((dojo) => (
              <Link
                key={dojo.id}
                href={`/dojo/${dojo.id}`}
                className={`block px-3 py-2 rounded-lg text-sm border-2 transition-all ${
                  isActive(`/dojo/${dojo.id}`)
                    ? `border-${dojo.color}-500 bg-${dojo.color}-50 text-${dojo.color}-700`
                    : "border-border text-card-foreground hover:bg-muted"
                }`}
              >
                {dojo.name}
              </Link>
            ))}
          </div>
        )}

        <Link
          href="/dojo/join"
          className="w-full block px-4 py-2 rounded-lg border-2 border-dashed border-border text-card-foreground text-sm font-medium hover:bg-muted text-center transition-all"
        >
          + Join Class
        </Link>
      </div>

      {/* User Info */}
      {userStats && (
        <div className="p-6 border-t border-border flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
            {userStats.displayName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-foreground truncate">
              {userStats.displayName}
            </p>
            <p className="text-xs text-muted-foreground truncate">@{userStats.username}</p>
          </div>
        </div>
      )}
    </aside>
  );
}
