"use client";

import { CodePlaygroundGame } from "@/components/learning/code-playground-game";
import { AppShell } from "@/components/layout/app-shell";
import { useState, useEffect, useCallback } from "react";
import { Lock, Zap, Gamepad2, Star, ChevronLeft, ChevronRight, Trophy, PlayCircle } from "lucide-react";
import { UNIT1_MOVEMENT } from "@/data/units/unit1-movement";
import { useI18n } from "@/providers/i18n-provider";

// User progress type for XP locking
interface LevelProgress {
  stars: number;
  completed: boolean;
  xpAwarded: number;
  bestCode?: string;
  completedAt?: string;
}

// LocalStorage key for progress persistence
const PROGRESS_KEY = "sproutly-game-progress";

export default function GameDemoPage() {
  const { locale } = useI18n();
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [currentSector, setCurrentSector] = useState<'A' | 'B'>('A');
  const [completedLevels, setCompletedLevels] = useState<Record<string, LevelProgress>>({});
  const [isPracticeMode, setIsPracticeMode] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        try {
          setCompletedLevels(JSON.parse(saved));
        } catch (e) {
          console.error('Failed to parse saved progress:', e);
        }
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined' && Object.keys(completedLevels).length > 0) {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(completedLevels));
    }
  }, [completedLevels]);

  // Use Unit 1 levels data
  const allLevels = UNIT1_MOVEMENT.levels;
  const i18nData = UNIT1_MOVEMENT.i18n[locale] || UNIT1_MOVEMENT.i18n.en;
  
  // Sector logic: A = levels 1-10, B = levels 11-20
  const sectorLevels = currentSector === 'A' 
    ? allLevels.slice(0, 10) 
    : allLevels.slice(10, 20);
  
  const sectorOffset = currentSector === 'A' ? 0 : 10;
  const currentLevel = allLevels[selectedLevel];
  const currentLevelData = i18nData[currentLevel?.key] || { title: currentLevel?.key, description: '', goal: '' };

  // Check if current level is already completed (for practice mode detection)
  useEffect(() => {
    if (currentLevel) {
      const progress = completedLevels[currentLevel.id];
      setIsPracticeMode(progress?.completed || false);
    }
  }, [currentLevel, completedLevels]);

  // XP Locking: Only award XP on first completion
  const handleComplete = useCallback((success: boolean, code: string, stars: number) => {
    if (!success || !currentLevel) return;

    setCompletedLevels((prev) => {
      const existingProgress = prev[currentLevel.id];
      
      // If already completed, only update stars if new score is higher
      if (existingProgress?.completed) {
        console.log("Practice mode: No additional XP awarded.");
        return {
          ...prev,
          [currentLevel.id]: {
            ...existingProgress,
            stars: Math.max(existingProgress.stars, stars),
            bestCode: stars > existingProgress.stars ? code : existingProgress.bestCode,
          },
        };
      }
      
      // First completion: award full XP
      return {
        ...prev,
        [currentLevel.id]: {
          stars,
          completed: true,
          xpAwarded: currentLevel.baseXP,
          bestCode: code,
          completedAt: new Date().toISOString(),
        },
      };
    });
  }, [currentLevel]);

  // Check if a level is unlocked (linear progression)
  const isLevelUnlocked = (levelIndex: number): boolean => {
    if (levelIndex === 0) return true;
    const prevLevel = allLevels[levelIndex - 1];
    return completedLevels[prevLevel?.id]?.completed || false;
  };

  // Calculate total XP earned
  const totalXP = Object.values(completedLevels).reduce((sum, p) => sum + (p.xpAwarded || 0), 0);
  const totalStars = Object.values(completedLevels).reduce((sum, p) => sum + (p.stars || 0), 0);

  // Get difficulty color classes (Tailwind needs full class names at build time)
  const getDifficultyClasses = (difficulty: string, isSelected: boolean, isCompleted: boolean) => {
    const colors: Record<string, { selected: string; completed: string }> = {
      intro: {
        selected: 'bg-emerald-500 text-white ring-2 ring-emerald-400 shadow-lg',
        completed: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30',
      },
      beginner: {
        selected: 'bg-blue-500 text-white ring-2 ring-blue-400 shadow-lg',
        completed: 'bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30',
      },
      mid: {
        selected: 'bg-purple-500 text-white ring-2 ring-purple-400 shadow-lg',
        completed: 'bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30',
      },
      advanced: {
        selected: 'bg-orange-500 text-white ring-2 ring-orange-400 shadow-lg',
        completed: 'bg-orange-500/20 text-orange-400 border border-orange-500/30 hover:bg-orange-500/30',
      },
      expert: {
        selected: 'bg-red-500 text-white ring-2 ring-red-400 shadow-lg',
        completed: 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30',
      },
    };
    const color = colors[difficulty] || colors.intro;
    return isSelected ? color.selected : isCompleted ? color.completed : '';
  };

  if (!currentLevel) {
    return <div className="flex h-screen items-center justify-center bg-slate-900 text-white">Loading...</div>;
  }

  return (
    <AppShell bgClass="bg-slate-900">
      {/* Main content area - dynamically shifts based on sidebar state */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Compact Header - Mission HUD */}
        <header className="bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 px-4 sm:px-6 py-3 shrink-0 z-40">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-indigo-400 font-semibold">Unit 1</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-[10px] text-slate-500">Level {selectedLevel + 1}</span>
                </div>
                <h1 className="text-sm sm:text-base font-bold text-white">{i18nData?.unit_title?.title || 'Basic Movement'}</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* XP Counter */}
              <div className="flex items-center gap-1.5 px-2 py-1 bg-yellow-500/20 rounded-lg text-yellow-400 border border-yellow-500/30">
                <Zap className="w-3.5 h-3.5" />
                <span className="text-xs font-bold">{totalXP} XP</span>
              </div>
              {/* Stars Counter */}
              <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-500/20 rounded-lg text-amber-400 border border-amber-500/30">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span className="text-xs font-bold">{totalStars}/{allLevels.length * 3}</span>
              </div>
              {/* Progress */}
              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-emerald-500/20 rounded-lg text-emerald-400 border border-emerald-500/30">
                <Trophy className="w-3.5 h-3.5" />
                <span className="text-xs font-bold">{Object.keys(completedLevels).filter(k => completedLevels[k].completed).length}/{allLevels.length}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Zero-scroll content area */}
        <div className="flex-1 flex flex-col overflow-hidden p-2 sm:p-3 lg:p-4 bg-slate-900">
          <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full overflow-hidden">
            
            {/* Sector Switcher + 4x5 Level Grid - Fixed height, no scroll */}
            <div className="shrink-0 mb-3">
              {/* Sector Tabs */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setCurrentSector('A'); setSelectedLevel(0); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentSector === 'A'
                        ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    Sector A (1-10)
                  </button>
                  <button
                    onClick={() => { setCurrentSector('B'); setSelectedLevel(10); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      currentSector === 'B'
                        ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    Sector B (11-20)
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedLevel(Math.max(0, selectedLevel - 1))}
                    disabled={selectedLevel === 0}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-slate-400 min-w-[60px] text-center">
                    Level {selectedLevel + 1}/{allLevels.length}
                  </span>
                  <button
                    onClick={() => setSelectedLevel(Math.min(allLevels.length - 1, selectedLevel + 1))}
                    disabled={selectedLevel === allLevels.length - 1}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 5x2 Level Grid (fits viewport without scroll) */}
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-2">
                <div className="grid grid-cols-5 gap-1.5" style={{ gridTemplateRows: 'repeat(2, minmax(0, 1fr))' }}>
                  {sectorLevels.map((level, idx) => {
                    const globalIndex = sectorOffset + idx;
                    const isCompleted = completedLevels[level.id]?.completed;
                    const stars = completedLevels[level.id]?.stars || 0;
                    const isSelected = selectedLevel === globalIndex;
                    const isLocked = !isLevelUnlocked(globalIndex);
                    const levelI18n = i18nData[level.key] || { title: level.key };
                    const diffClasses = getDifficultyClasses(level.difficulty, isSelected, isCompleted || false);
                    
                    return (
                      <button
                        key={level.id}
                        onClick={() => !isLocked && setSelectedLevel(globalIndex)}
                        disabled={isLocked}
                        title={levelI18n.title}
                        className={`
                          relative p-2 rounded-lg transition-all flex flex-col items-center justify-center gap-0.5
                          ${isLocked
                            ? "bg-slate-800/50 text-slate-600 cursor-not-allowed grayscale"
                            : (isSelected || isCompleted)
                            ? diffClasses
                            : "bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"
                          }
                        `}
                        style={{ height: 'calc((100vh - 280px) / 4)' }}
                      >
                        {isLocked ? (
                          <Lock className="w-4 h-4" />
                        ) : (
                          <>
                            <span className="text-lg font-black">{globalIndex + 1}</span>
                            <span className="text-[9px] truncate max-w-full opacity-70">{levelI18n.title}</span>
                          </>
                        )}
                        {/* Star indicator */}
                        {isCompleted && stars > 0 && (
                          <div className="absolute -top-1 -right-1 flex items-center gap-0.5 bg-yellow-400 rounded-full px-1 py-0.5">
                            <Star className="w-2.5 h-2.5 fill-slate-900 text-slate-900" />
                            <span className="text-[8px] font-bold text-slate-900">{stars}</span>
                          </div>
                        )}
                        {/* XP indicator for incomplete */}
                        {!isCompleted && !isLocked && (
                          <span className="text-[8px] text-yellow-400">+{level.baseXP} XP</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Game Component - Takes remaining space */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <CodePlaygroundGame
                key={currentLevel.id}
                title={currentLevelData.title}
                description={currentLevelData.description || currentLevelData.goal}
                grid={currentLevel.grid}
                steps={currentLevel.steps}
                solution={currentLevel.solution}
                availableCommands={currentLevel.availableCommands}
                successConditions={currentLevel.successConditions}
                xpReward={isPracticeMode ? 0 : currentLevel.baseXP}
                language={locale}
                theme={currentLevel.theme}
                characterSprite={currentLevel.characterSprite}
                onComplete={handleComplete}
              />
            </div>

            {/* Practice Mode Banner */}
            {isPracticeMode && (
              <div className="shrink-0 mt-2 bg-amber-500/20 border border-amber-500/30 rounded-lg px-3 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PlayCircle className="w-4 h-4 text-amber-400" />
                  <span className="text-xs text-amber-400 font-medium">Practice Mode - XP already collected</span>
                </div>
                <span className="text-[10px] text-amber-400/70">Best: {completedLevels[currentLevel.id]?.stars || 0} ⭐</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
