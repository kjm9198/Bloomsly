"use client";

import { useRouter, useParams } from "next/navigation";
import { MissionMasteryView } from "@/components/missions/mastery/mission-mastery-view";
import { getMissionWithIntel } from "@/data/friendly-missions";
import { useI18n } from "@/providers/i18n-provider";

export default function MissionLevelPage() {
  const params = useParams();
  const router = useRouter();
  const { locale } = useI18n();
  const missionId = params.id as string;
  
  // Persistence Key
  const PROGRESS_KEY = "sproutly-game-progress";
  
  const mission = getMissionWithIntel(missionId, locale);

  const handleComplete = () => {
    // Save completion
     if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      let fullProgress = saved ? JSON.parse(saved) : {};
      const currentIntel = fullProgress.intel || { readMissions: [] };
      
      if (!currentIntel.readMissions.includes(missionId)) {
        fullProgress = {
          ...fullProgress,
          intel: {
            ...currentIntel,
            readMissions: [...currentIntel.readMissions, missionId]
          }
        };
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(fullProgress));
      }
    }

    // Redirect after short delay
    setTimeout(() => {
        router.push("/missions");
    }, 2000);
  };

  if (!mission) {
     if (typeof window !== 'undefined') {
         router.push("/missions");
     }
     return null;
  }

  return (
    <div className="h-full relative flex flex-col">
      <MissionMasteryView 
          mission={mission}
          onBack={() => router.push("/missions")}
          onComplete={handleComplete}
      />
    </div>
  );
}
