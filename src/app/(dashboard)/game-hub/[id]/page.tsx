"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import MissionPreview from "@/components/game/MissionPreview";
import CommandCenter from "@/components/game/CommandCenter";
import { useCurrentUser } from "@/hooks/use-current-user";

// Level data mapping
const LEVEL_DATA: Record<string, { title: string; sector: string; xp: number; difficulty: string; optimalMoves: number; levelNumber: number }> = {
  "a-1": { title: "SYSTEM IGNITION", sector: "Logic Core", xp: 50, difficulty: "INTRO", optimalMoves: 2, levelNumber: 1 },
  "a-2": { title: "NEURAL DATA STREAM", sector: "Logic Core", xp: 30, difficulty: "INTRO", optimalMoves: 4, levelNumber: 2 },
  "a-3": { title: "ORIENTATION PROTOCOL", sector: "Logic Core", xp: 40, difficulty: "BEGINNER", optimalMoves: 5, levelNumber: 3 },
  "a-4": { title: "THE MINI-MAZE", sector: "Logic Core", xp: 70, difficulty: "INTERMEDIATE", optimalMoves: 10, levelNumber: 4 },
  "a-5": { title: "THE S-CURVE", sector: "Logic Core", xp: 60, difficulty: "INTERMEDIATE", optimalMoves: 4, levelNumber: 5 },
  "a-6": { title: "NEURAL ZIG-ZAG", sector: "Logic Core", xp: 75, difficulty: "ADVANCED", optimalMoves: 8, levelNumber: 6 },
  "b-1": { title: "CIRCLE ROUTE", sector: "Loops & Patterns", xp: 50, difficulty: "INTERMEDIATE", optimalMoves: 3, levelNumber: 7 },
  "b-2": { title: "SPIRAL PATH", sector: "Loops & Patterns", xp: 60, difficulty: "INTERMEDIATE", optimalMoves: 5, levelNumber: 8 },
  "b-3": { title: "DIAMOND GRID", sector: "Loops & Patterns", xp: 70, difficulty: "INTERMEDIATE", optimalMoves: 6, levelNumber: 9 },
  "c-1": { title: "SENSOR CHECK", sector: "Conditionals", xp: 80, difficulty: "INTERMEDIATE", optimalMoves: 4, levelNumber: 7 },
  "c-2": { title: "HAZARD AVOID", sector: "Conditionals", xp: 90, difficulty: "INTERMEDIATE", optimalMoves: 5, levelNumber: 8 },
  "c-3": { title: "ADAPTIVE PATH", sector: "Conditionals", xp: 100, difficulty: "ADVANCED", optimalMoves: 7, levelNumber: 9 },
  "d-1": { title: "SUBROUTINE A", sector: "Functions", xp: 110, difficulty: "ADVANCED", optimalMoves: 8, levelNumber: 10 },
  "d-2": { title: "NESTED CALLS", sector: "Functions", xp: 120, difficulty: "ADVANCED", optimalMoves: 9, levelNumber: 11 },
  "d-3": { title: "RECURSION", sector: "Functions", xp: 150, difficulty: "ADVANCED", optimalMoves: 10, levelNumber: 12 },
  "e-1": { title: "ARRAY INIT", sector: "Data Structures", xp: 130, difficulty: "ADVANCED", optimalMoves: 6, levelNumber: 13 },
  "e-2": { title: "LIST OPS", sector: "Data Structures", xp: 140, difficulty: "ADVANCED", optimalMoves: 7, levelNumber: 14 },
  "e-3": { title: "DICTIONARY", sector: "Data Structures", xp: 160, difficulty: "ADVANCED", optimalMoves: 8, levelNumber: 15 },
  "f-1": { title: "SEARCH", sector: "Algorithms", xp: 170, difficulty: "ADVANCED", optimalMoves: 10, levelNumber: 16 },
  "f-2": { title: "SORT", sector: "Algorithms", xp: 180, difficulty: "ADVANCED", optimalMoves: 12, levelNumber: 17 },
  "f-3": { title: "PATHFINDING", sector: "Algorithms", xp: 200, difficulty: "ADVANCED", optimalMoves: 15, levelNumber: 18 },
};

export default function LevelPage() {
  const params = useParams();
  const router = useRouter();
  const levelId = params.id as string;
  const { user } = useCurrentUser();
  const gameProgression = useQuery(api.functions.getGameProgression) || [];
  
  const [isPlaying, setIsPlaying] = useState(false);

  // Unified locking logic
  const isLocked = useMemo(() => {
    if (!user) return true;
    if (user.role === "admin") return false;

    const parts = levelId.split("-");
    const sectorKey = parts[0];
    const levelNum = Number.parseInt(parts[1]);
    const sectorIndex = ["a", "b", "c", "d", "e", "f"].indexOf(sectorKey);

    // 1. Premium Check
    const isPremium = user.subscription?.status === "active";
    const isFreeLevel = sectorIndex === 0 || (sectorIndex === 1 && levelNum <= 10);
    if (!isFreeLevel && !isPremium) return true;

    // 2. Progression Check
    if (sectorIndex === 0 && levelNum === 1) return false;

    let prevId = "";
    if (levelNum > 1) {
        prevId = `${sectorKey}-${levelNum - 1}`;
    } else if (sectorIndex > 0) {
        const prevSectorKey = ["a", "b", "c", "d", "e", "f"][sectorIndex - 1];
        prevId = `${prevSectorKey}-20`;
    }

    if (prevId && !gameProgression.some(p => p.gameId === "basic-movement" && p.levelId === prevId && p.completed)) {
        return true;
    }

    return false;
  }, [user, levelId, gameProgression]);

  // Handle unauthorized access
  useEffect(() => {
    if (user && isLocked && !isPlaying) {
      // Small delay to allow data to load
      const timer = setTimeout(() => {
        if (isLocked) router.push("/game-hub");
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [user, isLocked, router, isPlaying]);

  // Get mission data for this level
  const missionData = LEVEL_DATA[levelId] || {
    title: `MISSION ${levelId.toUpperCase()}`,
    sector: "Tactical Training",
    xp: 50,
    difficulty: "TRAINING",
    optimalMoves: 5,
    levelNumber: 0, // Default level number
  };

  // Handle life loss - redirect back to preview
  const handleLifeLoss = () => {
    setIsPlaying(false);
  };

  if (isPlaying) {
    return <CommandCenter levelId={levelId} onLifeLoss={handleLifeLoss} />;
  }

  return (
    <MissionPreview 
      missionData={missionData} 
      onStart={() => setIsPlaying(true)} 
    />
  );
}
