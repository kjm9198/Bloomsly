"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import MissionPreview from "@/components/game/MissionPreview";
import CommandCenter from "@/components/game/CommandCenter";

// Level data mapping
const LEVEL_DATA: Record<string, { title: string; sector: string; xp: number; difficulty: string; optimalMoves: number }> = {
  "a-1": { title: "BABY STEPS", sector: "Single Commands", xp: 20, difficulty: "BEGINNER", optimalMoves: 1 },
  "a-2": { title: "TURN AROUND", sector: "Single Commands", xp: 30, difficulty: "BEGINNER", optimalMoves: 2 },
  "a-3": { title: "SQUARE PATH", sector: "Single Commands", xp: 40, difficulty: "BEGINNER", optimalMoves: 4 },
  "b-1": { title: "CIRCLE ROUTE", sector: "Loops & Patterns", xp: 50, difficulty: "INTERMEDIATE", optimalMoves: 3 },
  "b-2": { title: "SPIRAL PATH", sector: "Loops & Patterns", xp: 60, difficulty: "INTERMEDIATE", optimalMoves: 5 },
  "b-3": { title: "DIAMOND GRID", sector: "Loops & Patterns", xp: 70, difficulty: "INTERMEDIATE", optimalMoves: 6 },
  "c-1": { title: "SENSOR CHECK", sector: "Conditionals", xp: 80, difficulty: "INTERMEDIATE", optimalMoves: 4 },
  "c-2": { title: "HAZARD AVOID", sector: "Conditionals", xp: 90, difficulty: "INTERMEDIATE", optimalMoves: 5 },
  "c-3": { title: "ADAPTIVE PATH", sector: "Conditionals", xp: 100, difficulty: "ADVANCED", optimalMoves: 7 },
  "d-1": { title: "SUBROUTINE A", sector: "Functions", xp: 110, difficulty: "ADVANCED", optimalMoves: 8 },
  "d-2": { title: "NESTED CALLS", sector: "Functions", xp: 120, difficulty: "ADVANCED", optimalMoves: 9 },
  "d-3": { title: "RECURSION", sector: "Functions", xp: 150, difficulty: "ADVANCED", optimalMoves: 10 },
  "e-1": { title: "ARRAY INIT", sector: "Data Structures", xp: 130, difficulty: "ADVANCED", optimalMoves: 6 },
  "e-2": { title: "LIST OPS", sector: "Data Structures", xp: 140, difficulty: "ADVANCED", optimalMoves: 7 },
  "e-3": { title: "DICTIONARY", sector: "Data Structures", xp: 160, difficulty: "ADVANCED", optimalMoves: 8 },
  "f-1": { title: "SEARCH", sector: "Algorithms", xp: 170, difficulty: "ADVANCED", optimalMoves: 10 },
  "f-2": { title: "SORT", sector: "Algorithms", xp: 180, difficulty: "ADVANCED", optimalMoves: 12 },
  "f-3": { title: "PATHFINDING", sector: "Algorithms", xp: 200, difficulty: "ADVANCED", optimalMoves: 15 },
};

export default function LevelPage() {
  const params = useParams();
  const levelId = params.id as string;
  
  const [isPlaying, setIsPlaying] = useState(false);

  // Get mission data for this level
  const missionData = LEVEL_DATA[levelId] || {
    title: `MISSION ${levelId.toUpperCase()}`,
    sector: "Tactical Training",
    xp: 50,
    difficulty: "TRAINING",
    optimalMoves: 5,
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
