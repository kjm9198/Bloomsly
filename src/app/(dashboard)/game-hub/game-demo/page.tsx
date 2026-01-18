"use client";

import { CodePlaygroundGame } from "@/components/learning/code-playground-game";
import { useState, useEffect, useCallback } from "react";
import { Lock, Zap, Gamepad2, Star, ChevronLeft, ChevronRight, Trophy, PlayCircle } from "lucide-react";
import { UNIT1_MOVEMENT } from "@/data/units/unit1-movement";
import { useI18n } from "@/providers/i18n-provider";
import { useRouter } from "next/navigation";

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
const DEV_MODE = true; // Set to true to bypass level locking

export default function GameDemoPage() {
  const { locale } = useI18n();
  const router = useRouter();
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [currentSector, setCurrentSector] = useState<'A' | 'B'>('A');
  const [completedLevels, setCompletedLevels] = useState<Record<string, LevelProgress>>({});
  const [isPracticeMode, setIsPracticeMode] = useState(false);
  const [gameKey, setGameKey] = useState(0); // For forcing re-render on replay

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
    if (DEV_MODE) return true; // Bypass all locks in Dev Mode
    if (levelIndex === 0) return true;
    const prevLevel = allLevels[levelIndex - 1];
    return completedLevels[prevLevel?.id]?.completed || false;
  };

  // Calculate total XP earned
  const totalXP = Object.values(completedLevels).reduce((sum, p) => sum + (p.xpAwarded || 0), 0);
  const totalStars = Object.values(completedLevels).reduce((sum, p) => sum + (p.stars || 0), 0);

  // Handle advancing to next level
  const handleNextLevel = useCallback(() => {
    if (selectedLevel < allLevels.length - 1) {
      const nextLevel = selectedLevel + 1;
      setSelectedLevel(nextLevel);
      // Switch sector if needed
      if (nextLevel >= 10 && currentSector === 'A') {
        setCurrentSector('B');
      }
      setGameKey(prev => prev + 1);
    }
  }, [selectedLevel, allLevels.length, currentSector]);

  // Handle replay
  const handleReplay = useCallback(() => {
    setGameKey(prev => prev + 1);
  }, []);

  // Handle back navigation
  const handleBack = useCallback(() => {
    router.push('/game-hub');
  }, [router]);

  // Trigger preview popup or enable code editor directly
  useEffect(() => {
    if (currentLevel?.showPreview) {
      // Show the preview modal
      console.log("Triggering preview for level:", currentLevel.levelNumber);
      // Add logic to display the preview modal here
    } else {
      // Enable the code editor immediately
      console.log("Skipping preview for level:", currentLevel.levelNumber);
      // Add logic to enable the code editor here
    }
  }, [currentLevel]);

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
    <div className="flex-1 flex flex-col h-full w-full overflow-hidden bg-slate-900">
      {/* Infinity-Fit Container - Full viewport minus sidebar */}
        {/* Compact Progress Header */}
        <header className="shrink-0 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 px-3 sm:px-4 py-2 z-40">
          <div className="flex items-center justify-between gap-2">
            {/* Left: Level Selector Compact */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              <div className="flex items-center gap-1.5 px-2 py-1 bg-indigo-500/20 rounded-lg text-indigo-400 border border-indigo-500/30 shrink-0">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span className="text-xs font-bold">Unit 1</span>
              </div>
              
              {/* Quick Level Pills */}
              <div className="flex items-center gap-1">
                {allLevels.slice(0, 10).map((level, idx) => {
                  const isCompleted = completedLevels[level.id]?.completed;
                  const isSelected = selectedLevel === idx;
                  const isUnlocked = isLevelUnlocked(idx);
                  const isLocked = !isUnlocked;
                  
                  return (
                    <button
                      key={level.id}
                      onClick={() => (isUnlocked || DEV_MODE) && setSelectedLevel(idx)}
                      disabled={isLocked && !DEV_MODE}
                      className={`
                        w-7 h-7 rounded-lg text-xs font-bold transition-all shrink-0
                        ${isLocked
                          ? "bg-slate-800/50 text-slate-600 cursor-not-allowed"
                          : isSelected
                          ? "bg-indigo-500 text-white ring-2 ring-indigo-400 shadow-lg"
                          : isCompleted
                          ? "bg-emerald-500/30 text-emerald-400 border border-emerald-500/30"
                          : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                        }
                      `}
                    >
                      {isLocked ? <Lock className="w-3 h-3 mx-auto" /> : idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Stats */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5 px-2 py-1 bg-yellow-500/20 rounded-lg text-yellow-400 border border-yellow-500/30">
                <Zap className="w-3 h-3" />
                <span className="text-xs font-bold">{totalXP}</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-500/20 rounded-lg text-amber-400 border border-amber-500/30">
                <Star className="w-3 h-3 fill-amber-400" />
                <span className="text-xs font-bold">{totalStars}/{allLevels.length * 3}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-emerald-500/20 rounded-lg text-emerald-400 border border-emerald-500/30">
                <Trophy className="w-3 h-3" />
                <span className="text-xs font-bold">{Object.keys(completedLevels).filter(k => completedLevels[k].completed).length}/{allLevels.length}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Game Engine - True Full-Screen */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <CodePlaygroundGame
            key={`${currentLevel.id}-${gameKey}`}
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
            levelNumber={selectedLevel + 1}
            unitName={i18nData?.unit_title?.title || 'Basic Movement'}
            categoryName={'Movement'}
            onComplete={handleComplete}
            onNextLevel={handleNextLevel}
            onReplay={handleReplay}
            onBack={handleBack}
          />
        </div>

        {/* Practice Mode Footer (only shows when in practice) */}
        {isPracticeMode && (
          <div className="shrink-0 bg-amber-500/10 border-t border-amber-500/30 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PlayCircle className="w-4 h-4 text-amber-400" />
              <span className="text-xs text-amber-400 font-medium">Practice Mode - XP already collected</span>
            </div>
            <span className="text-[10px] text-amber-400/70">Best: {completedLevels[currentLevel.id]?.stars || 0} ⭐</span>
          </div>
        )}
    </div>
  );
}
