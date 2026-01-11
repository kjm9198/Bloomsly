"use client";

import { CodePlaygroundGame } from "@/components/learning/code-playground-game";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { useState } from "react";

// Educational levels that teach programming concepts progressively
const DEMO_LEVELS = [
  // UNIT 1: Basic Movement & Introduction to Loops
  {
    id: "level-1-1",
    title: "🚀 First Steps",
    description: "Learn how to make the robot move forward!",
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
          en: "The robot needs to move 5 steps to the right to reach the flag. But wait - instead of writing move_forward() 5 times, can you think of a smarter way?",
          vi: "Robot cần di chuyển 5 bước sang phải để đến cờ. Nhưng chờ đã - thay vì viết move_forward() 5 lần, bạn có nghĩ ra cách thông minh hơn không?",
          pl: "Robot musi przejść 5 kroków w prawo, aby dotrzeć do flagi. Ale czekaj - zamiast pisać move_forward() 5 razy, czy możesz wymyślić mądrzejszy sposób?",
        },
        expectedPattern: "for.*range|move_forward",
        hints: [
          {
            en: "💡 Use a loop! for i in range(5): then move_forward() on the next line (with 4 spaces before it)",
            vi: "💡 Sử dụng vòng lặp! for i in range(5): sau đó move_forward() ở dòng tiếp theo (với 4 khoảng trắng phía trước)",
            pl: "💡 Użyj pętli! for i in range(5): potem move_forward() w następnej linii (z 4 spacjami przed)",
          },
        ],
        starterCode: "# Move right 5 times to reach the flag\n# Try using: for i in range(5):\n#                move_forward()\n\n",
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
    description: "The flag is not in a straight line anymore! Think about direction.",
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
          en: "The flag is at the bottom-right corner. Think: How many steps right? Then how many steps down? Collect coins for bonus points!",
          vi: "Cờ ở góc dưới bên phải. Hãy nghĩ: Bao nhiêu bước sang phải? Rồi bao nhiêu bước xuống? Thu thập xu để được điểm thưởng!",
          pl: "Flaga jest w prawym dolnym rogu. Pomyśl: Ile kroków w prawo? Potem ile kroków w dół? Zbieraj monety, aby zdobyć punkty bonusowe!",
        },
        expectedPattern: "for.*range|turn",
        hints: [
          {
            en: "💡 Go right 4 times, then turn_right() to face down, then go forward 4 times!",
            vi: "💡 Đi sang phải 4 lần, sau đó turn_right() để quay xuống, rồi đi tiếp 4 lần!",
            pl: "💡 Idź w prawo 4 razy, potem turn_right() aby stanąć twarzą w dół, potem idź do przodu 4 razy!",
          },
        ],
        starterCode: "# Goal: Go right 4 times, turn down, go down 4 times\n# Can you use loops to make this shorter?\n\n",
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
    description: "There's a wall in your way! Plan your path around it.",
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
          en: "A wall blocks the direct path! Think: Go right 3 times, then go UP to avoid the wall, then right again, then back down. Can you collect the star too?",
          vi: "Một bức tường chặn đường trực tiếp! Hãy nghĩ: Đi phải 3 lần, rồi đi LÊN để tránh tường, rồi đi phải tiếp, rồi xuống lại. Bạn có thể lấy ngôi sao không?",
          pl: "Ściana blokuje bezpośrednią drogę! Pomyśl: Idź w prawo 3 razy, potem idź W GÓRĘ, aby ominąć ścianę, potem znowu w prawo, potem z powrotem w dół. Czy możesz też zebrać gwiazdę?",
        },
        expectedPattern: "for.*range|turn",
        hints: [
          {
            en: "💡 Path: right 3 → turn up → up 2 (get star!) → turn right → right 2 → turn down → down 2",
            vi: "💡 Đường đi: phải 3 → quay lên → lên 2 (lấy sao!) → quay phải → phải 2 → quay xuống → xuống 2",
            pl: "💡 Ścieżka: prawo 3 → skręć w górę → góra 2 (weź gwiazdę!) → skręć w prawo → prawo 2 → skręć w dół → dół 2",
          },
        ],
        starterCode: "# Navigate around the wall!\n# Think step by step:\n# 1. How far right before the wall?\n# 2. Go up to get around it\n# 3. Continue right\n# 4. Go back down to the flag\n\n",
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
    description: "Make an L-shape path and collect all the coins!",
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
          en: "Fire blocks most paths! The only safe route is an L-shape: Go DOWN 5 steps, then turn and go RIGHT 5 steps. Collect all 4 coins along the way!",
          vi: "Lửa chặn hầu hết các đường! Con đường an toàn duy nhất là hình chữ L: Đi XUỐNG 5 bước, sau đó quay và đi PHẢI 5 bước. Thu thập cả 4 xu trên đường!",
          pl: "Ogień blokuje większość dróg! Jedyna bezpieczna trasa to kształt L: Idź W DÓŁ 5 kroków, potem skręć i idź W PRAWO 5 kroków. Zbierz wszystkie 4 monety po drodze!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Use two loops: for i in range(5): move_forward() → turn_left() → for i in range(5): move_forward()",
            vi: "💡 Sử dụng hai vòng lặp: for i in range(5): move_forward() → turn_left() → for i in range(5): move_forward()",
            pl: "💡 Użyj dwóch pętli: for i in range(5): move_forward() → turn_left() → for i in range(5): move_forward()",
          },
        ],
        starterCode: "# Make an L-shape path!\n# Down 5, then right 5\n# Use loops to keep your code short\n\n",
      },
    ],
    solution: "for i in range(5):\n    move_forward()\nturn_left()\nfor i in range(5):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 125,
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
  {
    id: "level-2-2",
    title: "🌀 The Spiral",
    description: "Navigate a spiral path inward to reach the treasure!",
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 0 },
      characterDirection: "right" as const,
      goals: [{ x: 3, y: 3, type: "gem" }],
      obstacles: [
        // Outer walls creating spiral
        { x: 0, y: 1, type: "wall" }, { x: 0, y: 2, type: "wall" }, { x: 0, y: 3, type: "wall" }, 
        { x: 0, y: 4, type: "wall" }, { x: 0, y: 5, type: "wall" }, { x: 0, y: 6, type: "wall" },
        { x: 1, y: 6, type: "wall" }, { x: 2, y: 6, type: "wall" }, { x: 3, y: 6, type: "wall" },
        { x: 4, y: 6, type: "wall" }, { x: 5, y: 6, type: "wall" }, { x: 6, y: 6, type: "wall" },
        { x: 6, y: 5, type: "wall" }, { x: 6, y: 4, type: "wall" }, { x: 6, y: 3, type: "wall" },
        { x: 6, y: 2, type: "wall" }, { x: 6, y: 1, type: "wall" },
        // Inner walls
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
          en: "This is a maze! Study the pattern: Go right 6, turn down, go down 5, turn left, go left 5... Keep following the spiral inward!",
          vi: "Đây là mê cung! Nghiên cứu mẫu: Đi phải 6, quay xuống, đi xuống 5, quay trái, đi trái 5... Tiếp tục theo đường xoắn ốc vào trong!",
          pl: "To labirynt! Przestudiuj wzór: Idź prawo 6, skręć w dół, idź w dół 5, skręć w lewo, idź w lewo 5... Podążaj spiralą do środka!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 The spiral goes: right 6 → down 5 → left 5 → up 3 → right 3 → down 1 → left 1. See the pattern? Numbers decrease!",
            vi: "💡 Đường xoắn đi: phải 6 → xuống 5 → trái 5 → lên 3 → phải 3 → xuống 1 → trái 1. Thấy mẫu chưa? Số giảm dần!",
            pl: "💡 Spirala idzie: prawo 6 → dół 5 → lewo 5 → góra 3 → prawo 3 → dół 1 → lewo 1. Widzisz wzór? Liczby maleją!",
          },
        ],
        starterCode: "# Navigate the spiral maze!\n# Pattern: right 6, down 5, left 5, up 3, right 3, down 1, left 1\n# Use loops for each direction!\n\n",
      },
    ],
    solution: "for i in range(6):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()\nturn_right()\nfor i in range(5):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nfor i in range(3):\n    move_forward()\nturn_right()\nmove_forward()\nturn_right()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 175,
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 3: Problem Solving & Optimization
  {
    id: "level-3-1",
    title: "🏃 The Shortcut",
    description: "Find the shortest path! There are multiple ways, but which is best?",
    grid: {
      width: 7,
      height: 7,
      characterStart: { x: 0, y: 3 },
      characterDirection: "right" as const,
      goals: [{ x: 6, y: 3, type: "flag" }],
      obstacles: [
        // Top path obstacles
        { x: 2, y: 0, type: "rock" },
        { x: 2, y: 1, type: "rock" },
        // Middle path obstacles
        { x: 3, y: 3, type: "fire" },
        // Bottom path obstacles  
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
          en: "The middle path has fire! 🔥 You need to go around. Think: Go right 2, then UP or DOWN to avoid fire, then continue right. Which path has more treasure?",
          vi: "Đường giữa có lửa! 🔥 Bạn cần đi vòng. Hãy nghĩ: Đi phải 2, sau đó LÊN hoặc XUỐNG để tránh lửa, rồi tiếp tục đi phải. Đường nào có nhiều kho báu hơn?",
          pl: "Środkowa ścieżka ma ogień! 🔥 Musisz iść dookoła. Pomyśl: Idź prawo 2, potem W GÓRĘ lub W DÓŁ, aby ominąć ogień, potem kontynuuj w prawo. Która ścieżka ma więcej skarbów?",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Top path: right 2 → up 2 → right 3 → down 2 → right 1 (collects 2 gems!)",
            vi: "💡 Đường trên: phải 2 → lên 2 → phải 3 → xuống 2 → phải 1 (lấy 2 viên ngọc!)",
            pl: "💡 Górna ścieżka: prawo 2 → góra 2 → prawo 3 → dół 2 → prawo 1 (zbiera 2 klejnoty!)",
          },
        ],
        starterCode: "# Find the best path around the fire!\n# Top path has gems, bottom has a coin\n# Which will you choose?\n\n",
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
    description: "Master the zigzag pattern! This requires careful planning.",
    grid: {
      width: 8,
      height: 5,
      characterStart: { x: 0, y: 2 },
      characterDirection: "right" as const,
      goals: [{ x: 7, y: 2, type: "gem" }],
      obstacles: [
        // Creates zigzag path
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
          en: "Walls create a zigzag! Pattern: Go down, go right, go up, go right, go down, go right... Notice how it repeats? Think about how to use loops smarter!",
          vi: "Tường tạo đường zigzag! Mẫu: Đi xuống, đi phải, đi lên, đi phải, đi xuống, đi phải... Thấy nó lặp lại không? Nghĩ xem dùng vòng lặp thông minh hơn thế nào!",
          pl: "Ściany tworzą zygzak! Wzór: Idź w dół, idź w prawo, idź w górę, idź w prawo, idź w dół, idź w prawo... Zauważ, jak się powtarza? Pomyśl, jak używać pętli mądrzej!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Each zigzag section: turn_right/left → forward 2 → turn back → forward 2. The pattern repeats 3 times!",
            vi: "💡 Mỗi phần zigzag: quay phải/trái → tiến 2 → quay lại → tiến 2. Mẫu lặp lại 3 lần!",
            pl: "💡 Każda sekcja zygzaka: skręć prawo/lewo → naprzód 2 → skręć z powrotem → naprzód 2. Wzór powtarza się 3 razy!",
          },
        ],
        starterCode: "# Navigate the zigzag!\n# Try to spot the repeating pattern\n# Can you collect all 3 stars?\n\n",
      },
    ],
    solution: "turn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()\nturn_left()\nfor i in range(2):\n    move_forward()\nturn_left()\nmove_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true, collectAll: true },
    xpReward: 200,
    theme: "space" as const,
    characterSprite: "robot" as const,
  },

  // UNIT 4: Advanced Challenges
  {
    id: "level-4-1",
    title: "🏆 The Gauntlet",
    description: "The ultimate challenge! Combine everything you've learned.",
    grid: {
      width: 9,
      height: 9,
      characterStart: { x: 0, y: 4 },
      characterDirection: "right" as const,
      goals: [{ x: 8, y: 4, type: "gem" }],
      obstacles: [
        // Top obstacles
        { x: 2, y: 0, type: "fire" }, { x: 2, y: 1, type: "fire" },
        { x: 4, y: 0, type: "water" }, { x: 4, y: 1, type: "water" }, { x: 4, y: 2, type: "water" },
        { x: 6, y: 0, type: "fire" }, { x: 6, y: 1, type: "fire" },
        // Middle obstacles (creates narrow passages)
        { x: 2, y: 3, type: "wall" }, { x: 2, y: 4, type: "wall" }, { x: 2, y: 5, type: "wall" },
        { x: 4, y: 4, type: "lava" },
        { x: 6, y: 3, type: "wall" }, { x: 6, y: 4, type: "wall" }, { x: 6, y: 5, type: "wall" },
        // Bottom obstacles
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
          en: "This is the final challenge! Plan your route: You must go up or down to avoid the middle walls. The top path (through row 2) has gems, the bottom (row 6) has stars. Choose wisely and use efficient loops!",
          vi: "Đây là thử thách cuối cùng! Lên kế hoạch: Bạn phải đi lên hoặc xuống để tránh tường giữa. Đường trên (hàng 2) có ngọc, đường dưới (hàng 6) có sao. Chọn khôn ngoan và dùng vòng lặp hiệu quả!",
          pl: "To ostatnie wyzwanie! Zaplanuj trasę: Musisz iść w górę lub w dół, aby ominąć środkowe ściany. Górna ścieżka (rząd 2) ma klejnoty, dolna (rząd 6) ma gwiazdy. Wybierz mądrze i używaj wydajnych pętli!",
        },
        expectedPattern: "for.*range",
        hints: [
          {
            en: "💡 Top path: up 2 → right 8 → down 2. Simple but effective! Use loops: for i in range(2): move_forward() for up, range(8) for right, etc.",
            vi: "💡 Đường trên: lên 2 → phải 8 → xuống 2. Đơn giản nhưng hiệu quả! Dùng vòng lặp: for i in range(2): move_forward() cho lên, range(8) cho phải, v.v.",
            pl: "💡 Górna ścieżka: góra 2 → prawo 8 → dół 2. Proste, ale skuteczne! Użyj pętli: for i in range(2): move_forward() dla góry, range(8) dla prawa, itp.",
          },
        ],
        starterCode: "# The Gauntlet - Final Challenge!\n# Choose your path wisely:\n# - Top path (row 2): Collect gems 💎\n# - Bottom path (row 6): Collect stars ⭐\n# Use loops to keep your code clean!\n\n",
      },
    ],
    solution: "turn_left()\nfor i in range(2):\n    move_forward()\nturn_right()\nfor i in range(8):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()",
    availableCommands: ["move_forward()", "turn_left()", "turn_right()", "for i in range(n):"],
    successConditions: { reachGoal: true },
    xpReward: 300,
    theme: "dungeon" as const,
    characterSprite: "robot" as const,
  },
];

export default function GameDemoPage() {
  const [selectedLevel, setSelectedLevel] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<Record<string, { stars: number; completed: boolean }>>({});

  const currentLevel = DEMO_LEVELS[selectedLevel];

  const handleComplete = (success: boolean, code: string, stars: number) => {
    if (success) {
      setCompletedLevels((prev) => ({
        ...prev,
        [currentLevel.id]: { stars, completed: true },
      }));
    }
  };

  // Group levels by unit
  const units = [
    { name: "Unit 1: Basic Movement & Loops", levels: [0, 1, 2], color: "emerald" },
    { name: "Unit 2: Pattern Recognition", levels: [3, 4], color: "blue" },
    { name: "Unit 3: Problem Solving", levels: [5, 6], color: "purple" },
    { name: "Unit 4: Advanced Challenges", levels: [7], color: "amber" },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <UnifiedSidebar />
      
      <main className="flex-1 flex flex-col overflow-hidden pt-12 pb-12 pr-12 pl-4">
        {/* Header */}
        <div className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 sticky top-0 z-40 shrink-0">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold text-white mb-2">🎮 Code Adventure - Learn to Program!</h1>
            <p className="text-slate-400">Write code to control the robot. Each level teaches you something new!</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-900">
          <div className="max-w-7xl mx-auto">
            {/* Progress Overview */}
            <div className="mb-6 bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white font-medium">Your Progress</span>
                <span className="text-emerald-400 font-bold">
                  {Object.keys(completedLevels).length}/{DEMO_LEVELS.length} Levels Complete
                </span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                  style={{ width: `${(Object.keys(completedLevels).length / DEMO_LEVELS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Level Selector by Units */}
            <div className="mb-6 space-y-4">
              {units.map((unit) => (
                <div key={unit.name} className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
                  <h3 className={`text-${unit.color}-400 font-semibold mb-3 flex items-center gap-2`}>
                    <span className={`w-2 h-2 rounded-full bg-${unit.color}-400`}></span>
                    {unit.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {unit.levels.map((levelIndex) => {
                      const level = DEMO_LEVELS[levelIndex];
                      if (!level) return null;
                      
                      const isCompleted = completedLevels[level.id]?.completed;
                      const stars = completedLevels[level.id]?.stars || 0;
                      const isSelected = selectedLevel === levelIndex;
                      const isLocked = levelIndex > 0 && !completedLevels[DEMO_LEVELS[levelIndex - 1]?.id]?.completed && levelIndex !== selectedLevel;
                      
                      return (
                        <button
                          key={level.id}
                          onClick={() => !isLocked && setSelectedLevel(levelIndex)}
                          disabled={isLocked}
                          className={`
                            px-4 py-3 rounded-xl transition-all text-left min-w-[160px]
                            ${isSelected
                              ? `bg-${unit.color}-500 text-white ring-2 ring-${unit.color}-400 ring-offset-2 ring-offset-slate-900`
                              : isCompleted
                              ? `bg-${unit.color}-500/20 text-${unit.color}-400 border border-${unit.color}-500/30 hover:bg-${unit.color}-500/30`
                              : isLocked
                              ? "bg-slate-800/50 text-slate-500 border border-slate-700/50 cursor-not-allowed opacity-50"
                              : "bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700"
                            }
                          `}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-sm">
                              {isLocked ? "🔒" : ""} {levelIndex + 1}. {level.title.split(" ").slice(1).join(" ")}
                            </span>
                          </div>
                          {isCompleted && (
                            <div className="flex gap-0.5">
                              {[1, 2, 3].map((i) => (
                                <span
                                  key={i}
                                  className={`text-xs ${i <= stars ? "text-yellow-400" : "text-slate-600"}`}
                                >
                                  ⭐
                                </span>
                              ))}
                            </div>
                          )}
                          {!isCompleted && !isLocked && (
                            <span className="text-xs opacity-70">+{level.xpReward} XP</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Game Component */}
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

            {/* Learning Tips */}
            <div className="mt-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">🧠 Programming Concepts You&apos;ll Learn:</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                  <p className="text-emerald-400 font-medium mb-2">📦 Sequencing</p>
                  <p className="text-slate-400 text-sm">Commands run in order, one after another</p>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="text-blue-400 font-medium mb-2">🔁 Loops</p>
                  <p className="text-slate-400 text-sm">Repeat actions without writing code multiple times</p>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="text-purple-400 font-medium mb-2">🧩 Decomposition</p>
                  <p className="text-slate-400 text-sm">Break big problems into smaller steps</p>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
                  <p className="text-amber-400 font-medium mb-2">🔍 Pattern Recognition</p>
                  <p className="text-slate-400 text-sm">Find repeating patterns to simplify code</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
