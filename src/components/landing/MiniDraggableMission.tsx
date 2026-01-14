"use client";

import { CodePlaygroundGame } from "@/components/learning/code-playground-game";

// ==========================================
// DEMO LEVEL CONFIGURATION
// ==========================================

const DEMO_GRID = {
  width: 5,
  height: 5,
  characterStart: { x: 1, y: 1 }, 
  characterDirection: "right" as const,
  goals: [{ x: 3, y: 3, type: "flag" }], 
  obstacles: [],
  collectibles: [],
  decorations: []
};

const DEMO_STEPS = [
  {
    order: 1,
    instruction: {
      en: "Mission: Reach the flag!",
      vi: "Nhiệm vụ: Đến cờ!",
      pl: "Misja: Dotrzyj do flagi!",
    },
    expectedPattern: "",
    hints: [],
    // Empty starter code to simulate fresh terminal
    starterCode: "# Write your code here"
  }
];

export function MiniDraggableMission({ onSuccess }: { onSuccess?: () => void }) {
  return (
    <div className="w-full h-full overflow-hidden rounded-xl bg-[#09090b]">
        <CodePlaygroundGame
            title="Demo Mission"
            description="Try the SPROUTSLY learning environment directly."
            grid={DEMO_GRID}
            steps={DEMO_STEPS}
            solution=""
            availableCommands={["move_forward()", "turn_left()", "turn_right()", "collect()", "for i in range(n):"]}
            successConditions={{ reachGoal: true, collectAll: true }}
            xpReward={100}
            language="en"
            characterSprite="robot"
            theme="space" 
            isEmbedded={true}
            onComplete={(success) => {
              if (success && onSuccess) onSuccess();
            }}
        />
    </div>
  );
}
