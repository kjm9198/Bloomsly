"use client";

import { CodePlaygroundGame } from "@/components/learning/code-playground-game";

// ==========================================
// DEMO LEVEL CONFIGURATION
// ==========================================

const DEMO_GRID = {
  width: 5,
  height: 5,
  characterStart: { x: 0, y: 4 }, // Bottom left
  characterDirection: "right" as const,
  goals: [{ x: 4, y: 0, type: "flag" }], // Top right
  obstacles: [
    { x: 2, y: 2, type: "wall" },
    { x: 2, y: 3, type: "wall" },
    { x: 3, y: 3, type: "water" },
  ],
  collectibles: [
    { x: 2, y: 4, type: "gem" },
    { x: 4, y: 2, type: "gem" },
  ],
  decorations: [
    { x: 0, y: 0, type: "rock" },
    { x: 4, y: 4, type: "tree" }
  ]
};

const DEMO_STEPS = [
  {
    order: 1,
    instruction: {
      en: "Mission: Collect gems and reach the flag!",
      vi: "Nhiệm vụ: Thu thập đá quý và đến cờ!",
      pl: "Misja: Zbierz klejnoty i dotrzyj do flagi!",
    },
    expectedPattern: "",
    hints: [],
    // Pre-filled code that creates a cool visual path
    starterCode: `# Write your Python code!

# Move to the first gem
for i in range(2):
    move_forward()
collect()

# Navigate around the wall
turn_left()
move_forward()
turn_right()
move_forward()
move_forward()

# Go to the goal
turn_left()
for i in range(3):
    move_forward()
`
  }
];

export function MiniDraggableMission() {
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
        />
    </div>
  );
}
