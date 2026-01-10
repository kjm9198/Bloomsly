"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import {
  Play,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  CheckCircle,
  XCircle,
  Star,
  Trophy,
  Zap,
  Volume2,
  VolumeX,
  Pause,
  Settings,
  Sparkles,
  X,
} from "lucide-react";

// ============================================
// Types
// ============================================

type Direction = "up" | "down" | "left" | "right";

interface Position {
  x: number;
  y: number;
}

interface CellItem {
  x: number;
  y: number;
  type: string;
}

interface GridConfig {
  width: number;
  height: number;
  characterStart: Position;
  characterDirection: Direction;
  goals: CellItem[];
  obstacles: CellItem[];
  collectibles?: CellItem[];
  decorations?: CellItem[];
}

interface Step {
  order: number;
  instruction: { en: string; vi: string; pl: string };
  expectedPattern: string;
  hints: Array<{ en: string; vi: string; pl: string }>;
  starterCode?: string;
}

interface CodePlaygroundGameProps {
  title: string;
  description: string;
  grid: GridConfig;
  steps: Step[];
  solution: string;
  availableCommands: string[];
  successConditions: {
    reachGoal: boolean;
    collectAll?: boolean;
    maxSteps?: number;
    maxLines?: number;
  };
  xpReward: number;
  language: "en" | "vi" | "pl";
  characterSprite?: "robot" | "astronaut" | "wizard" | "explorer";
  theme?: "forest" | "space" | "dungeon" | "ocean" | "galaxy" | "crystal";
  onComplete?: (success: boolean, code: string, stars: number, moves?: number) => void;
}

// Character state
interface CharacterState {
  position: Position;
  direction: Direction;
  collected: string[];
  steps: number;
  goalReached: boolean;
  crashed: boolean;
  crashReason?: string;
  isMoving: boolean;
  currentAnimation: "idle" | "walking" | "turning" | "collecting" | "celebrating" | "crashed";
}

// ============================================
// Character Sprites
// ============================================

const CHARACTER_EMOJIS: Record<string, { up: string; down: string; left: string; right: string; celebrate: string }> = {
  robot: { up: "🤖", down: "🤖", left: "🤖", right: "🤖", celebrate: "🎉" },
  astronaut: { up: "👨‍🚀", down: "👨‍🚀", left: "👨‍🚀", right: "👨‍🚀", celebrate: "🚀" },
  wizard: { up: "🧙", down: "🧙", left: "🧙", right: "🧙", celebrate: "✨" },
  explorer: { up: "🧑‍🔬", down: "🧑‍🔬", left: "🧑‍🔬", right: "🧑‍🔬", celebrate: "🎊" },
};

const THEME_COLORS: Record<string, { bg: string; cell: string; accent: string; border: string }> = {
  forest: { bg: "from-emerald-900 to-green-950", cell: "bg-emerald-800/50", accent: "emerald", border: "border-emerald-600/30" },
  space: { bg: "from-indigo-900 to-purple-950", cell: "bg-indigo-800/50", accent: "indigo", border: "border-indigo-600/30" },
  dungeon: { bg: "from-slate-900 to-zinc-950", cell: "bg-slate-800/50", accent: "amber", border: "border-slate-600/30" },
  ocean: { bg: "from-cyan-900 to-blue-950", cell: "bg-cyan-800/50", accent: "cyan", border: "border-cyan-600/30" },
};

const OBSTACLE_VISUALS: Record<string, string> = {
  wall: "🧱",
  water: "🌊",
  fire: "🔥",
  rock: "🪨",
  tree: "🌲",
  ice: "🧊",
  lava: "🌋",
};

const COLLECTIBLE_VISUALS: Record<string, string> = {
  coin: "🪙",
  key: "🔑",
  star: "⭐",
  gem: "💎",
  heart: "❤️",
  apple: "🍎",
  book: "📖",
};

const GOAL_VISUALS: Record<string, string> = {
  flag: "🚩",
  star: "⭐",
  gem: "💎",
  door: "🚪",
  chest: "🎁",
  home: "🏠",
};

// ============================================
// Main Component
// ============================================

export function CodePlaygroundGame({
  title,
  description,
  grid,
  steps,
  availableCommands,
  successConditions,
  xpReward,
  language,
  characterSprite = "robot",
  theme = "forest",
  onComplete,
}: CodePlaygroundGameProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [code, setCode] = useState(steps[0]?.starterCode || "# Write your code here!\n");
  const [showHint, setShowHint] = useState(false);
  const [showAIExplain, setShowAIExplain] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState<"slow" | "normal" | "fast">("normal");
  const [showSettings, setShowSettings] = useState(false);
  
  const [characterState, setCharacterState] = useState<CharacterState>({
    position: { ...grid.characterStart },
    direction: grid.characterDirection,
    collected: [],
    steps: 0,
    goalReached: false,
    crashed: false,
    isMoving: false,
    currentAnimation: "idle",
  });
  
  const [executionLog, setExecutionLog] = useState<Array<{ type: "info" | "success" | "error"; message: string }>>([]);
  const [stepValidation, setStepValidation] = useState<"idle" | "correct" | "incorrect">("idle");
  const [starsEarned, setStarsEarned] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  
  const animationRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pauseRef = useRef(false);
  const codeEditorRef = useRef<HTMLTextAreaElement>(null);

  const themeColors = THEME_COLORS[theme];
  const characterEmoji = CHARACTER_EMOJIS[characterSprite];
  
  // Animation speeds
  const ANIMATION_DELAYS = { slow: 800, normal: 400, fast: 200 };

  // Get localized text
  const getText = useCallback(
    (obj: { en: string; vi: string; pl: string }) => obj[language] || obj.en,
    [language]
  );

  // AI Explanations for commands - Safe, pre-written content
  const getAIExplanation = useCallback(() => {
    const commandExplanations: Record<string, { en: string; vi: string; pl: string }> = {
      up: {
        en: "🔼 **up(n)** - Moves the character UP by n steps. Example: `up(3)` moves 3 steps up.",
        vi: "🔼 **up(n)** - Di chuyển nhân vật LÊN n bước. Ví dụ: `up(3)` di chuyển 3 bước lên.",
        pl: "🔼 **up(n)** - Przesuwa postać W GÓRĘ o n kroków. Przykład: `up(3)` przesuwa 3 kroki w górę."
      },
      down: {
        en: "🔽 **down(n)** - Moves the character DOWN by n steps. Example: `down(2)` moves 2 steps down.",
        vi: "🔽 **down(n)** - Di chuyển nhân vật XUỐNG n bước. Ví dụ: `down(2)` di chuyển 2 bước xuống.",
        pl: "🔽 **down(n)** - Przesuwa postać W DÓŁ o n kroków. Przykład: `down(2)` przesuwa 2 kroki w dół."
      },
      left: {
        en: "◀️ **left(n)** - Moves the character LEFT by n steps. Example: `left(4)` moves 4 steps left.",
        vi: "◀️ **left(n)** - Di chuyển nhân vật TRÁI n bước. Ví dụ: `left(4)` di chuyển 4 bước trái.",
        pl: "◀️ **left(n)** - Przesuwa postać W LEWO o n kroków. Przykład: `left(4)` przesuwa 4 kroki w lewo."
      },
      right: {
        en: "▶️ **right(n)** - Moves the character RIGHT by n steps. Example: `right(5)` moves 5 steps right.",
        vi: "▶️ **right(n)** - Di chuyển nhân vật PHẢI n bước. Ví dụ: `right(5)` di chuyển 5 bước phải.",
        pl: "▶️ **right(n)** - Przesuwa postać W PRAWO o n kroków. Przykład: `right(5)` przesuwa 5 kroki w prawo."
      },
      collect: {
        en: "🎯 **collect()** - Collects an item at the current position. Use when standing on a collectible!",
        vi: "🎯 **collect()** - Thu thập vật phẩm tại vị trí hiện tại. Sử dụng khi đứng trên vật phẩm!",
        pl: "🎯 **collect()** - Zbiera przedmiot na bieżącej pozycji. Użyj, gdy stoisz na przedmiocie!"
      },
      repeat: {
        en: "🔄 **for i in range(n):** - Repeats commands n times. Great for repetitive movements!",
        vi: "🔄 **for i in range(n):** - Lặp lại các lệnh n lần. Tuyệt vời cho các di chuyển lặp đi lặp lại!",
        pl: "🔄 **for i in range(n):** - Powtarza komendy n razy. Świetne dla powtarzalnych ruchów!"
      }
    };

    const tips: { en: string; vi: string; pl: string } = {
      en: "💡 **Tips:**\n• Count the grid squares to know how many steps!\n• Obstacles (🧱) block your path - go around them!\n• Reach the goal (🚩) to complete the level.",
      vi: "💡 **Mẹo:**\n• Đếm ô lưới để biết cần bao nhiêu bước!\n• Chướng ngại vật (🧱) chặn đường - hãy đi vòng!\n• Đến đích (🚩) để hoàn thành màn chơi.",
      pl: "💡 **Wskazówki:**\n• Policz kratki siatki, aby wiedzieć ile kroków!\n• Przeszkody (🧱) blokują drogę - obejdź je!\n• Dotrzyj do celu (🚩), aby ukończyć poziom."
    };

    const relevantCommands = availableCommands
      .filter(cmd => commandExplanations[cmd])
      .map(cmd => commandExplanations[cmd][language])
      .join('\n\n');

    return `${relevantCommands}\n\n${tips[language]}`;
  }, [availableCommands, language]);

  // Play sound effect (placeholder - you can add actual sound files)
  const playSound = useCallback((type: "move" | "collect" | "goal" | "crash" | "success") => {
    if (!soundEnabled) return;
    // Sound implementation would go here
    // For now, we use visual feedback
    console.log(`🔊 Sound: ${type}`);
  }, [soundEnabled]);

  // Reset character to initial state
  const resetCharacter = useCallback(() => {
    setCharacterState({
      position: { ...grid.characterStart },
      direction: grid.characterDirection,
      collected: [],
      steps: 0,
      goalReached: false,
      crashed: false,
      isMoving: false,
      currentAnimation: "idle",
    });
    setExecutionLog([]);
    setIsRunning(false);
    setIsPaused(false);
    setShowCelebration(false);
    setStepValidation("idle");
    pauseRef.current = false;
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
  }, [grid]);

  // Parse and execute code
  const executeCode = useCallback(async () => {
    resetCharacter();
    setIsRunning(true);
    setExecutionLog([]);

    const states: CharacterState[] = [];
    const currentState: CharacterState = {
      position: { ...grid.characterStart },
      direction: grid.characterDirection,
      collected: [],
      steps: 0,
      goalReached: false,
      crashed: false,
      isMoving: false,
      currentAnimation: "idle",
    };
    states.push({ ...currentState, collected: [...currentState.collected] });

    const log: Array<{ type: "info" | "success" | "error"; message: string }> = [];

    // Parse code
    const lines = code.split("\n").filter((line) => line.trim() && !line.trim().startsWith("#"));

    const moveForward = () => {
      const { x, y } = currentState.position;
      let newX = x, newY = y;

      switch (currentState.direction) {
        case "up": newY = y - 1; break;
        case "down": newY = y + 1; break;
        case "left": newX = x - 1; break;
        case "right": newX = x + 1; break;
      }

      // Check bounds
      if (newX < 0 || newX >= grid.width || newY < 0 || newY >= grid.height) {
        currentState.crashed = true;
        currentState.crashReason = "Oops! Hit the edge of the world!";
        currentState.currentAnimation = "crashed";
        log.push({ type: "error", message: "💥 Crashed into boundary!" });
        return;
      }

      // Check obstacles
      const obstacle = grid.obstacles.find((o) => o.x === newX && o.y === newY);
      if (obstacle) {
        currentState.crashed = true;
        currentState.crashReason = `Oops! Bumped into ${obstacle.type}!`;
        currentState.currentAnimation = "crashed";
        log.push({ type: "error", message: `💥 Crashed into ${OBSTACLE_VISUALS[obstacle.type] || obstacle.type}!` });
        return;
      }

      currentState.position = { x: newX, y: newY };
      currentState.steps++;
      currentState.currentAnimation = "walking";
      log.push({ type: "info", message: `➡️ Moved forward to (${newX}, ${newY})` });

      // Check collectibles
      const collectible = grid.collectibles?.find((c) => c.x === newX && c.y === newY);
      if (collectible && !currentState.collected.includes(`${newX},${newY}`)) {
        currentState.collected.push(`${newX},${newY}`);
        currentState.currentAnimation = "collecting";
        log.push({ type: "success", message: `✨ Collected ${COLLECTIBLE_VISUALS[collectible.type] || collectible.type}!` });
        playSound("collect");
      }

      // Check goals
      const goal = grid.goals.find((g) => g.x === newX && g.y === newY);
      if (goal) {
        currentState.goalReached = true;
        currentState.currentAnimation = "celebrating";
        log.push({ type: "success", message: `🎯 Reached the goal! ${GOAL_VISUALS[goal.type] || "🏁"}` });
        playSound("goal");
      }
    };

    const turnLeft = () => {
      const directions: Direction[] = ["up", "left", "down", "right"];
      const currentIndex = directions.indexOf(currentState.direction);
      currentState.direction = directions[(currentIndex + 1) % 4];
      currentState.currentAnimation = "turning";
      log.push({ type: "info", message: `↺ Turned left, now facing ${currentState.direction}` });
    };

    const turnRight = () => {
      const directions: Direction[] = ["up", "right", "down", "left"];
      const currentIndex = directions.indexOf(currentState.direction);
      currentState.direction = directions[(currentIndex + 1) % 4];
      currentState.currentAnimation = "turning";
      log.push({ type: "info", message: `↻ Turned right, now facing ${currentState.direction}` });
    };

    const pickUp = () => {
      const { x, y } = currentState.position;
      const collectible = grid.collectibles?.find((c) => c.x === x && c.y === y);
      if (collectible && !currentState.collected.includes(`${x},${y}`)) {
        currentState.collected.push(`${x},${y}`);
        currentState.currentAnimation = "collecting";
        log.push({ type: "success", message: `✋ Picked up ${COLLECTIBLE_VISUALS[collectible.type] || collectible.type}!` });
        playSound("collect");
      } else {
        log.push({ type: "info", message: `Nothing to pick up here` });
      }
    };

    // Execute each line
    for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
      if (currentState.crashed) break;
      const line = lines[lineIdx];
      const trimmedLine = line.trim();

      // Handle for loops
      const forMatch = trimmedLine.match(/for\s+\w+\s+in\s+range\((\d+)\):/);
      if (forMatch) {
        const iterations = parseInt(forMatch[1]);
        const loopBody: string[] = [];
        
        // Collect indented lines
        for (let i = lineIdx + 1; i < lines.length; i++) {
          if (lines[i].startsWith("    ") || lines[i].startsWith("\t")) {
            loopBody.push(lines[i].trim());
          } else {
            break;
          }
        }

        // Execute loop body
        for (let i = 0; i < iterations && !currentState.crashed; i++) {
          for (const bodyLine of loopBody) {
            if (currentState.crashed) break;
            
            if (bodyLine.includes("move_forward()")) {
              moveForward();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("turn_left()")) {
              turnLeft();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("turn_right()")) {
              turnRight();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("pick_up()")) {
              pickUp();
              states.push({ ...currentState, collected: [...currentState.collected] });
            }
          }
        }
        // Skip loop body lines
        while (lineIdx + 1 < lines.length && (lines[lineIdx + 1].startsWith("    ") || lines[lineIdx + 1].startsWith("\t"))) {
          lineIdx++;
        }
        continue;
      }

      // Handle simple commands
      if (trimmedLine.includes("move_forward()")) {
        moveForward();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("turn_left()")) {
        turnLeft();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("turn_right()")) {
        turnRight();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("pick_up()")) {
        pickUp();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("print(")) {
        const match = trimmedLine.match(/print\(["'](.*)["']\)/);
        if (match) {
          log.push({ type: "info", message: `📢 ${match[1]}` });
        }
      }
    }

    setExecutionLog(log);

    // Animate through states
    let index = 0;
    const animate = () => {
      if (pauseRef.current) {
        animationRef.current = setTimeout(animate, 100);
        return;
      }
      
      if (index < states.length) {
        setCharacterState(states[index]);
        index++;
        animationRef.current = setTimeout(animate, ANIMATION_DELAYS[animationSpeed]);
      } else {
        setIsRunning(false);
        
        // Check success
        const finalState = states[states.length - 1];
        const success =
          !finalState.crashed &&
          (!successConditions.reachGoal || finalState.goalReached) &&
          (!successConditions.collectAll ||
            finalState.collected.length === (grid.collectibles?.length || 0));

        if (success) {
          setStepValidation("correct");
          playSound("success");
          
          // Calculate stars
          let stars = 3;
          if (successConditions.maxSteps && finalState.steps > successConditions.maxSteps) {
            stars = Math.max(1, stars - 1);
          }
          if (successConditions.maxLines && code.split("\n").filter(l => l.trim()).length > successConditions.maxLines) {
            stars = Math.max(1, stars - 1);
          }
          setStarsEarned(stars);
          
          // Show celebration
          setShowCelebration(true);
          setTimeout(() => setShowCelebration(false), 3000);
          
          if (currentStep === steps.length - 1) {
            onComplete?.(true, code, stars, finalState.steps);
          }
        } else {
          setStepValidation("incorrect");
          playSound("crash");
        }
      }
    };

    animate();
  }, [code, grid, resetCharacter, successConditions, currentStep, steps.length, onComplete, animationSpeed, playSound]);

  // Toggle pause
  const togglePause = useCallback(() => {
    pauseRef.current = !pauseRef.current;
    setIsPaused(!isPaused);
  }, [isPaused]);

  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && e.ctrlKey) {
        e.preventDefault();
        executeCode();
      }
      if (e.key === "r" && e.ctrlKey) {
        e.preventDefault();
        resetCharacter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [executeCode, resetCharacter]);

  // Render grid cell
  const renderCell = (x: number, y: number) => {
    const isCharacter = characterState.position.x === x && characterState.position.y === y;
    const obstacle = grid.obstacles.find((o) => o.x === x && o.y === y);
    const goal = grid.goals.find((g) => g.x === x && g.y === y);
    const collectible = grid.collectibles?.find((c) => c.x === x && c.y === y);
    const decoration = grid.decorations?.find((d) => d.x === x && d.y === y);
    const isCollected = characterState.collected.includes(`${x},${y}`);

    let cellContent = null;
    let bgClass = themeColors.cell;

    if (obstacle) {
      bgClass = "bg-slate-700/80";
      cellContent = (
        <span className="text-xl sm:text-2xl transform hover:scale-110 transition-transform">
          {OBSTACLE_VISUALS[obstacle.type] || "🚧"}
        </span>
      );
    } else if (goal && !isCharacter) {
      bgClass = "bg-yellow-500/20";
      cellContent = (
        <span className={`text-xl sm:text-2xl animate-pulse transform hover:scale-110 transition-transform`}>
          {GOAL_VISUALS[goal.type] || "🎯"}
        </span>
      );
    } else if (collectible && !isCollected) {
      cellContent = (
        <span className="text-lg sm:text-xl animate-bounce">
          {COLLECTIBLE_VISUALS[collectible.type] || "⭐"}
        </span>
      );
    } else if (decoration) {
      cellContent = (
        <span className="text-sm opacity-50">{decoration.type}</span>
      );
    }

    if (isCharacter) {
      const directionRotation: Record<Direction, string> = {
        up: "rotate-0",
        right: "rotate-90",
        down: "rotate-180",
        left: "-rotate-90",
      };

      cellContent = (
        <div
          className={`
            w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center
            transition-all duration-300 transform
            ${characterState.crashed
              ? "bg-red-500 animate-shake"
              : characterState.goalReached
              ? "bg-yellow-500 animate-bounce"
              : characterState.currentAnimation === "walking"
              ? "bg-blue-500 animate-pulse"
              : "bg-blue-500"
            }
            ${directionRotation[characterState.direction]}
            shadow-lg
          `}
        >
          <span className="text-2xl sm:text-3xl transform -rotate-inherit">
            {characterState.crashed 
              ? "😵" 
              : characterState.goalReached 
              ? characterEmoji.celebrate 
              : characterEmoji[characterState.direction]}
          </span>
        </div>
      );
    }

    return (
      <div
        key={`${x}-${y}`}
        className={`
          w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center
          border ${themeColors.border} ${bgClass}
          transition-all duration-200 relative
          ${isCharacter ? "z-10" : ""}
        `}
      >
        {cellContent}
        {/* Grid coordinate for debugging */}
        {/* <span className="absolute bottom-0 right-0 text-[8px] text-slate-600">{x},{y}</span> */}
      </div>
    );
  };

  const currentStepData = steps[currentStep];

  return (
    <div className={`bg-gradient-to-br ${themeColors.bg} rounded-xl sm:rounded-2xl overflow-hidden border border-slate-700 shadow-2xl`}>
      {/* Header */}
      <div className="bg-slate-900/80 backdrop-blur-sm p-3 sm:p-4 border-b border-slate-700">
        <div className="flex items-center justify-between flex-wrap gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-lg sm:rounded-xl bg-${themeColors.accent}-500/20 flex items-center justify-center`}>
              <span className="text-xl sm:text-2xl">{characterEmoji.right}</span>
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-white truncate">{title}</h3>
              <p className="text-slate-400 text-xs sm:text-sm truncate">{description}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* XP Reward */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-500/20 rounded-full text-yellow-400">
              <Zap className="w-4 h-4" />
              <span className="font-bold text-sm">{xpReward} XP</span>
            </div>
            
            {/* Settings */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="mt-4 p-3 bg-slate-800/50 rounded-lg flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Sound:</span>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-lg ${soundEnabled ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-700 text-slate-400"}`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Speed:</span>
              {(["slow", "normal", "fast"] as const).map((speed) => (
                <button
                  key={speed}
                  onClick={() => setAnimationSpeed(speed)}
                  className={`px-3 py-1 rounded text-xs font-medium ${
                    animationSpeed === speed
                      ? "bg-blue-500 text-white"
                      : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {speed}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content - Split Screen - Stacked on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[500px] lg:min-h-[700px]">
        {/* Left Side - Code Editor */}
        <div className="bg-slate-900/50 lg:border-r border-slate-700 flex flex-col order-2 lg:order-1">
          {/* Step Progress */}
          <div className="p-4 sm:p-6 border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 sm:h-2.5 flex-1 rounded-full transition-all duration-500 ${
                    index < currentStep
                      ? "bg-linear-to-r from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/50"
                      : index === currentStep
                      ? "bg-linear-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/50 animate-pulse"
                      : "bg-slate-700/50"
                  }`}
                />
              ))}
            </div>
            
            {/* Current Step Instruction - Enhanced card */}
            {currentStepData && (
              <div className="bg-linear-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-blue-500/30 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg">
                <div className="flex items-start gap-2 sm:gap-3">
                  <span className="bg-linear-to-br from-blue-500 to-purple-600 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg shrink-0 shadow-md">
                    Step {currentStep + 1}
                  </span>
                  <p className="text-white text-xs sm:text-sm leading-relaxed pt-0.5">{getText(currentStepData.instruction)}</p>
                </div>
              </div>
            )}
          </div>

          {/* Available Commands - Enhanced pills */}
          <div className="p-4 sm:p-6 border-b border-slate-700/50 bg-slate-900/30">
            <p className="text-slate-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-2 sm:mb-3 flex items-center gap-2">
              Available Commands
            </p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {availableCommands.map((cmd, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (codeEditorRef.current) {
                      const start = codeEditorRef.current.selectionStart;
                      const newCode = code.slice(0, start) + cmd + "\n" + code.slice(start);
                      setCode(newCode);
                      setStepValidation("idle");
                    }
                  }}
                  className="px-2 sm:px-3 py-1.5 sm:py-2 bg-slate-800/80 hover:bg-slate-700 hover:shadow-lg hover:shadow-emerald-500/20 text-emerald-400 text-[10px] sm:text-xs rounded-lg font-mono transition-all duration-200 cursor-pointer border border-slate-700/50 hover:border-emerald-500/50 active:scale-95"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Code Editor - Enhanced Monaco-style */}
          <div className="flex-1 p-4 sm:p-6 flex flex-col bg-slate-900/30">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <span className="text-slate-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider flex items-center gap-2">
                Your Code
              </span>
              <span className="hidden sm:block text-slate-500 text-xs bg-slate-800/60 px-2 py-1 rounded-md">Ctrl+Enter to run</span>
            </div>
            
            <div className="relative flex-1 min-h-[150px]">
              <div className="absolute left-0 top-0 w-8 sm:w-10 bg-slate-800/80 backdrop-blur-sm h-full rounded-l-xl sm:rounded-l-2xl flex flex-col items-center pt-3 sm:pt-5 text-slate-500 text-[10px] sm:text-xs font-mono border-r border-slate-700/50">
                {code.split("\n").map((_, i) => (
                  <div key={i} className="h-6 flex items-center">{i + 1}</div>
                ))}
              </div>
              <textarea
                ref={codeEditorRef}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setStepValidation("idle");
                }}
                placeholder="# Write your Python code here..."
                className="w-full h-full min-h-[150px] sm:min-h-[200px] bg-slate-950/80 backdrop-blur-sm text-emerald-400 font-mono text-xs sm:text-sm p-3 sm:p-5 pl-10 sm:pl-14 rounded-xl sm:rounded-2xl border border-slate-700/50 focus:outline-none focus:border-emerald-500/50 focus:shadow-lg focus:shadow-emerald-500/10 resize-none transition-all duration-200"
                spellCheck={false}
              />
              
              {/* Validation Icon - Enhanced with backdrop */}
              {stepValidation === "correct" && (
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 text-emerald-400 animate-bounce bg-emerald-500/20 backdrop-blur-sm rounded-full p-1.5 sm:p-2 border border-emerald-500/30">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
              {stepValidation === "incorrect" && (
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 text-red-400 animate-shake bg-red-500/20 backdrop-blur-sm rounded-full p-1.5 sm:p-2 border border-red-500/30">
                  <XCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              )}
            </div>
          </div>

          {/* Controls - Enhanced buttons */}
          <div className="p-4 sm:p-6 border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-sm space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={resetCharacter}
                  className="px-2.5 sm:px-4 py-2 sm:py-2.5 bg-slate-800/80 hover:bg-slate-700 hover:shadow-lg hover:shadow-slate-500/20 text-white rounded-lg sm:rounded-xl flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm transition-all duration-200 border border-slate-700/50 hover:border-slate-600 font-medium"
                >
                  <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span className="hidden xs:inline">Reset</span>
                </button>
                
                {isRunning && (
                  <button
                    onClick={togglePause}
                    className="px-2.5 sm:px-4 py-2 sm:py-2.5 bg-yellow-500/20 hover:bg-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/20 text-yellow-400 rounded-lg sm:rounded-xl flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm transition-all duration-200 border border-yellow-500/30 hover:border-yellow-500/50 font-medium"
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                    <span className="hidden xs:inline">{isPaused ? "Resume" : "Pause"}</span>
                  </button>
                )}
              </div>

              <button
                onClick={executeCode}
                disabled={isRunning && !isPaused}
                className="px-4 sm:px-6 py-2 sm:py-2.5 bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:from-emerald-500/50 disabled:to-teal-500/50 text-white rounded-lg sm:rounded-xl flex items-center gap-1.5 sm:gap-2 text-sm font-bold transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-emerald-500/30 border border-white/20 active:scale-95 disabled:scale-100"
              >
                <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" />
                {isRunning ? "Running..." : "▶ Run"}
              </button>
            </div>

            {/* Hint & AI Explain - Refined styling */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => {
                    setShowHint(!showHint);
                    setShowAIExplain(false);
                  }}
                  className="px-2.5 sm:px-4 py-2 sm:py-2.5 bg-yellow-500/20 hover:bg-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/20 text-yellow-400 rounded-lg sm:rounded-xl flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm transition-all duration-200 border border-yellow-500/30 hover:border-yellow-500/50 font-medium"
                >
                  <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  {showHint ? "Hide" : "💡 Hint"}
                </button>
                
                <button
                  onClick={() => {
                    setShowAIExplain(!showAIExplain);
                    setShowHint(false);
                  }}
                  className="px-4 py-2.5 bg-purple-500/20 hover:bg-purple-500/30 hover:shadow-lg hover:shadow-purple-500/20 text-purple-400 rounded-xl flex items-center gap-2 text-sm transition-all duration-200 border border-purple-500/30 hover:border-purple-500/50 font-medium"
                >
                  <Sparkles className="w-4 h-4" />
                  {showAIExplain ? "Hide" : "✨ Explain"}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="p-2.5 bg-slate-800/80 hover:bg-slate-700 disabled:bg-slate-800/40 disabled:text-slate-600 text-white rounded-xl transition-all duration-200 border border-slate-700/50 hover:border-slate-600 hover:shadow-lg disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-slate-400 text-sm px-2 font-medium">
                  {currentStep + 1} / {steps.length}
                </span>
                <button
                  onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                  disabled={currentStep === steps.length - 1}
                  className="p-2.5 bg-slate-800/80 hover:bg-slate-700 disabled:bg-slate-800/40 disabled:text-slate-600 text-white rounded-xl transition-all duration-200 border border-slate-700/50 hover:border-slate-600 hover:shadow-lg disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Hint Display - Enhanced card */}
            {showHint && currentStepData && currentStepData.hints.length > 0 && (
              <div className="bg-yellow-500/15 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-4 shadow-lg">
                <p className="text-yellow-300 text-sm leading-relaxed">
                  💡 {getText(currentStepData.hints[0])}
                </p>
              </div>
            )}

            {/* AI Explain Panel - Safe, contextual explanations */}
            {showAIExplain && (
              <div className="bg-purple-500/15 backdrop-blur-sm border border-purple-500/30 rounded-xl p-4 shadow-lg relative">
                <button
                  onClick={() => setShowAIExplain(false)}
                  className="absolute top-2 right-2 p-1 text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-300 font-semibold text-sm">
                    {language === 'en' ? 'Command Guide' : language === 'vi' ? 'Hướng dẫn lệnh' : 'Przewodnik po komendach'}
                  </span>
                </div>
                <div className="text-purple-200 text-sm leading-relaxed whitespace-pre-line space-y-2">
                  {getAIExplanation().split('\n').map((line, i) => (
                    <p key={i} className={line.startsWith('💡') || line.startsWith('🔼') || line.startsWith('🔽') || line.startsWith('◀️') || line.startsWith('▶️') || line.startsWith('🎯') || line.startsWith('🔄') ? '' : 'pl-4'}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Game Canvas */}
        <div className="flex flex-col order-1 lg:order-2 border-b lg:border-b-0 border-slate-700">
          {/* Game Grid */}
          <div className="flex-1 flex items-center justify-center p-3 sm:p-4 relative min-h-[280px] sm:min-h-[350px]">
            {/* Celebration Overlay */}
            {showCelebration && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-20 animate-fadeIn">
                <div className="text-center">
                  <div className="text-5xl sm:text-6xl mb-3 sm:mb-4 animate-bounce">🎉</div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Amazing!</h2>
                  <div className="flex justify-center gap-1 mb-3 sm:mb-4">
                    {[1, 2, 3].map((i) => (
                      <Star
                        key={i}
                        className={`w-8 h-8 sm:w-10 sm:h-10 ${
                          i <= starsEarned
                            ? "text-yellow-400 fill-yellow-400 animate-pulse"
                            : "text-slate-600"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-emerald-400 text-lg sm:text-xl">+{xpReward} XP</p>
                </div>
              </div>
            )}

            <div
              className="grid gap-0.5 bg-slate-900/50 p-2 sm:p-3 rounded-lg sm:rounded-xl shadow-inner w-full max-w-[300px] sm:max-w-[400px]"
              style={{
                gridTemplateColumns: `repeat(${grid.width}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: grid.height }, (_, y) =>
                Array.from({ length: grid.width }, (_, x) => renderCell(x, y))
              )}
            </div>
          </div>

          {/* Status Bar - Enhanced cards */}
          <div className="p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm border-t border-slate-700/50">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
              <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 sm:p-4 border border-slate-700/40 hover:border-slate-600/60 hover:shadow-lg transition-all">
                <p className="text-slate-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-1 sm:mb-2">Steps</p>
                <p className="text-white text-lg sm:text-2xl font-bold">{characterState.steps}</p>
                {successConditions.maxSteps && (
                  <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5 sm:mt-1">/ {successConditions.maxSteps}</p>
                )}
              </div>
              <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 sm:p-4 border border-slate-700/40 hover:border-slate-600/60 hover:shadow-lg transition-all">
                <p className="text-slate-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-1 sm:mb-2">Collected</p>
                <p className="text-white text-lg sm:text-2xl font-bold">
                  {characterState.collected.length}
                  {grid.collectibles && (
                    <span className="text-slate-500 text-sm sm:text-base">/{grid.collectibles.length}</span>
                  )}
                </p>
              </div>
              <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 sm:p-4 border border-slate-700/40 hover:border-slate-600/60 hover:shadow-lg transition-all">
                <p className="text-slate-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-1 sm:mb-2">Status</p>
                <div className="flex items-center justify-center gap-1">
                  {characterState.crashed ? (
                    <span className="text-red-400 font-bold text-xs sm:text-sm">Crashed!</span>
                  ) : characterState.goalReached ? (
                    <span className="text-emerald-400 font-bold text-xs sm:text-sm flex items-center gap-1">
                      <Trophy className="w-3 h-3 sm:w-4 sm:h-4" /> Goal!
                    </span>
                  ) : (
                    <span className="text-blue-400 font-bold text-sm">Ready</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Execution Log - Enhanced */}
          {executionLog.length > 0 && (
            <div className="p-6 bg-slate-900/50 backdrop-blur-sm border-t border-slate-700/50 max-h-40 overflow-y-auto">
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="text-base">📋</span> Execution Log
              </p>
              <div className="space-y-1">
                {executionLog.map((log, i) => (
                  <p
                    key={i}
                    className={`text-xs font-mono ${
                      log.type === "error"
                        ? "text-red-400"
                        : log.type === "success"
                        ? "text-emerald-400"
                        : "text-slate-300"
                    }`}
                  >
                    {log.message}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Success/Failure Messages - Enhanced cards */}
          {stepValidation === "correct" && !showCelebration && (
            <div className="p-6 bg-linear-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-sm border-t border-emerald-500/40 flex items-center gap-4 shadow-inner">
              <div className="w-12 h-12 bg-emerald-500/30 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0 border border-emerald-500/50">
                <CheckCircle className="w-7 h-7 text-emerald-300" />
              </div>
              <div>
                <p className="text-emerald-300 font-bold text-base">🎉 Great job!</p>
                <p className="text-emerald-200 text-sm">
                  {currentStep === steps.length - 1
                    ? `You've completed the challenge! +${xpReward} XP`
                    : "Move to the next step to continue."}
                </p>
              </div>
            </div>
          )}

          {stepValidation === "incorrect" && (
            <div className="p-6 bg-linear-to-r from-red-500/20 to-orange-500/20 backdrop-blur-sm border-t border-red-500/40 flex items-center gap-4 shadow-inner">
              <div className="w-12 h-12 bg-red-500/30 backdrop-blur-sm rounded-2xl flex items-center justify-center shrink-0 border border-red-500/50">
                <XCircle className="w-7 h-7 text-red-300" />
              </div>
              <div>
                <p className="text-red-300 font-bold text-base">Oops!</p>
                <p className="text-red-200 text-sm">{characterState.crashReason || "Try again! Check your code and the grid."}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
