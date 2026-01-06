"use client";

import { CodePlaygroundGame } from "@/components/learning/code-playground-game";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, Play, Lightbulb, Code, Target, BookOpen, ChevronRight, Sparkles, Trophy, Zap, Lock, Shield, Users, Settings2, UserPlus, X, Check } from "lucide-react";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Id } from "../../../convex/_generated/dataModel";

// Animated background component with floating particles
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs - subtle and professional */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}

// Educational levels with CLEAR beginner-friendly instructions
const DEMO_LEVELS = [
  // UNIT 1: Basic Movement & Introduction to Loops
  {
    id: "level-1-1",
    title: "🚀 First Steps",
    description: "Learn how to make the robot move forward!",
    // Intro explanation shown BEFORE playing
    intro: {
      concept: "Commands & Loops",
      why: "Computers follow instructions exactly as we write them. But writing the same thing over and over is boring! That's why programmers invented LOOPS - a way to repeat commands automatically.",
      howItWorks: [
        "move_forward() - This command makes the robot take 1 step in the direction it's facing",
        "for i in range(5): - This is a LOOP. It means 'repeat the next line 5 times'",
        "The code UNDER the loop must have 4 spaces before it (this is called indentation)",
      ],
      example: "for i in range(3):\n    move_forward()\n\n# This makes the robot move 3 times!",
    },
    grid: {
      width: 6,
      height: 3,
      characterStart: { x: 0, y: 1 },
      characterDirection: "right" as const,
      goals: [{ x: 5, y: 1, type: "flag" }],
      obstacles: [],
      collectibles: [],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Make the robot reach the flag by moving 5 steps to the right. Use a loop to keep your code short!",
          vi: "Làm robot đến cờ bằng cách di chuyển 5 bước sang phải. Sử dụng vòng lặp để code ngắn gọn!",
          pl: "Spraw, aby robot dotarł do flagi, przesuwając się o 5 kroków w prawo. Użyj pętli!",
        },
        expectedPattern: "for.*range|move_forward",
        hints: [
          {
            en: "💡 Type: for i in range(5):\n    Then on the next line (with 4 spaces): move_forward()",
            vi: "💡 Gõ: for i in range(5):\n    Sau đó ở dòng tiếp (với 4 dấu cách): move_forward()",
            pl: "💡 Wpisz: for i in range(5):\n    Potem w następnej linii (z 4 spacjami): move_forward()",
          },
        ],
        starterCode: "# Make the robot move 5 times\n# Write your loop here:\n\n",
      },
    ],
    solution: "for i in range(5):\n    move_forward()",
    availableCommands: ["move_forward()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 50,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-2",
    title: "🔄 Turn & Move",
    description: "Learn to change direction!",
    intro: {
      concept: "Turning & Direction",
      why: "The robot can only move FORWARD - in the direction it's facing. To go a different way, we need to TURN it first!",
      howItWorks: [
        "turn_right() - Rotates the robot 90° to the right (clockwise)",
        "turn_left() - Rotates the robot 90° to the left (counter-clockwise)",
        "After turning, move_forward() will move in the NEW direction",
        "You can use multiple loops - one for each direction you need to go",
      ],
      example: "# Go right 3 times, then turn and go down 2 times\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 4, y: 4, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 4, y: 0, type: "coin" },
        { x: 4, y: 2, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Go to the bottom-right corner! First go RIGHT 4 times, then TURN to face down, then go FORWARD 4 times.",
          vi: "Đi đến góc dưới bên phải! Đầu tiên đi PHẢI 4 lần, sau đó QUAY xuống, rồi đi TIẾP 4 lần.",
          pl: "Idź do prawego dolnego rogu! Najpierw idź W PRAWO 4 razy, potem SKRĘĆ w dół, potem idź DO PRZODU 4 razy.",
        },
        expectedPattern: "for.*range|turn",
        hints: [
          {
            en: "💡 Use two loops:\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()",
            vi: "💡 Sử dụng hai vòng lặp",
            pl: "💡 Użyj dwóch pętli",
          },
        ],
        starterCode: "# Step 1: Go right 4 times\n\n# Step 2: Turn to face down\n\n# Step 3: Go down 4 times\n\n",
      },
    ],
    solution: "for i in range(4):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 75,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-3",
    title: "🧱 First Obstacle",
    description: "Navigate around walls!",
    intro: {
      concept: "Problem Solving",
      why: "In real programming, we often face obstacles! We need to think ahead and plan our path before writing code.",
      howItWorks: [
        "Walls block your path - you can't move through them!",
        "Plan your route BEFORE coding: count the steps in each direction",
        "turn_left() faces UP when you're going right",
        "turn_right() faces DOWN when you're going right",
      ],
      example: "# To go around a wall on your right:\n# 1. Turn left (face up)\n# 2. Move past the wall\n# 3. Turn right (face original direction)\n# 4. Continue forward",
    },
    grid: {
      width: 6,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 5, y: 2, type: "flag" }],
      obstacles: [
        { x: 3, y: 1, type: "wall" },
        { x: 3, y: 2, type: "wall" },
        { x: 3, y: 3, type: "wall" },
      ],
      collectibles: [
        { x: 3, y: 0, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "There's a wall blocking your way! Go right 3 times, turn UP, go up 2 times to pass the wall, then continue to the flag.",
          vi: "Có tường chặn đường! Đi phải 3 lần, quay LÊN, đi lên 2 lần để qua tường, rồi tiếp tục đến cờ.",
          pl: "Ściana blokuje drogę! Idź w prawo 3 razy, skręć W GÓRĘ, idź w górę 2 razy, potem kontynuuj do flagi.",
        },
        expectedPattern: "for.*range|turn",
        hints: [
          {
            en: "💡 Path: right 3 → turn_left() → up 2 → turn_right() → right 2 → turn_right() → down 2",
            vi: "💡 Đường đi: phải 3 → turn_left() → lên 2 → turn_right() → phải 2 → turn_right() → xuống 2",
            pl: "💡 Ścieżka: prawo 3 → turn_left() → góra 2 → turn_right() → prawo 2 → turn_right() → dół 2",
          },
        ],
        starterCode: "# Go right until the wall\n\n# Turn up and go around\n\n# Continue to the flag\n\n",
      },
    ],
    solution: "for i in range(3):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 100,
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 2: Pattern Recognition & Planning
  {
    id: "level-2-1",
    title: "📐 The L-Shape",
    description: "Make an L-shaped path!",
    intro: {
      concept: "L-Shape Pattern",
      why: "Many paths in programming follow simple shapes. The L-shape is one of the most common - down then right, or right then down!",
      howItWorks: [
        "An L-shape has two parts: a vertical line and a horizontal line",
        "Fire blocks are dangerous - avoid them!",
        "The safe path goes: DOWN first, then RIGHT",
        "Use one loop for down, turn, then another loop for right",
      ],
      example: "# L-shape pattern:\nfor i in range(5):\n    move_forward()  # Go down 5\nturn_left()         # Turn to face right\nfor i in range(5):\n    move_forward()  # Go right 5",
    },
    grid: {
      width: 6,
      height: 6,
      characterStart: { x: 0, y: 0 },
      characterDirection: "down" as const,
      goals: [{ x: 5, y: 5, type: "gem" }],
      obstacles: [
        { x: 1, y: 1, type: "fire" },
        { x: 2, y: 1, type: "fire" },
        { x: 3, y: 1, type: "fire" },
        { x: 4, y: 1, type: "fire" },
        { x: 5, y: 1, type: "fire" },
        { x: 5, y: 2, type: "fire" },
        { x: 5, y: 3, type: "fire" },
        { x: 5, y: 4, type: "fire" },
      ],
      collectibles: [
        { x: 0, y: 2, type: "coin" },
        { x: 0, y: 4, type: "coin" },
        { x: 2, y: 5, type: "coin" },
        { x: 4, y: 5, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Fire blocks the direct paths! Make an L-shape: Go DOWN 5 times, turn LEFT to face right, then go RIGHT 5 times.",
          vi: "Lửa chặn đường! Tạo hình chữ L: Đi XUỐNG 5 lần, quay TRÁI để quay sang phải, rồi đi PHẢI 5 lần.",
          pl: "Ogień blokuje drogę! Zrób kształt L: Idź W DÓŁ 5 razy, skręć W LEWO, potem idź W PRAWO 5 razy.",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Two loops with a turn between them!",
            vi: "💡 Hai vòng lặp với một lần quay giữa chúng!",
            pl: "💡 Dwie pętle z obrotem między nimi!",
          },
        ],
        starterCode: "# Go down 5 times\n\n# Turn to face right\n\n# Go right 5 times\n\n",
      },
    ],
    solution: "for i in range(5):\n    move_forward()\nturn_left()\nfor i in range(5):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 125,
    theme: "dungeon" as const,
    characterSprite: "explorer" as const,
  },
  {
    id: "level-2-2",
    title: "🌀 The Spiral",
    description: "Navigate a spiral maze!",
    intro: {
      concept: "Spiral Patterns",
      why: "Spirals appear everywhere in nature and programming! The key is noticing that the numbers DECREASE as you go inward.",
      howItWorks: [
        "A spiral goes: right → down → left → up → right... (keeps turning the same way)",
        "Each segment gets SHORTER as you go toward the center",
        "Pattern: 6 → 5 → 5 → 3 → 3 → 1 → 1 (see how it decreases?)",
        "Always turn the same direction (right) at each corner",
      ],
      example: "# Spiral inward:\nfor i in range(6): move_forward()  # Right 6\nturn_right()\nfor i in range(5): move_forward()  # Down 5\nturn_right()\n# ... continue the pattern",
    },
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 3, y: 3, type: "gem" }],
      obstacles: [
        { x: 0, y: 1, type: "wall" }, { x: 0, y: 2, type: "wall" }, { x: 0, y: 3, type: "wall" }, 
        { x: 0, y: 4, type: "wall" }, { x: 0, y: 5, type: "wall" }, { x: 0, y: 6, type: "wall" },
        { x: 1, y: 6, type: "wall" }, { x: 2, y: 6, type: "wall" }, { x: 3, y: 6, type: "wall" },
        { x: 4, y: 6, type: "wall" }, { x: 5, y: 6, type: "wall" }, { x: 6, y: 6, type: "wall" },
        { x: 6, y: 5, type: "wall" }, { x: 6, y: 4, type: "wall" }, { x: 6, y: 3, type: "wall" },
        { x: 6, y: 2, type: "wall" }, { x: 6, y: 1, type: "wall" },
        { x: 2, y: 1, type: "wall" }, { x: 2, y: 2, type: "wall" }, { x: 2, y: 3, type: "wall" }, { x: 2, y: 4, type: "wall" },
        { x: 3, y: 4, type: "wall" }, { x: 4, y: 4, type: "wall" },
        { x: 4, y: 3, type: "wall" }, { x: 4, y: 2, type: "wall" },
      ],
      collectibles: [
        { x: 3, y: 0, type: "star" },
        { x: 5, y: 0, type: "star" },
        { x: 5, y: 4, type: "star" },
        { x: 1, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Follow the spiral inward! Pattern: right 6, turn, down 5, turn, left 5, turn, up 3, turn, right 3, turn, down 1, turn, left 1",
          vi: "Đi theo đường xoắn! Mẫu: phải 6, quay, xuống 5, quay, trái 5, quay, lên 3, quay, phải 3, quay, xuống 1, quay, trái 1",
          pl: "Podążaj spiralą! Wzór: prawo 6, skręć, dół 5, skręć, lewo 5, skręć, góra 3, skręć, prawo 3, skręć, dół 1, skręć, lewo 1",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 After each loop, add turn_right(). The pattern is: 6, 5, 5, 3, 3, 1, 1",
            vi: "💡 Sau mỗi vòng lặp, thêm turn_right(). Mẫu là: 6, 5, 5, 3, 3, 1, 1",
            pl: "💡 Po każdej pętli dodaj turn_right(). Wzór: 6, 5, 5, 3, 3, 1, 1",
          },
        ],
        starterCode: "# Follow the spiral: 6, 5, 5, 3, 3, 1, 1\n# Turn right after each segment\n\n",
      },
    ],
    solution: "for i in range(6):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nmove_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 175,
    theme: "dungeon" as const,
    characterSprite: "explorer" as const,
  },

  // UNIT 3: Problem Solving & Optimization
  {
    id: "level-3-1",
    title: "🏃 The Shortcut",
    description: "Find the best path!",
    intro: {
      concept: "Path Optimization",
      why: "Good programmers don't just find A solution - they find the BEST solution! Sometimes there are multiple paths, and you need to choose wisely.",
      howItWorks: [
        "Fire is blocking the middle path - you MUST go around",
        "You can go UP (through row 1) or DOWN (through row 5)",
        "The TOP path has 2 gems 💎 worth more points!",
        "Plan: right 2 → up 2 → right 3 → down 2 → right 1",
      ],
      example: "# Think before coding!\n# Top path collects gems\n# Bottom path is longer\n# Choose the top path for max points!",
    },
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 3, type: "flag" }],
      obstacles: [
        { x: 2, y: 0, type: "rock" },
        { x: 2, y: 1, type: "rock" },
        { x: 3, y: 3, type: "fire" },
        { x: 2, y: 5, type: "water" },
        { x: 2, y: 6, type: "water" },
        { x: 4, y: 5, type: "water" },
        { x: 4, y: 6, type: "water" },
      ],
      collectibles: [
        { x: 1, y: 1, type: "gem" },
        { x: 5, y: 1, type: "gem" },
        { x: 3, y: 5, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Fire blocks the middle! Go UP to collect gems: right 2, turn up, up 2, turn right, right 3, turn down, down 2, turn left, right 1",
          vi: "Lửa chặn giữa! Đi LÊN để lấy ngọc: phải 2, quay lên, lên 2, quay phải, phải 3, quay xuống, xuống 2, quay trái, phải 1",
          pl: "Ogień blokuje środek! Idź W GÓRĘ po klejnoty: prawo 2, skręć w górę, góra 2, skręć prawo, prawo 3, skręć dół, dół 2, skręć lewo, prawo 1",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Take the top path: right 2, up 2, right 3, down 2, right 1",
            vi: "💡 Đi đường trên: phải 2, lên 2, phải 3, xuống 2, phải 1",
            pl: "💡 Idź górą: prawo 2, góra 2, prawo 3, dół 2, prawo 1",
          },
        ],
        starterCode: "# Take the top path to get gems!\n# right 2 → up 2 → right 3 → down 2 → right 1\n\n",
      },
    ],
    solution: "for i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 150,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-3-2",
    title: "🧩 The Zigzag",
    description: "Master the zigzag pattern!",
    intro: {
      concept: "Zigzag Patterns",
      why: "Zigzags are everywhere - from mountain roads to circuit boards! The key is finding the REPEATING pattern.",
      howItWorks: [
        "A zigzag alternates: down-right, up-right, down-right, up-right...",
        "Notice the PATTERN: go vertical, then horizontal, repeat",
        "Each 'zig' or 'zag' is the same length (2 steps)",
        "The pattern: down 2, right 2, up 2, right 2, down 2, right 2...",
      ],
      example: "# Zigzag pattern repeats!\nturn_right()  # Face down\nfor i in range(2): move_forward()\nturn_left()   # Face right\nfor i in range(2): move_forward()\n# Repeat for each zig and zag",
    },
    grid: {
      width: 8,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 2, type: "gem" }],
      obstacles: [
        { x: 1, y: 0, type: "wall" }, { x: 1, y: 1, type: "wall" }, { x: 1, y: 2, type: "wall" },
        { x: 3, y: 2, type: "wall" }, { x: 3, y: 3, type: "wall" }, { x: 3, y: 4, type: "wall" },
        { x: 5, y: 0, type: "wall" }, { x: 5, y: 1, type: "wall" }, { x: 5, y: 2, type: "wall" },
      ],
      collectibles: [
        { x: 2, y: 4, type: "star" },
        { x: 4, y: 0, type: "star" },
        { x: 6, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Navigate the zigzag! Pattern: down 2, right 2, up 4, right 2, down 4, right 2, up 2, right 1",
          vi: "Đi zigzag! Mẫu: xuống 2, phải 2, lên 4, phải 2, xuống 4, phải 2, lên 2, phải 1",
          pl: "Nawiguj zygzakiem! Wzór: dół 2, prawo 2, góra 4, prawo 2, dół 4, prawo 2, góra 2, prawo 1",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Start by turning right (to face down), then follow the zigzag pattern",
            vi: "💡 Bắt đầu bằng cách quay phải (để quay xuống), sau đó theo mẫu zigzag",
            pl: "💡 Zacznij od skrętu w prawo (aby stanąć twarzą w dół), potem podążaj za wzorem zygzaka",
          },
        ],
        starterCode: "# Zigzag through the maze!\n# down 2, right 2, up 4, right 2, down 4, right 2, up 2, right 1\n\n",
      },
    ],
    solution: "turn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(4):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 200,
    theme: "space" as const,
    characterSprite: "astronaut" as const,
  },

  // UNIT 4: Advanced Challenges
  {
    id: "level-4-1",
    title: "🏆 The Gauntlet",
    description: "The final challenge!",
    intro: {
      concept: "Putting It All Together",
      why: "This is your final test! You'll need everything you've learned: loops, turns, path planning, and pattern recognition.",
      howItWorks: [
        "Multiple obstacles block the middle path",
        "Choose your path: TOP (row 2) has gems, BOTTOM (row 6) has stars",
        "Both paths work, but the top path is shorter!",
        "TOP path: up 2 → right 8 → down 2",
      ],
      example: "# Recommended: Take the top path!\nturn_left()  # Face up\nfor i in range(2): move_forward()\nturn_right()  # Face right\nfor i in range(8): move_forward()\nturn_right()  # Face down\nfor i in range(2): move_forward()",
    },
    grid: {
      width: 9,
      height: 9,
      characterStart: { x: 0, y: 4 },
      characterDirection: "right" as const,
      goals: [{ x: 8, y: 4, type: "gem" }],
      obstacles: [
        { x: 2, y: 0, type: "fire" }, { x: 2, y: 1, type: "fire" },
        { x: 4, y: 0, type: "water" }, { x: 4, y: 1, type: "water" }, { x: 4, y: 2, type: "water" },
        { x: 6, y: 0, type: "fire" }, { x: 6, y: 1, type: "fire" },
        { x: 2, y: 3, type: "wall" }, { x: 2, y: 4, type: "wall" }, { x: 2, y: 5, type: "wall" },
        { x: 4, y: 4, type: "lava" },
        { x: 6, y: 3, type: "wall" }, { x: 6, y: 4, type: "wall" }, { x: 6, y: 5, type: "wall" },
        { x: 2, y: 7, type: "fire" }, { x: 2, y: 8, type: "fire" },
        { x: 4, y: 6, type: "water" }, { x: 4, y: 7, type: "water" }, { x: 4, y: 8, type: "water" },
        { x: 6, y: 7, type: "fire" }, { x: 6, y: 8, type: "fire" },
      ],
      collectibles: [
        { x: 1, y: 2, type: "gem" },
        { x: 3, y: 2, type: "gem" },
        { x: 5, y: 2, type: "gem" },
        { x: 7, y: 2, type: "gem" },
        { x: 1, y: 6, type: "star" },
        { x: 3, y: 6, type: "star" },
        { x: 5, y: 6, type: "star" },
        { x: 7, y: 6, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Final challenge! Take the top path: turn_left (face up), up 2, turn_right (face right), right 8, turn_right (face down), down 2",
          vi: "Thử thách cuối! Đi đường trên: turn_left (quay lên), lên 2, turn_right (quay phải), phải 8, turn_right (quay xuống), xuống 2",
          pl: "Ostatnie wyzwanie! Górna ścieżka: turn_left (w górę), góra 2, turn_right (w prawo), prawo 8, turn_right (w dół), dół 2",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Simple path: turn_left(), up 2, turn_right(), right 8, turn_right(), down 2",
            vi: "💡 Đường đơn giản: turn_left(), lên 2, turn_right(), phải 8, turn_right(), xuống 2",
            pl: "💡 Prosta ścieżka: turn_left(), góra 2, turn_right(), prawo 8, turn_right(), dół 2",
          },
        ],
        starterCode: "# The Final Challenge!\n# Path: up 2, right 8, down 2\n\n",
      },
    ],
    solution: "turn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 300,
    theme: "dungeon" as const,
    characterSprite: "explorer" as const,
  },

  // ========================================
  // ADDITIONAL LEVELS - More challenges!
  // ========================================

  // UNIT 2 EXPANSION: Pattern Recognition - Level 5
  {
    id: "level-2-3",
    title: "📐 Spiral Inward",
    description: "Learn to move in a spiral pattern!",
    intro: {
      concept: "Spiral Patterns",
      why: "Spirals are everywhere in nature and programming! From snail shells to file system traversal, understanding spiral patterns helps you think in new ways.",
      howItWorks: [
        "A spiral gets smaller each time you complete a 'layer'",
        "Start by going right 4 steps, then down 3, left 3, up 2",
        "Each side of the spiral is one step shorter than the last",
        "Use loops with decreasing ranges to create the spiral",
      ],
      example: "# Spiral pattern\nfor i in range(4): move_forward()  # Right 4\nturn_right()\nfor i in range(3): move_forward()  # Down 3\nturn_right()\nfor i in range(3): move_forward()  # Left 3",
    },
    grid: {
      width: 6,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 2, y: 2, type: "gem" }],
      obstacles: [],
      collectibles: [
        { x: 4, y: 0, type: "star" },
        { x: 4, y: 3, type: "star" },
        { x: 1, y: 3, type: "star" },
        { x: 1, y: 1, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Create a clockwise spiral: right 4, down 3, left 3, up 2, right 2, down 1 to reach the gem!",
          vi: "Tạo xoắn ốc theo chiều kim đồng hồ: phải 4, xuống 3, trái 3, lên 2, phải 2, xuống 1!",
          pl: "Stwórz spiralę zgodną z ruchem wskazówek zegara: prawo 4, dół 3, lewo 3, góra 2, prawo 2, dół 1!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 After each segment, turn_right() to change direction",
            vi: "💡 Sau mỗi đoạn, turn_right() để đổi hướng",
            pl: "💡 Po każdym segmencie użyj turn_right() aby zmienić kierunek",
          },
        ],
        starterCode: "# Spiral inward: right 4, down 3, left 3, up 2, right 2, down 1\n\n",
      },
    ],
    solution: "for i in range(4): move_forward()\nturn_right()\nfor i in range(3): move_forward()\nturn_right()\nfor i in range(3): move_forward()\nturn_right()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(2): move_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 120,
    theme: "galaxy" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 3 EXPANSION: Problem Solving - Level 7
  {
    id: "level-3-3",
    title: "🧩 The Shortcut",
    description: "Find the optimal path through obstacles!",
    intro: {
      concept: "Path Optimization",
      why: "Good programmers don't just find ANY solution - they find the BEST solution. This means using fewer steps, less code, or faster execution.",
      howItWorks: [
        "There are multiple paths to the goal",
        "The obvious path has many obstacles",
        "Look for shortcuts that go around the obstacles",
        "Sometimes going a bit longer saves you from complicated turns",
      ],
      example: "# Sometimes the 'longer' path is actually easier!\n# Direct: lots of turns\n# Shortcut: up 2, right 6, down 2",
    },
    grid: {
      width: 8,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 2, type: "flag" }],
      obstacles: [
        { x: 2, y: 2, type: "wall" }, { x: 3, y: 2, type: "wall" }, { x: 4, y: 2, type: "wall" }, { x: 5, y: 2, type: "wall" },
        { x: 2, y: 1, type: "fire" }, { x: 2, y: 3, type: "fire" },
        { x: 5, y: 1, type: "water" }, { x: 5, y: 3, type: "water" },
      ],
      collectibles: [
        { x: 1, y: 0, type: "gem" },
        { x: 6, y: 0, type: "gem" },
        { x: 3, y: 4, type: "star" },
        { x: 4, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "The middle path is blocked! Go around: up 2, right 7, down 2 - or find your own shortcut!",
          vi: "Đường giữa bị chặn! Đi vòng: lên 2, phải 7, xuống 2 - hoặc tìm đường tắt!",
          pl: "Środkowa ścieżka jest zablokowana! Obejdź: góra 2, prawo 7, dół 2 - lub znajdź własny skrót!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 The top path (row 0) is clear! Go up 2, right 7, down 2",
            vi: "💡 Đường phía trên (hàng 0) trống! Lên 2, phải 7, xuống 2",
            pl: "💡 Górna ścieżka (rząd 0) jest pusta! Góra 2, prawo 7, dół 2",
          },
        ],
        starterCode: "# Find the best path around the obstacles!\n# Hint: up 2, right 7, down 2\n\n",
      },
    ],
    solution: "turn_left()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(7): move_forward()\nturn_right()\nfor i in range(2): move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 150,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 4 EXPANSION: Advanced - Level 9
  {
    id: "level-4-2",
    title: "🏆 Diamond Collector",
    description: "Collect all diamonds and reach the goal!",
    intro: {
      concept: "Multi-Objective Challenges",
      why: "Real programs often need to accomplish multiple goals at once. You need to plan a route that visits all required locations.",
      howItWorks: [
        "You must collect ALL 4 diamonds before reaching the flag",
        "The diamonds are at the corners of a square",
        "Plan your route to visit all 4 corners efficiently",
        "The flag is in the center - end there after collecting all diamonds",
      ],
      example: "# Visit all 4 corners then center\n# Corner 1 → Corner 2 → Corner 3 → Corner 4 → Center",
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 2, y: 2, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 4, y: 0, type: "gem" },
        { x: 4, y: 4, type: "gem" },
        { x: 0, y: 4, type: "gem" },
        { x: 2, y: 0, type: "star" },
        { x: 2, y: 4, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Collect all gems! Route: start → right to (4,0) → down to (4,4) → left to (0,4) → up to center (2,2)",
          vi: "Thu thập tất cả đá quý! Lộ trình: bắt đầu → phải đến (4,0) → xuống (4,4) → trái (0,4) → lên trung tâm (2,2)",
          pl: "Zbierz wszystkie klejnoty! Trasa: start → prawo do (4,0) → dół do (4,4) → lewo do (0,4) → góra do centrum (2,2)",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Right 4, down 4, left 4, up 2, right 2 - this visits all corners!",
            vi: "💡 Phải 4, xuống 4, trái 4, lên 2, phải 2 - đi qua tất cả góc!",
            pl: "💡 Prawo 4, dół 4, lewo 4, góra 2, prawo 2 - odwiedza wszystkie rogi!",
          },
        ],
        starterCode: "# Collect all gems, then reach the center flag!\n# Right 4, Down 4, Left 4, Up 2, Right 2\n\n",
      },
    ],
    solution: "for i in range(4): move_forward()\nturn_right()\nfor i in range(4): move_forward()\nturn_right()\nfor i in range(4): move_forward()\nturn_right()\nfor i in range(2): move_forward()\nturn_right()\nfor i in range(2): move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 250,
    theme: "crystal" as const,
    characterSprite: "explorer" as const,
  },

  // UNIT 4 EXPANSION: Advanced - Level 10
  {
    id: "level-4-3",
    title: "🏆 Master Challenge",
    description: "The ultimate test of your coding skills!",
    intro: {
      concept: "Everything Combined",
      why: "This is the master challenge! You'll need loops, precise turns, pattern recognition, and path optimization all in one solution.",
      howItWorks: [
        "Navigate through a complex maze with obstacles",
        "Multiple collectibles are scattered throughout",
        "You need to reach the goal at the end",
        "Use everything you've learned to succeed!",
      ],
      example: "# Plan your route carefully!\n# Watch for patterns you can loop\n# Sometimes backing up and retrying is part of coding!",
    },
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 3, type: "gem" }],
      obstacles: [
        { x: 1, y: 1, type: "wall" }, { x: 2, y: 1, type: "wall" },
        { x: 1, y: 5, type: "wall" }, { x: 2, y: 5, type: "wall" },
        { x: 3, y: 2, type: "fire" }, { x: 3, y: 3, type: "fire" }, { x: 3, y: 4, type: "fire" },
        { x: 4, y: 1, type: "water" }, { x: 5, y: 1, type: "water" },
        { x: 4, y: 5, type: "water" }, { x: 5, y: 5, type: "water" },
      ],
      collectibles: [
        { x: 1, y: 0, type: "star" },
        { x: 5, y: 0, type: "star" },
        { x: 1, y: 6, type: "star" },
        { x: 5, y: 6, type: "star" },
        { x: 3, y: 0, type: "gem" },
        { x: 3, y: 6, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Master Challenge! Navigate to the gem. The middle is blocked - go around using the top path: up 3, right 6, down 3",
          vi: "Thử thách Master! Đến viên ngọc. Giữa bị chặn - đi đường trên: lên 3, phải 6, xuống 3",
          pl: "Wyzwanie Mistrzowskie! Dotrzyj do klejnotu. Środek zablokowany - idź górą: góra 3, prawo 6, dół 3",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Top path is safest: turn_left(), up 3, turn_right(), right 6, turn_right(), down 3",
            vi: "💡 Đường trên an toàn nhất: turn_left(), lên 3, turn_right(), phải 6, turn_right(), xuống 3",
            pl: "💡 Górna ścieżka jest najbezpieczniejsza: turn_left(), góra 3, turn_right(), prawo 6, turn_right(), dół 3",
          },
        ],
        starterCode: "# The Master Challenge!\n# Navigate around obstacles to reach the goal\n# Try: up 3, right 6, down 3\n\n",
      },
    ],
    solution: "turn_left()\nfor i in range(3): move_forward()\nturn_right()\nfor i in range(6): move_forward()\nturn_right()\nfor i in range(3): move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 400,
    theme: "dungeon" as const,
    characterSprite: "explorer" as const,
  },

  // ========================================
  // NEW LEVELS - EXPANDED CURRICULUM
  // ========================================

  // ===== BASIC MOVEMENT EXPANSION (Unit 1 - indices 12-16) =====
  {
    id: "level-1-4",
    title: "🐣 Baby Steps",
    description: "Your very first command - just move forward once!",
    intro: {
      concept: "Single Commands",
      why: "Before we can run, we must learn to walk! Every programmer starts with the simplest command possible.",
      howItWorks: [
        "move_forward() - Makes the robot take ONE step forward",
        "The robot moves in the direction it's facing (the arrow shows the direction)",
        "Press 'Run Code' to execute your command",
        "Watch the robot move to the flag!",
      ],
      example: "move_forward()\n\n# This single command moves the robot 1 step!",
    },
    grid: {
      width: 3,
      height: 1,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 1, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Type move_forward() and press Run! The robot will move 1 step to reach the flag.",
          vi: "Gõ move_forward() và nhấn Chạy! Robot sẽ di chuyển 1 bước đến cờ.",
          pl: "Wpisz move_forward() i naciśnij Uruchom! Robot przesunie się o 1 krok do flagi.",
        },
        expectedPattern: "move_forward",
        hints: [
          {
            en: "💡 Just type: move_forward()",
            vi: "💡 Chỉ cần gõ: move_forward()",
            pl: "💡 Po prostu wpisz: move_forward()",
          },
        ],
        starterCode: "# Your first code! Type the command below:\n",
      },
    ],
    solution: "move_forward()",
    availableCommands: ["move_forward()"],
    successConditions: { reachGoal: true },
    xpReward: 20,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-5",
    title: "🚶 Walking Straight",
    description: "Practice moving multiple times in a row!",
    intro: {
      concept: "Sequential Commands",
      why: "You can write multiple commands! Each command runs one after another, from top to bottom.",
      howItWorks: [
        "Write commands on separate lines",
        "The robot executes them in order: first line, then second line, etc.",
        "Each move_forward() moves ONE step",
        "Count the steps needed and write that many commands!",
      ],
      example: "move_forward()\nmove_forward()\nmove_forward()\n\n# Three commands = three steps!",
    },
    grid: {
      width: 4,
      height: 1,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 3, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [{ x: 1, y: 0, type: "coin" }],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Write move_forward() THREE times to reach the flag! Put each command on its own line.",
          vi: "Viết move_forward() BA lần để đến cờ! Đặt mỗi lệnh trên một dòng riêng.",
          pl: "Napisz move_forward() TRZY razy, aby dotrzeć do flagi! Każde polecenie w osobnej linii.",
        },
        expectedPattern: "move_forward",
        hints: [
          {
            en: "💡 Write move_forward() on line 1, then again on line 2, then again on line 3",
            vi: "💡 Viết move_forward() ở dòng 1, sau đó lại ở dòng 2, rồi ở dòng 3",
            pl: "💡 Napisz move_forward() w linii 1, potem znowu w linii 2, potem w linii 3",
          },
        ],
        starterCode: "# Move 3 times - write the command 3 times:\n",
      },
    ],
    solution: "move_forward()\nmove_forward()\nmove_forward()",
    availableCommands: ["move_forward()"],
    successConditions: { reachGoal: true },
    xpReward: 30,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-6",
    title: "↪️ Your First Turn",
    description: "Learn to change direction!",
    intro: {
      concept: "Turning",
      why: "The robot can only move FORWARD. To go sideways, we need to TURN first, then move!",
      howItWorks: [
        "turn_right() - Rotates the robot 90° clockwise (like a clock hand)",
        "turn_left() - Rotates the robot 90° counter-clockwise",
        "After turning, move_forward() goes in the NEW direction",
        "The robot starts facing RIGHT. Turn right = face DOWN",
      ],
      example: "turn_right()    # Now facing down\nmove_forward()  # Move down\n\n# Two commands: turn then move!",
    },
    grid: {
      width: 3,
      height: 3,
      characterStart: { x: 1, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 1, y: 1, type: "flag" }],
      obstacles: [],
      collectibles: [],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "The flag is BELOW you! Turn right (to face down), then move forward once.",
          vi: "Cờ ở DƯỚI bạn! Quay phải (để quay xuống), sau đó di chuyển tiến một lần.",
          pl: "Flaga jest PONIŻEJ! Skręć w prawo (aby stanąć twarzą w dół), potem idź do przodu raz.",
        },
        expectedPattern: "turn.*move",
        hints: [
          {
            en: "💡 First: turn_right() Then: move_forward()",
            vi: "💡 Đầu tiên: turn_right() Sau đó: move_forward()",
            pl: "💡 Najpierw: turn_right() Potem: move_forward()",
          },
        ],
        starterCode: "# Turn to face down, then move:\n",
      },
    ],
    solution: "turn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_right()", "turn_left()"],
    successConditions: { reachGoal: true },
    xpReward: 35,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-7",
    title: "🔲 The Square Corner",
    description: "Navigate an L-shaped path!",
    intro: {
      concept: "Combining Movement & Turns",
      why: "Real paths aren't always straight! Now you'll combine moving AND turning to navigate corners.",
      howItWorks: [
        "First, move right to reach the corner",
        "Then, turn right to face downward",
        "Finally, move down to reach the flag",
        "Think of it like walking through a hallway with a turn!",
      ],
      example: "move_forward()  # Go right\nmove_forward()  # Go right again\nturn_right()    # Turn to face down\nmove_forward()  # Go down",
    },
    grid: {
      width: 4,
      height: 3,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 2, y: 2, type: "flag" }],
      obstacles: [],
      collectibles: [{ x: 2, y: 0, type: "star" }],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Go RIGHT 2 steps, then TURN RIGHT, then go DOWN 2 steps to reach the flag!",
          vi: "Đi PHẢI 2 bước, sau đó QUAY PHẢI, rồi đi XUỐNG 2 bước để đến cờ!",
          pl: "Idź W PRAWO 2 kroki, potem SKRĘĆ W PRAWO, potem idź W DÓŁ 2 kroki do flagi!",
        },
        expectedPattern: "move_forward|turn_right",
        hints: [
          {
            en: "💡 Write: move_forward() twice, then turn_right(), then move_forward() twice more",
            vi: "💡 Viết: move_forward() hai lần, sau đó turn_right(), rồi move_forward() hai lần nữa",
            pl: "💡 Napisz: move_forward() dwa razy, potem turn_right(), potem move_forward() jeszcze dwa razy",
          },
        ],
        starterCode: "# Right 2, Turn, Down 2:\n",
      },
    ],
    solution: "move_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_right()", "turn_left()"],
    successConditions: { reachGoal: true },
    xpReward: 40,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-1-8",
    title: "🔁 Loop Introduction",
    description: "Learn the magic of loops - repeat without retyping!",
    intro: {
      concept: "For Loops",
      why: "Writing the same command 10 times is boring! Loops let you repeat code automatically - a programmer's best friend!",
      howItWorks: [
        "for i in range(5): - Means 'repeat the next line 5 times'",
        "The indented code (4 spaces before it) is what gets repeated",
        "range(5) = repeat 5 times, range(3) = repeat 3 times",
        "This saves you from writing move_forward() many times!",
      ],
      example: "for i in range(4):\n    move_forward()\n\n# This runs move_forward() 4 times!\n# Same as writing move_forward() 4 separate times!",
    },
    grid: {
      width: 5,
      height: 1,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 4, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [{ x: 2, y: 0, type: "coin" }],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Use a loop to move 4 times! Type: for i in range(4): then press Enter and add 4 spaces before move_forward()",
          vi: "Dùng vòng lặp để di chuyển 4 lần! Gõ: for i in range(4): sau đó nhấn Enter và thêm 4 dấu cách trước move_forward()",
          pl: "Użyj pętli, aby ruszyć się 4 razy! Wpisz: for i in range(4): potem Enter i 4 spacje przed move_forward()",
        },
        expectedPattern: "for.*range.*4",
        hints: [
          {
            en: "💡 for i in range(4):\n    move_forward()\n\nDon't forget the 4 spaces!",
            vi: "💡 for i in range(4):\n    move_forward()\n\nĐừng quên 4 dấu cách!",
            pl: "💡 for i in range(4):\n    move_forward()\n\nNie zapomnij o 4 spacjach!",
          },
        ],
        starterCode: "# Use a loop to move 4 times:\n",
      },
    ],
    solution: "for i in range(4):\n    move_forward()",
    availableCommands: ["move_forward()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 50,
    theme: "forest" as const,
    characterSprite: "robot" as const,
  },

  // ===== PATTERN RECOGNITION EXPANSION (Unit 2 - indices 17-19) =====
  {
    id: "level-2-4",
    title: "🔢 Count & Move",
    description: "Practice counting steps in different directions!",
    intro: {
      concept: "Planning Ahead",
      why: "Good programmers plan before they code! Count the steps in each direction before writing your loops.",
      howItWorks: [
        "Look at the grid and count: How many steps right? How many down?",
        "Write a loop for each direction",
        "Remember to turn between directions!",
        "Tip: Count the squares between the robot and the goal",
      ],
      example: "# Count: 3 right, then 2 down\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    },
    grid: {
      width: 6,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 4, y: 3, type: "gem" }],
      obstacles: [],
      collectibles: [
        { x: 2, y: 0, type: "coin" },
        { x: 4, y: 0, type: "coin" },
        { x: 4, y: 1, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Count the steps: Go RIGHT 4 steps, then DOWN 3 steps. Use two loops!",
          vi: "Đếm các bước: Đi PHẢI 4 bước, sau đó XUỐNG 3 bước. Dùng hai vòng lặp!",
          pl: "Policz kroki: Idź W PRAWO 4 kroki, potem W DÓŁ 3 kroki. Użyj dwóch pętli!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 First loop: for i in range(4): move_forward()\nThen: turn_right()\nSecond loop: for i in range(3): move_forward()",
            vi: "💡 Vòng lặp 1: for i in range(4): move_forward()\nSau đó: turn_right()\nVòng lặp 2: for i in range(3): move_forward()",
            pl: "💡 Pierwsza pętla: for i in range(4): move_forward()\nPotem: turn_right()\nDruga pętla: for i in range(3): move_forward()",
          },
        ],
        starterCode: "# Count the steps: right 4, down 3\n",
      },
    ],
    solution: "for i in range(4):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 80,
    theme: "space" as const,
    characterSprite: "astronaut" as const,
  },
  {
    id: "level-2-5",
    title: "📦 Box Pattern",
    description: "Walk around a square!",
    intro: {
      concept: "Square Pattern",
      why: "A square has 4 equal sides and 4 turns. This pattern appears in many real programs!",
      howItWorks: [
        "Walk around a square: side → turn → side → turn → side → turn → side",
        "Each side is 3 steps long",
        "Always turn in the same direction (right)",
        "After 4 sides and 4 turns, you're back where you started!",
      ],
      example: "# Walk one side then turn - repeat 4 times\nfor i in range(3):\n    move_forward()\nturn_right()\n# Repeat this 3 more times!",
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 0, y: 0, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 3, y: 0, type: "star" },
        { x: 3, y: 3, type: "star" },
        { x: 0, y: 3, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Walk in a complete square (3 steps per side) and return to start! Collect all stars along the way.",
          vi: "Đi thành một hình vuông hoàn chỉnh (3 bước mỗi cạnh) và quay về điểm xuất phát! Thu thập tất cả ngôi sao.",
          pl: "Przejdź cały kwadrat (3 kroki na stronę) i wróć na start! Zbierz wszystkie gwiazdy po drodze.",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Repeat 4 times: go 3 steps, then turn right",
            vi: "💡 Lặp lại 4 lần: đi 3 bước, rồi quay phải",
            pl: "💡 Powtórz 4 razy: idź 3 kroki, potem skręć w prawo",
          },
        ],
        starterCode: "# Walk a square: 4 sides, each 3 steps\n# After each side, turn right\n",
      },
    ],
    solution: "for i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_right()", "turn_left()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 100,
    theme: "space" as const,
    characterSprite: "astronaut" as const,
  },
  {
    id: "level-2-6",
    title: "🪜 Staircase",
    description: "Climb the stairs step by step!",
    intro: {
      concept: "Staircase Pattern",
      why: "Stairs are a repeating pattern: go horizontal, then vertical, repeat! Finding patterns saves coding time.",
      howItWorks: [
        "Each 'stair' is: 1 step right + 1 step down",
        "The pattern repeats for each stair",
        "Notice how the same two moves repeat",
        "Count the stairs: right, down, right, down...",
      ],
      example: "# One stair = right 1, turn, down 1\nmove_forward()  # Right\nturn_right()\nmove_forward()  # Down\nturn_left()     # Face right again",
    },
    grid: {
      width: 5,
      height: 5,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 4, y: 4, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 1, y: 1, type: "coin" },
        { x: 2, y: 2, type: "coin" },
        { x: 3, y: 3, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Climb down the stairs! Pattern: right 1, down 1, right 1, down 1... Repeat until you reach the flag!",
          vi: "Leo xuống cầu thang! Mẫu: phải 1, xuống 1, phải 1, xuống 1... Lặp lại cho đến khi đến cờ!",
          pl: "Zejdź po schodach! Wzór: prawo 1, dół 1, prawo 1, dół 1... Powtarzaj aż dotrzesz do flagi!",
        },
        expectedPattern: "move_forward|turn",
        hints: [
          {
            en: "💡 Pattern: move_forward(), turn_right(), move_forward(), turn_left() - repeat this 4 times!",
            vi: "💡 Mẫu: move_forward(), turn_right(), move_forward(), turn_left() - lặp lại 4 lần!",
            pl: "💡 Wzór: move_forward(), turn_right(), move_forward(), turn_left() - powtórz 4 razy!",
          },
        ],
        starterCode: "# Staircase pattern: right, down, right, down...\n",
      },
    ],
    solution: "move_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 110,
    theme: "dungeon" as const,
    characterSprite: "explorer" as const,
  },

  // ===== PROBLEM SOLVING EXPANSION (Unit 3 - indices 20-22) =====
  {
    id: "level-3-4",
    title: "🚧 Obstacle Course",
    description: "Navigate around multiple obstacles!",
    intro: {
      concept: "Obstacle Avoidance",
      why: "In real programming, we often face obstacles. Learning to navigate around them is key to solving problems!",
      howItWorks: [
        "Rocks and walls block your path - plan around them!",
        "Look for gaps between obstacles",
        "Sometimes the longer path is the only path",
        "Plan your entire route before coding",
      ],
      example: "# When blocked, go around:\n# Instead of straight, go up + over + down\nturn_left()\nmove_forward()\nturn_right()\n# ... continue around",
    },
    grid: {
      width: 7,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 2, type: "flag" }],
      obstacles: [
        { x: 2, y: 1, type: "rock" },
        { x: 2, y: 2, type: "rock" },
        { x: 2, y: 3, type: "rock" },
        { x: 4, y: 0, type: "wall" },
        { x: 4, y: 1, type: "wall" },
        { x: 4, y: 2, type: "wall" },
      ],
      collectibles: [
        { x: 3, y: 4, type: "star" },
        { x: 5, y: 3, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Two walls block your way! Go around the bottom: right 2, down 2, right 2, up 1, right 2",
          vi: "Hai bức tường chặn đường! Đi vòng phía dưới: phải 2, xuống 2, phải 2, lên 1, phải 2",
          pl: "Dwie ściany blokują drogę! Obejdź dołem: prawo 2, dół 2, prawo 2, góra 1, prawo 2",
        },
        expectedPattern: "for.*range|move_forward",
        hints: [
          {
            en: "💡 Path: right 2, turn down, down 2, turn right, right 2, turn up, up 1, turn right, right 2",
            vi: "💡 Đường: phải 2, quay xuống, xuống 2, quay phải, phải 2, quay lên, lên 1, quay phải, phải 2",
            pl: "💡 Ścieżka: prawo 2, skręć dół, dół 2, skręć prawo, prawo 2, skręć góra, góra 1, skręć prawo, prawo 2",
          },
        ],
        starterCode: "# Navigate around the obstacles!\n",
      },
    ],
    solution: "for i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nmove_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 130,
    theme: "dungeon" as const,
    characterSprite: "explorer" as const,
  },
  {
    id: "level-3-5",
    title: "💎 Gem Hunter",
    description: "Plan a route to collect all gems!",
    intro: {
      concept: "Multi-Goal Planning",
      why: "Real programs often have multiple objectives. You need to find a path that achieves ALL goals efficiently!",
      howItWorks: [
        "You must collect ALL gems before reaching the flag",
        "Plan a route that visits each gem",
        "The order matters - some routes are shorter!",
        "Visualize the path before writing code",
      ],
      example: "# Visit each gem in order:\n# Start → Gem 1 → Gem 2 → Gem 3 → Flag\n# Plan the most efficient route!",
    },
    grid: {
      width: 6,
      height: 4,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 5, y: 3, type: "flag" }],
      obstacles: [],
      collectibles: [
        { x: 2, y: 0, type: "gem" },
        { x: 4, y: 0, type: "gem" },
        { x: 0, y: 3, type: "gem" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Collect all 3 gems then reach the flag! One route: right 2 (gem 1), right 2 (gem 2), back to start, down 3 (gem 3), right 5 (flag)",
          vi: "Thu thập cả 3 viên ngọc rồi đến cờ! Một lộ trình: phải 2 (ngọc 1), phải 2 (ngọc 2), quay lại, xuống 3 (ngọc 3), phải 5 (cờ)",
          pl: "Zbierz wszystkie 3 klejnoty i dotrzyj do flagi! Trasa: prawo 2 (klejnot 1), prawo 2 (klejnot 2), wróć, dół 3 (klejnot 3), prawo 5 (flaga)",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Efficient route: right 4 (both top gems), down 3, left 4, collect gem, right 5 to flag",
            vi: "💡 Lộ trình hiệu quả: phải 4 (cả hai ngọc trên), xuống 3, trái 4, lấy ngọc, phải 5 đến cờ",
            pl: "💡 Efektywna trasa: prawo 4 (oba górne klejnoty), dół 3, lewo 4, zbierz klejnot, prawo 5 do flagi",
          },
        ],
        starterCode: "# Collect all gems then reach the flag!\n",
      },
    ],
    solution: "for i in range(4):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(4):\n    move_forward()\nturn_right()\nturn_right()\nfor i in range(5):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 150,
    theme: "crystal" as const,
    characterSprite: "explorer" as const,
  },
  {
    id: "level-3-6",
    title: "🌊 Water & Fire",
    description: "Navigate between dangers!",
    intro: {
      concept: "Dangerous Terrain",
      why: "Sometimes you're caught between multiple dangers. Finding the safe path requires careful analysis!",
      howItWorks: [
        "Fire 🔥 and Water 💧 are both dangerous!",
        "You must find the safe path between them",
        "The safe path is narrow - be precise!",
        "One wrong move and you fail",
      ],
      example: "# Navigate carefully!\n# Stay on safe tiles\n# Plan each move precisely",
    },
    grid: {
      width: 7,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 2, type: "flag" }],
      obstacles: [
        { x: 1, y: 0, type: "fire" }, { x: 2, y: 0, type: "fire" }, { x: 3, y: 0, type: "fire" },
        { x: 1, y: 1, type: "fire" }, { x: 3, y: 1, type: "fire" },
        { x: 1, y: 3, type: "water" }, { x: 3, y: 3, type: "water" },
        { x: 1, y: 4, type: "water" }, { x: 2, y: 4, type: "water" }, { x: 3, y: 4, type: "water" },
        { x: 4, y: 1, type: "fire" }, { x: 5, y: 1, type: "fire" },
        { x: 4, y: 3, type: "water" }, { x: 5, y: 3, type: "water" },
      ],
      collectibles: [
        { x: 2, y: 2, type: "star" },
        { x: 4, y: 2, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "The safe path is through the middle (row 2)! Go straight right 6 steps.",
          vi: "Đường an toàn là qua giữa (hàng 2)! Đi thẳng phải 6 bước.",
          pl: "Bezpieczna ścieżka jest przez środek (rząd 2)! Idź prosto w prawo 6 kroków.",
        },
        expectedPattern: "for.*range.*6|move_forward",
        hints: [
          {
            en: "💡 Simple solution: for i in range(6): move_forward()",
            vi: "💡 Giải pháp đơn giản: for i in range(6): move_forward()",
            pl: "💡 Proste rozwiązanie: for i in range(6): move_forward()",
          },
        ],
        starterCode: "# Navigate the narrow safe path!\n",
      },
    ],
    solution: "for i in range(6):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 140,
    theme: "dungeon" as const,
    characterSprite: "explorer" as const,
  },

  // ===== ADVANCED EXPANSION (Unit 4 - indices 23-25) =====
  {
    id: "level-4-4",
    title: "🏰 Castle Maze",
    description: "Navigate the castle corridors!",
    intro: {
      concept: "Complex Navigation",
      why: "Mazes require you to think multiple steps ahead. Planning the entire path before coding is crucial!",
      howItWorks: [
        "The maze has walls forming corridors",
        "Only one path leads to the goal",
        "Trace the path with your finger first",
        "Then write the code step by step",
      ],
      example: "# Break the maze into sections:\n# Section 1: down 2\n# Section 2: right 3\n# Section 3: up 2\n# ... and so on",
    },
    grid: {
      width: 8,
      height: 6,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 5, type: "gem" }],
      obstacles: [
        { x: 1, y: 0, type: "wall" }, { x: 1, y: 1, type: "wall" }, { x: 1, y: 2, type: "wall" },
        { x: 3, y: 2, type: "wall" }, { x: 3, y: 3, type: "wall" }, { x: 3, y: 4, type: "wall" }, { x: 3, y: 5, type: "wall" },
        { x: 5, y: 0, type: "wall" }, { x: 5, y: 1, type: "wall" }, { x: 5, y: 2, type: "wall" }, { x: 5, y: 3, type: "wall" },
        { x: 6, y: 3, type: "wall" },
      ],
      collectibles: [
        { x: 2, y: 4, type: "star" },
        { x: 4, y: 1, type: "star" },
        { x: 7, y: 3, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Navigate the castle maze! Path: down 5, right 2, up 3, right 2, down 1, right 1, down 2",
          vi: "Đi qua mê cung lâu đài! Đường: xuống 5, phải 2, lên 3, phải 2, xuống 1, phải 1, xuống 2",
          pl: "Nawiguj przez labirynt zamku! Ścieżka: dół 5, prawo 2, góra 3, prawo 2, dół 1, prawo 1, dół 2",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Start facing down (turn_right), then follow the path around walls",
            vi: "💡 Bắt đầu hướng xuống (turn_right), rồi đi theo đường quanh tường",
            pl: "💡 Zacznij twarzą w dół (turn_right), potem podążaj wokół ścian",
          },
        ],
        starterCode: "# Navigate the castle maze step by step!\n",
      },
    ],
    solution: "turn_right()\nfor i in range(5):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nmove_forward()\nturn_left()\nmove_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 300,
    theme: "dungeon" as const,
    characterSprite: "explorer" as const,
  },
  {
    id: "level-4-5",
    title: "⚡ Speed Run",
    description: "Find the shortest path to the goal!",
    intro: {
      concept: "Code Optimization",
      why: "Good programmers don't just solve problems - they solve them efficiently! Fewer steps = faster code.",
      howItWorks: [
        "Multiple paths lead to the goal",
        "Find the SHORTEST path possible",
        "Fewer commands = better solution",
        "Challenge: Can you do it in 12 moves or less?",
      ],
      example: "# Think diagonally!\n# Instead of: right 5, down 5\n# Try: down 2, right 2, down 3, right 3",
    },
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 6, type: "gem" }],
      obstacles: [],
      collectibles: [
        { x: 3, y: 3, type: "star" },
        { x: 2, y: 1, type: "coin" },
        { x: 5, y: 4, type: "coin" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Reach the gem in the minimum number of moves! Shortest path: right 6, down 6 (12 moves total)",
          vi: "Đến viên ngọc với số bước ít nhất! Đường ngắn nhất: phải 6, xuống 6 (tổng 12 bước)",
          pl: "Dotrzyj do klejnotu w minimalnej liczbie ruchów! Najkrótsza ścieżka: prawo 6, dół 6 (12 ruchów)",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Optimal: for i in range(6): move_forward() then turn_right() then for i in range(6): move_forward()",
            vi: "💡 Tối ưu: for i in range(6): move_forward() rồi turn_right() rồi for i in range(6): move_forward()",
            pl: "💡 Optymalne: for i in range(6): move_forward() potem turn_right() potem for i in range(6): move_forward()",
          },
        ],
        starterCode: "# Find the shortest path!\n# Challenge: 12 moves or less!\n",
      },
    ],
    solution: "for i in range(6):\n    move_forward()\nturn_right()\nfor i in range(6):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 250,
    theme: "space" as const,
    characterSprite: "astronaut" as const,
  },
  {
    id: "level-4-6",
    title: "👑 Grand Finale",
    description: "The ultimate challenge - prove you're a master coder!",
    intro: {
      concept: "Master Challenge",
      why: "This is it! Everything you've learned comes together. Loops, turns, obstacle avoidance, planning - use it all!",
      howItWorks: [
        "Complex maze with multiple sections",
        "Collect stars for bonus points",
        "Multiple valid solutions exist",
        "The best solution is short AND collects all stars",
      ],
      example: "# Plan your route:\n# 1. Navigate around obstacles\n# 2. Collect collectibles\n# 3. Reach the goal\n# Think like a master programmer!",
    },
    grid: {
      width: 9,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 8, y: 3, type: "gem" }],
      obstacles: [
        { x: 2, y: 0, type: "wall" }, { x: 2, y: 1, type: "wall" },
        { x: 2, y: 5, type: "wall" }, { x: 2, y: 6, type: "wall" },
        { x: 4, y: 2, type: "fire" }, { x: 4, y: 3, type: "fire" }, { x: 4, y: 4, type: "fire" },
        { x: 6, y: 0, type: "water" }, { x: 6, y: 1, type: "water" },
        { x: 6, y: 5, type: "water" }, { x: 6, y: 6, type: "water" },
      ],
      collectibles: [
        { x: 1, y: 1, type: "star" },
        { x: 3, y: 0, type: "star" },
        { x: 5, y: 3, type: "gem" },
        { x: 7, y: 5, type: "star" },
      ],
    },
    steps: [
      {
        order: 1,
        instruction: {
          en: "Grand Finale! Navigate through fire and water. Top route: up 3, right 8, down 3. Or find your own path!",
          vi: "Trận chung kết! Đi qua lửa và nước. Đường trên: lên 3, phải 8, xuống 3. Hoặc tìm đường riêng!",
          pl: "Wielki Finał! Nawiguj przez ogień i wodę. Górna trasa: góra 3, prawo 8, dół 3. Lub znajdź własną ścieżkę!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Safest path (top): turn_left(), up 3, turn_right(), right 8, turn_right(), down 3",
            vi: "💡 Đường an toàn nhất (trên): turn_left(), lên 3, turn_right(), phải 8, turn_right(), xuống 3",
            pl: "💡 Najbezpieczniejsza ścieżka (góra): turn_left(), góra 3, turn_right(), prawo 8, turn_right(), dół 3",
          },
        ],
        starterCode: "# The Grand Finale!\n# Show off everything you've learned!\n",
      },
    ],
    solution: "turn_left()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 500,
    theme: "galaxy" as const,
    characterSprite: "astronaut" as const,
  },
];

// View states: 'levels' | 'intro' | 'game'
type ViewState = 'levels' | 'intro' | 'game';

// Simple animated grid preview component
function AnimatedGridPreview({ grid, level }: { grid: typeof DEMO_LEVELS[0]['grid'], level: typeof DEMO_LEVELS[0] }) {
  const [robotPos, setRobotPos] = useState({ x: grid.characterStart.x, y: grid.characterStart.y });
  const [robotDir, setRobotDir] = useState(grid.characterDirection);
  const [animStep, setAnimStep] = useState(0);
  
  // Simple animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimStep(prev => (prev + 1) % 20);
    }, 500);
    return () => clearInterval(interval);
  }, []);
  
  // Reset position periodically for demo
  useEffect(() => {
    if (animStep === 0) {
      setRobotPos({ x: grid.characterStart.x, y: grid.characterStart.y });
      setRobotDir(grid.characterDirection);
    } else if (animStep < 10) {
      // Move robot towards goal
      const goal = grid.goals[0];
      if (goal) {
        setRobotPos(prev => ({
          x: prev.x < goal.x ? prev.x + 1 : prev.x > goal.x ? prev.x - 1 : prev.x,
          y: prev.y < goal.y ? prev.y + 1 : prev.y > goal.y ? prev.y - 1 : prev.y,
        }));
      }
    }
  }, [animStep, grid]);
  
  const directionRotation = {
    right: 0,
    down: 90,
    left: 180,
    up: 270,
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-white font-bold text-lg flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          Level Preview
        </h3>
        <span className="text-slate-400 text-sm bg-slate-700/50 px-3 py-1 rounded-full">Auto-playing...</span>
      </div>
      
      <div className="flex-1 flex items-center justify-center py-4">
        <div 
          className="grid gap-2 p-5 bg-slate-700/30 rounded-2xl border border-slate-600/30"
          style={{ 
            gridTemplateColumns: `repeat(${Math.min(grid.width, 8)}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: Math.min(grid.height, 6) * Math.min(grid.width, 8) }).map((_, i) => {
            const x = i % Math.min(grid.width, 8);
            const y = Math.floor(i / Math.min(grid.width, 8));
            const isRobot = robotPos.x === x && robotPos.y === y;
            const isGoal = grid.goals.some(g => g.x === x && g.y === y);
            const isObstacle = grid.obstacles.some(o => o.x === x && o.y === y);
            const isCollectible = grid.collectibles?.some(c => c.x === x && c.y === y);
            
            return (
              <div
                key={i}
                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 border
                  ${isObstacle ? 'bg-red-500/20 border-red-500/30' : 'bg-slate-600/30 border-slate-500/20'}
                  ${isRobot ? 'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-800 bg-cyan-500/20' : ''}
                  ${isGoal && !isRobot ? 'bg-green-500/20 border-green-500/30' : ''}
                `}
              >
                {isRobot && (
                  <span 
                    className="transition-transform duration-300 text-3xl"
                    style={{ transform: `rotate(${directionRotation[robotDir]}deg)` }}
                  >
                    🤖
                  </span>
                )}
                {!isRobot && isGoal && <span className="animate-pulse text-3xl">🚩</span>}
                {!isRobot && !isGoal && isCollectible && <span className="animate-bounce text-2xl">⭐</span>}
                {!isRobot && !isGoal && !isCollectible && isObstacle && <span className="text-2xl">🔥</span>}
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Command preview */}
      <div className="mt-4 bg-slate-700/30 rounded-2xl p-5 border border-slate-600/30">
        <p className="text-slate-400 text-sm font-medium mb-3">Available Commands:</p>
        <div className="flex flex-wrap gap-2">
          {level.availableCommands.map((cmd, i) => (
            <code key={i} className="px-3 py-1.5 bg-slate-800 rounded-lg text-green-400 text-sm font-mono border border-slate-600/50">
              {cmd}
            </code>
          ))}
        </div>
      </div>
    </div>
  );
}

// Unit configuration for the game
const UNITS_CONFIG = [
  { name: "Basic Movement", icon: "🚀" },
  { name: "Pattern Recognition", icon: "📐" },
  { name: "Problem Solving", icon: "🧩" },
  { name: "Advanced", icon: "🏆" },
];

// Admin User Access Panel Component
interface AdminAccessPanelProps {
  isOpen: boolean;
  onClose: () => void;
  allUsers: Array<{
    _id: Id<"users">;
    email: string;
    displayName: string;
    username: string;
    role: string;
    gameAccess: Array<{
      gameId: string;
      unitIndex: number;
      expiresAt?: number;
    }>;
  }> | undefined;
  gameId: string;
  onGrantAccess: (userId: Id<"users">, unitIndex: number) => Promise<void>;
  onRevokeAccess: (userId: Id<"users">, unitIndex: number) => Promise<void>;
  onGrantAllAccess: (userId: Id<"users">) => Promise<void>;
  onRevokeAllAccess: (userId: Id<"users">) => Promise<void>;
}

function AdminAccessPanel({ 
  isOpen, 
  onClose, 
  allUsers, 
  gameId,
  onGrantAccess,
  onRevokeAccess,
  onGrantAllAccess,
  onRevokeAllAccess 
}: AdminAccessPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  
  if (!isOpen) return null;
  
  // Filter users (exclude admins - they always have access)
  const filteredUsers = allUsers?.filter(u => {
    if (u.role === 'admin') return false;
    const matchesSearch = 
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  }) || [];

  // Check if user has access to a specific unit
  const hasUnitAccess = (user: typeof filteredUsers[0], unitIndex: number): boolean => {
    const access = user.gameAccess.filter(a => a.gameId === gameId);
    // Check for "all units" access
    const hasAll = access.some(a => a.unitIndex === -1 && (!a.expiresAt || a.expiresAt > Date.now()));
    if (hasAll) return true;
    // Check for specific unit
    return access.some(a => a.unitIndex === unitIndex && (!a.expiresAt || a.expiresAt > Date.now()));
  };

  // Check if user has "all units" access
  const hasAllUnitsAccess = (user: typeof filteredUsers[0]): boolean => {
    const access = user.gameAccess.filter(a => a.gameId === gameId);
    return access.some(a => a.unitIndex === -1 && (!a.expiresAt || a.expiresAt > Date.now()));
  };

  const handleToggleUnit = async (userId: Id<"users">, unitIndex: number, currentlyHasAccess: boolean) => {
    setIsUpdating(`${userId}-${unitIndex}`);
    try {
      if (currentlyHasAccess) {
        await onRevokeAccess(userId, unitIndex);
      } else {
        await onGrantAccess(userId, unitIndex);
      }
    } catch (error) {
      console.error("Failed to toggle access:", error);
    }
    setIsUpdating(null);
  };

  const handleToggleAllAccess = async (userId: Id<"users">, currentlyHasAll: boolean) => {
    setIsUpdating(`${userId}-all`);
    try {
      if (currentlyHasAll) {
        await onRevokeAllAccess(userId);
      } else {
        await onGrantAllAccess(userId);
      }
    } catch (error) {
      console.error("Failed to toggle all access:", error);
    }
    setIsUpdating(null);
  };
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 rounded-3xl w-full max-w-4xl max-h-[85vh] overflow-hidden border border-slate-700/50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700/50 bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">User Game Access</h2>
              <p className="text-slate-400 text-sm">Grant or revoke access to game units</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-700/50 rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>
        
        {/* Search */}
        <div className="px-6 py-4 border-b border-slate-700/50">
          <div className="relative">
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          </div>
        </div>
        
        {/* Users List */}
        <div className="px-6 py-4 overflow-y-auto max-h-[55vh]">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              {searchQuery ? "No users found matching your search" : "No students found"}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredUsers.map((user) => {
                const hasAll = hasAllUnitsAccess(user);
                
                return (
                  <div 
                    key={user._id}
                    className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/30 hover:border-slate-600/50 transition-colors"
                  >
                    {/* User Info Row */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center text-lg">
                          {user.displayName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{user.displayName}</h3>
                          <p className="text-slate-400 text-sm">{user.email}</p>
                        </div>
                      </div>
                      
                      {/* All Access Toggle */}
                      <button
                        onClick={() => handleToggleAllAccess(user._id, hasAll)}
                        disabled={isUpdating === `${user._id}-all`}
                        className={`
                          px-4 py-2 rounded-xl font-medium text-sm transition-all flex items-center gap-2
                          ${hasAll 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30' 
                            : 'bg-slate-700/50 text-slate-300 border border-slate-600/30 hover:bg-slate-600/50'
                          }
                          ${isUpdating === `${user._id}-all` ? 'opacity-50 cursor-wait' : ''}
                        `}
                      >
                        {isUpdating === `${user._id}-all` ? (
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : hasAll ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <UserPlus className="w-4 h-4" />
                        )}
                        {hasAll ? 'Full Access' : 'Grant All'}
                      </button>
                    </div>
                    
                    {/* Unit Access Toggles */}
                    <div className="grid grid-cols-4 gap-2">
                      {UNITS_CONFIG.map((unit, unitIndex) => {
                        const hasAccess = hasUnitAccess(user, unitIndex);
                        const isLoading = isUpdating === `${user._id}-${unitIndex}`;
                        
                        return (
                          <button
                            key={unitIndex}
                            onClick={() => handleToggleUnit(user._id, unitIndex, hasAccess)}
                            disabled={isLoading || hasAll}
                            className={`
                              flex flex-col items-center gap-1 p-3 rounded-xl transition-all text-sm
                              ${hasAccess || hasAll
                                ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400' 
                                : 'bg-slate-700/30 border border-slate-600/30 text-slate-400 hover:bg-slate-700/50'
                              }
                              ${(isLoading || hasAll) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                            `}
                          >
                            <span className="text-xl">{unit.icon}</span>
                            <span className="font-medium truncate w-full text-center">{unit.name}</span>
                            {isLoading ? (
                              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            ) : (hasAccess || hasAll) ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Lock className="w-4 h-4" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-700/50 bg-slate-800/30">
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>{filteredUsers.length} student{filteredUsers.length !== 1 ? 's' : ''} shown</span>
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              Unit 1 is unlocked for everyone by default
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GamePage() {
  const [viewState, setViewState] = useState<ViewState>('levels');
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<Record<string, { stars: number; completed: boolean }>>({});
  const [activeCategory, setActiveCategory] = useState(0);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  
  // Get current user to check if admin
  const { user, isLoading: userLoading } = useCurrentUser();
  const isAdmin = user?.role === 'admin';
  
  // Game access management
  const GAME_ID = "code-playground";
  const userGameAccess = useQuery(api.functions.getUserGameAccess, { gameId: GAME_ID });
  const allUsersWithAccess = useQuery(
    api.functions.adminGetUsersWithGameAccess, 
    isAdmin ? {} : "skip"
  );
  const grantAccess = useMutation(api.functions.adminGrantGameAccess);
  const revokeAccess = useMutation(api.functions.adminRevokeGameAccess);
  const grantAllAccess = useMutation(api.functions.adminGrantAllGameAccess);
  const revokeAllAccess = useMutation(api.functions.adminRevokeAllGameAccess);
  
  // Determine unlocked units based on game access
  const getUnlockedUnits = useCallback((): number[] => {
    // Admin has all unlocked
    if (isAdmin) return [0, 1, 2, 3];
    
    // Default: NO units unlocked (must be granted by admin)
    if (!userGameAccess || userGameAccess.length === 0) return [];
    
    // Check for "all units" access (-1)
    const hasAllAccess = userGameAccess.some(
      access => access.unitIndex === -1 && 
      (!access.expiresAt || access.expiresAt > Date.now())
    );
    if (hasAllAccess) return [0, 1, 2, 3];
    
    // Get specific unlocked units (NO default free units)
    const unlockedIndices = new Set<number>();
    userGameAccess.forEach(access => {
      if (!access.expiresAt || access.expiresAt > Date.now()) {
        unlockedIndices.add(access.unitIndex);
      }
    });
    
    return Array.from(unlockedIndices).sort();
  }, [isAdmin, userGameAccess]);
  
  const unlockedUnits = getUnlockedUnits();

  const currentLevel = DEMO_LEVELS[selectedLevel];

  const handleLevelClick = (levelIndex: number) => {
    setSelectedLevel(levelIndex);
    setViewState('intro');
  };

  const handleStartGame = () => {
    setViewState('game');
  };

  const handleBackToLevels = () => {
    setViewState('levels');
  };

  const handleComplete = (success: boolean, code: string, stars: number) => {
    if (success) {
      setCompletedLevels((prev) => ({
        ...prev,
        [currentLevel.id]: { stars, completed: true },
      }));
      setTimeout(() => {
        if (selectedLevel < DEMO_LEVELS.length - 1) {
          setSelectedLevel(selectedLevel + 1);
          setViewState('intro');
        } else {
          setViewState('levels');
        }
      }, 3000);
    }
  };

  const units = [
    { name: "Basic Movement", subtitle: "Learn to control the robot", levels: [12, 13, 14, 15, 16, 0, 1, 2], color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-500", lightBg: "bg-blue-50", textColor: "text-blue-600", icon: "🚀", borderColor: "border-blue-400" },
    { name: "Pattern Recognition", subtitle: "Spot repeating patterns", levels: [17, 18, 19, 3, 4, 8], color: "from-purple-500 to-pink-500", bgColor: "bg-purple-500", lightBg: "bg-purple-50", textColor: "text-purple-600", icon: "📐", borderColor: "border-purple-400" },
    { name: "Problem Solving", subtitle: "Find the best path", levels: [20, 21, 22, 5, 6, 9], color: "from-orange-500 to-red-500", bgColor: "bg-orange-500", lightBg: "bg-orange-50", textColor: "text-orange-600", icon: "🧩", borderColor: "border-orange-400" },
    { name: "Advanced", subtitle: "Master all skills", levels: [23, 24, 25, 7, 10, 11], color: "from-amber-500 to-yellow-500", bgColor: "bg-amber-500", lightBg: "bg-amber-50", textColor: "text-amber-600", icon: "🏆", borderColor: "border-amber-400" },
  ];

  const totalXP = Object.keys(completedLevels).reduce((sum, levelId) => {
    const level = DEMO_LEVELS.find(l => l.id === levelId);
    return sum + (level?.xpReward || 0);
  }, 0);
  
  const totalStars = Object.values(completedLevels).reduce((sum, l) => sum + l.stars, 0);

  // Get levels for active category or all levels
  const displayLevels = activeCategory === -1 
    ? DEMO_LEVELS.map((_, i) => i)
    : units[activeCategory]?.levels || [];

  // Helper function to check if a level is locked
  const isLevelLocked = (levelIndex: number): boolean => {
    // Admin has everything unlocked
    if (isAdmin) return false;
    
    // Find which unit this level belongs to
    const unitIndex = units.findIndex(u => u.levels.includes(levelIndex));
    
    // Check if the unit is unlocked
    if (!unlockedUnits.includes(unitIndex)) return true;
    
    // Within an unlocked unit, check if previous level is completed
    if (levelIndex > 0) {
      const prevLevelId = DEMO_LEVELS[levelIndex - 1]?.id;
      if (prevLevelId && !completedLevels[prevLevelId]?.completed) {
        // Check if previous level is in same unit
        const prevUnitIndex = units.findIndex(u => u.levels.includes(levelIndex - 1));
        if (prevUnitIndex === unitIndex) return true;
      }
    }
    
    return false;
  };
  
  // Helper to check if a unit is locked
  const isUnitLocked = (unitIndex: number): boolean => {
    if (isAdmin) return false;
    return !unlockedUnits.includes(unitIndex);
  };

  // ==================== LEVEL SELECTION SCREEN ====================
  if (viewState === 'levels') {
    return (
      <div className="flex h-screen bg-[#0A1628]">
        <UnifiedSidebar />
        
        <main className="flex-1 overflow-y-auto">
          {/* Animated background */}
          <AnimatedBackground />
          
          <div className="relative z-10">
            {/* ===== HERO SECTION ===== */}
            <div className="px-8 pt-10 pb-8">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  {/* Left: Title & Description */}
                  <div className="flex-1 text-center lg:text-left">
                    <div className="flex items-center gap-4 justify-center lg:justify-start mb-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center text-5xl shadow-2xl shadow-emerald-500/30">
                        🤖
                      </div>
                      <div>
                        <h1 className="text-4xl lg:text-5xl font-black text-white drop-shadow-lg">
                          Code Adventure
                        </h1>
                        <p className="text-lg text-slate-400 mt-1">
                          Learn programming through fun challenges!
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right: Stats */}
                  <div className="flex gap-4 flex-wrap justify-center">
                    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[120px] text-center hover:bg-slate-700/80 transition-colors">
                      <div className="flex items-center justify-center gap-2 text-slate-400 text-sm mb-1">
                        <Trophy className="w-4 h-4" />
                        <span>Levels</span>
                      </div>
                      <p className="text-3xl font-black text-white">{Object.keys(completedLevels).length}<span className="text-slate-500">/{DEMO_LEVELS.length}</span></p>
                    </div>
                    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[120px] text-center hover:bg-slate-700/80 transition-colors">
                      <div className="flex items-center justify-center gap-2 text-slate-400 text-sm mb-1">
                        <Zap className="w-4 h-4" />
                        <span>Total XP</span>
                      </div>
                      <p className="text-3xl font-black text-emerald-400">{totalXP}</p>
                    </div>
                    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl px-6 py-4 border border-slate-700/50 min-w-[120px] text-center hover:bg-slate-700/80 transition-colors">
                      <div className="flex items-center justify-center gap-2 text-slate-400 text-sm mb-1">
                        <Sparkles className="w-4 h-4" />
                        <span>Stars</span>
                      </div>
                      <p className="text-3xl font-black text-amber-400">⭐ {totalStars}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* ===== CATEGORY TABS ===== */}
            <div className="px-8 pb-6">
              <div className="max-w-7xl mx-auto">
                {/* Admin controls */}
                {isAdmin && (
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-xl border border-emerald-500/30">
                      <Shield className="w-5 h-5" />
                      <span className="font-bold">Admin Mode</span>
                      <span className="text-sm opacity-80">- All levels unlocked</span>
                    </div>
                    <button
                      onClick={() => setShowAdminPanel(true)}
                      className="flex items-center gap-2 bg-slate-800/80 text-slate-300 px-4 py-2 rounded-xl border border-slate-700/50 hover:bg-slate-700/80 hover:text-white transition-colors"
                    >
                      <Users className="w-5 h-5" />
                      <span className="font-medium">Manage User Access</span>
                    </button>
                  </div>
                )}
                
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  <button
                    onClick={() => setActiveCategory(-1)}
                    className={`
                      flex items-center gap-2 px-5 py-3 rounded-2xl font-bold whitespace-nowrap transition-all duration-300
                      ${activeCategory === -1 
                        ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 scale-105' 
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50'
                      }
                    `}
                  >
                    <span className="text-xl">🎯</span>
                    <span>All Levels</span>
                  </button>
                  {units.map((unit, i) => {
                    const unitLocked = isUnitLocked(i);
                    return (
                      <button
                        key={unit.name}
                        onClick={() => setActiveCategory(i)}
                        className={`
                          flex items-center gap-2 px-5 py-3 rounded-2xl font-bold whitespace-nowrap transition-all duration-300
                          ${activeCategory === i 
                            ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 scale-105' 
                            : unitLocked
                            ? 'bg-slate-800/50 text-slate-500 cursor-not-allowed border border-slate-700/30'
                            : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50'
                          }
                        `}
                      >
                        <span className="text-xl">{unitLocked ? '🔒' : unit.icon}</span>
                        <span>{unit.name}</span>
                        {unitLocked ? (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-700/50">Locked</span>
                        ) : (
                          <span className={`text-xs px-2 py-0.5 rounded-full ${activeCategory === i ? 'bg-emerald-600' : 'bg-slate-700/80'}`}>
                            {unit.levels.length}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            
            {/* ===== LEVEL CARDS GRID ===== */}
            <div className="px-8 pb-12">
              <div className="max-w-7xl mx-auto">
                {/* No access message for users without any game access */}
                {unlockedUnits.length === 0 && !isAdmin && (
                  <div className="flex flex-col items-center justify-center py-16 px-8">
                    <div className="w-24 h-24 bg-slate-800/80 rounded-full flex items-center justify-center mb-6 border border-slate-700">
                      <Lock className="w-12 h-12 text-slate-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Access Required</h3>
                    <p className="text-slate-400 text-center max-w-md mb-6">
                      You don't have access to any levels yet. Please contact your teacher or administrator to get access to the coding games.
                    </p>
                    <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700/50 max-w-sm">
                      <p className="text-sm text-slate-300 text-center">
                        <span className="text-emerald-400 font-semibold">💡 Tip:</span> Ask your teacher to grant you access to specific units or all levels.
                      </p>
                    </div>
                  </div>
                )}
                
                {(unlockedUnits.length > 0 || isAdmin) && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                  {displayLevels.map((levelIndex) => {
                    const level = DEMO_LEVELS[levelIndex];
                    if (!level) return null;
                    
                    const isCompleted = completedLevels[level.id]?.completed;
                    const stars = completedLevels[level.id]?.stars || 0;
                    const isLocked = isLevelLocked(levelIndex);
                    const unitForLevel = units.find(u => u.levels.includes(levelIndex)) || units[0];
                    const unitIdx = units.findIndex(u => u.levels.includes(levelIndex));
                    const unitIsLocked = isUnitLocked(unitIdx);
                    
                    return (
                      <button
                        key={level.id}
                        onClick={() => !isLocked && handleLevelClick(levelIndex)}
                        disabled={isLocked}
                        className={`
                          relative bg-slate-800/90 rounded-3xl p-5 text-left transition-all duration-300 group overflow-hidden border border-slate-700/50
                          ${isLocked 
                            ? "opacity-60 cursor-not-allowed" 
                            : "hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-slate-600/50 cursor-pointer"
                          }
                        `}
                      >
                        {/* Colored accent bar at top */}
                        <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${isLocked ? 'from-slate-600 to-slate-700' : unitForLevel.color}`} />
                        
                        {/* Unit locked overlay */}
                        {unitIsLocked && (
                          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center z-10">
                            <Lock className="w-10 h-10 text-slate-400 mb-2" />
                            <p className="text-slate-400 text-sm font-medium text-center px-4">
                              Coming Soon
                            </p>
                          </div>
                        )}
                        
                        {/* Level number badge */}
                        <div className={`
                          w-12 h-12 rounded-2xl flex items-center justify-center font-black text-lg mb-4
                          ${isLocked 
                            ? "bg-slate-700 text-slate-500" 
                            : isCompleted 
                            ? `bg-gradient-to-br ${unitForLevel.color} text-white shadow-lg`
                            : "bg-slate-700/80 text-slate-300"
                          }
                        `}>
                          {isLocked ? "🔒" : isCompleted ? "✓" : levelIndex + 1}
                        </div>
                        
                        {/* Icon */}
                        <div className={`text-4xl mb-3 ${isLocked ? 'grayscale opacity-50' : ''}`}>
                          {level.title.split(' ')[0]}
                        </div>
                        
                        {/* Title */}
                        <h3 className={`font-bold text-lg mb-1 line-clamp-1 ${isLocked ? "text-slate-500" : "text-white"}`}>
                          {level.title.replace(/^[^\s]+\s/, '')}
                        </h3>
                        
                        {/* Description */}
                        <p className={`text-sm mb-4 line-clamp-2 ${isLocked ? "text-slate-600" : "text-slate-400"}`}>
                          {level.description}
                        </p>
                        
                        {/* Footer */}
                        <div className="flex items-center justify-between mt-auto">
                          {isCompleted ? (
                            <div className="flex gap-0.5">
                              {[1, 2, 3].map((i) => (
                                <span key={i} className={`text-xl ${i <= stars ? "text-amber-400 drop-shadow" : "text-slate-600"}`}>
                                  ★
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${isLocked ? 'bg-slate-700 text-slate-500' : 'bg-emerald-500/20 text-emerald-400'}`}>
                              ⚡ {level.xpReward} XP
                            </span>
                          )}
                          
                          {!isLocked && !isCompleted && (
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${unitForLevel.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all`}>
                              <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                            </div>
                          )}
                        </div>
                        
                        {/* Completed overlay effect */}
                        {isCompleted && (
                          <div className="absolute top-4 right-4 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white text-sm">✓</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                )}
              </div>
            </div>
          </div>
        </main>
        
        {/* Admin Access Panel */}
        {isAdmin && (
          <AdminAccessPanel
            isOpen={showAdminPanel}
            onClose={() => setShowAdminPanel(false)}
            allUsers={allUsersWithAccess}
            gameId={GAME_ID}
            onGrantAccess={async (userId, unitIndex) => {
              await grantAccess({ userId, gameId: GAME_ID, unitIndex, reason: "Granted by admin" });
            }}
            onRevokeAccess={async (userId, unitIndex) => {
              await revokeAccess({ userId, gameId: GAME_ID, unitIndex });
            }}
            onGrantAllAccess={async (userId) => {
              await grantAllAccess({ userId, gameId: GAME_ID, reason: "Full access granted by admin" });
            }}
            onRevokeAllAccess={async (userId) => {
              await revokeAllAccess({ userId, gameId: GAME_ID });
            }}
          />
        )}
      </div>
    );
  }

  // ==================== INTRO SCREEN (Two-Column) ====================
  if (viewState === 'intro') {
    const intro = currentLevel.intro;
    const unitIndex = units.findIndex(u => u.levels.includes(selectedLevel));
    const unit = units[unitIndex] || units[0];
    
    return (
      <div className="flex h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <UnifiedSidebar />
        
        <main className="flex-1 overflow-y-auto">
          {/* Subtle background effects */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-20 right-20 w-96 h-96 bg-gradient-to-br ${unit.color} opacity-10 rounded-full blur-3xl`} />
            <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 min-h-screen p-6 lg:p-8">
            {/* Back button */}
            <button
              onClick={handleBackToLevels}
              className="flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors font-medium group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Back to levels
            </button>
            
            {/* Main content - Two column layout */}
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className={`bg-gradient-to-r ${unit.color} rounded-3xl p-6 lg:p-8 mb-8 shadow-2xl`}>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-4xl lg:text-5xl">
                    {unit.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-white/80 text-sm font-medium flex items-center gap-2">
                      Level {selectedLevel + 1}
                      <ChevronRight className="w-4 h-4" />
                      {unit.name}
                    </p>
                    <h1 className="text-2xl lg:text-4xl font-black text-white">{currentLevel.title.replace(/^[^\s]+\s/, '')}</h1>
                  </div>
                  <div className="hidden lg:flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-xl">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    <span className="text-white font-bold">{currentLevel.xpReward} XP</span>
                  </div>
                </div>
                <p className="text-white/90 mt-4 text-lg max-w-2xl">{currentLevel.description}</p>
              </div>
              
              {/* Two column content */}
              <div className="grid lg:grid-cols-5 gap-8">
                {/* Left Column: Instructions (3/5 width) */}
                <div className="lg:col-span-3 space-y-6">
                  {/* Concept Card */}
                  <div className="bg-slate-800/80 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-slate-700/50 transform hover:scale-[1.01] transition-transform">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${unit.color} flex items-center justify-center shadow-lg`}>
                        <Lightbulb className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">Concept</p>
                        <h2 className="text-2xl font-bold text-white">{intro.concept}</h2>
                      </div>
                    </div>
                    <p className="text-slate-300 leading-relaxed text-lg">{intro.why}</p>
                  </div>
                  
                  {/* Divider */}
                  <div className="flex items-center gap-4 px-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
                    <span className="text-slate-500 text-sm">📚</span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
                  </div>
                  
                  {/* How It Works Card */}
                  <div className="bg-slate-800/80 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-slate-700/50 transform hover:scale-[1.01] transition-transform">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-blue-500 flex items-center justify-center shadow-lg">
                        <BookOpen className="w-7 h-7 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">How It Works</h2>
                    </div>
                    <div className="space-y-4">
                      {intro.howItWorks.map((item, i) => (
                        <div key={i} className="flex items-start gap-4 bg-slate-700/50 rounded-2xl p-5 hover:bg-slate-700/80 transition-all border border-slate-600/30">
                          <span className={`w-10 h-10 bg-gradient-to-br ${unit.color} text-white rounded-xl flex items-center justify-center text-sm font-bold shrink-0 shadow-lg`}>
                            {i + 1}
                          </span>
                          <span className="text-slate-200 text-base leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Divider */}
                  <div className="flex items-center gap-4 px-4">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
                    <span className="text-slate-500 text-sm">💻</span>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
                  </div>
                  
                  {/* Example Code Card */}
                  <div className="bg-slate-800/80 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-slate-700/50 transform hover:scale-[1.01] transition-transform">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-purple-500 flex items-center justify-center shadow-lg">
                        <Code className="w-7 h-7 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">Example Code</h2>
                    </div>
                    <pre className="bg-slate-950 rounded-2xl p-6 text-sm lg:text-base font-mono text-green-400 overflow-x-auto border border-slate-700/50">
                      {intro.example}
                    </pre>
                  </div>
                </div>
                
                {/* Right Column: Preview & Mission (2/5 width) */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Animated Preview */}
                  <div className="bg-slate-800/80 backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl border border-slate-700/50">
                    <AnimatedGridPreview grid={currentLevel.grid} level={currentLevel} />
                  </div>
                  
                  {/* Mission Card */}
                  <div className={`bg-gradient-to-br ${unit.color} rounded-3xl p-8 shadow-2xl transform hover:scale-[1.01] transition-transform`}>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center shadow-lg">
                        <Target className="w-7 h-7 text-white" />
                      </div>
                      <h2 className="text-2xl font-bold text-white">Your Mission</h2>
                    </div>
                    <p className="text-white/90 text-lg leading-relaxed mb-5">
                      {currentLevel.steps[0].instruction.en}
                    </p>
                    <div className="flex items-center gap-2 text-white/80 text-sm lg:hidden mb-4 bg-white/10 rounded-xl p-3">
                      <Zap className="w-5 h-5 text-emerald-400" />
                      Complete to earn <span className="font-bold text-emerald-400">{currentLevel.xpReward} XP</span>
                    </div>
                  </div>
                  
                  {/* Start Button */}
                  <button
                    onClick={handleStartGame}
                    className="w-full py-6 bg-linear-to-r from-emerald-500 to-teal-500 text-white font-bold text-xl rounded-3xl transition-all flex items-center justify-center gap-4 group hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-500/30 shadow-xl"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg backdrop-blur">
                      <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                    </div>
                    <span>Let&apos;s Go!</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ==================== GAME SCREEN ====================
  const unitIndex = units.findIndex(u => u.levels.includes(selectedLevel));
  const unit = units[unitIndex] || units[0];
  
  return (
    <div className="flex h-screen bg-slate-900">
      <UnifiedSidebar />
      
      <main className="flex-1 overflow-y-auto">
        {/* Compact colorful header */}
        <div className={`bg-gradient-to-r ${unit.color} px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-lg`}>
          <button
            onClick={handleBackToLevels}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-white/10 hover:bg-white/20 px-3 py-2 rounded-xl"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline font-medium">Back</span>
          </button>
          
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center">
              <span className="text-2xl">{unit.icon}</span>
              <div>
                <p className="text-white/70 text-xs font-medium">Level {selectedLevel + 1}</p>
                <h1 className="text-white font-bold">{currentLevel.title.replace(/^[^\s]+\s/, '')}</h1>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 px-4 py-2 rounded-xl">
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              ⚡ {currentLevel.xpReward} XP
            </span>
          </div>
        </div>

        {/* Game takes full remaining space */}
        <div className="p-4">
          <CodePlaygroundGame
            key={currentLevel.id}
            title={currentLevel.title}
            description={currentLevel.description}
            grid={currentLevel.grid}
            steps={currentLevel.steps}
            solution={currentLevel.solution}
            availableCommands={currentLevel.availableCommands}
            successConditions={currentLevel.successConditions}
            xpReward={currentLevel.xpReward}
            language="en"
            theme={currentLevel.theme}
            characterSprite={currentLevel.characterSprite}
            onComplete={handleComplete}
          />
        </div>
      </main>
    </div>
  );
}
