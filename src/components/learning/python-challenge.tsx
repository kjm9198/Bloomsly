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
  Bot,
  Star,
  Gem,
  Flag,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

// Grid cell types
type Direction = "up" | "down" | "left" | "right";

interface Position {
  x: number;
  y: number;
}

interface GridConfig {
  width: number;
  height: number;
  robotStart: Position;
  robotDirection: Direction;
  goals: Array<{ x: number; y: number; type: "star" | "gem" | "flag" }>;
  obstacles: Array<{ x: number; y: number; type: "wall" | "water" | "fire" }>;
  collectibles?: Array<{ x: number; y: number; type: string }>;
}

interface Step {
  order: number;
  instruction: { en: string; vi: string; pl: string };
  expectedPattern: string;
  hints: Array<{ en: string; vi: string; pl: string }>;
  starterCode?: string;
}

interface PythonChallengeProps {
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
  onComplete?: (success: boolean, code: string) => void;
}

// Robot state
interface RobotState {
  position: Position;
  direction: Direction;
  collected: string[];
  steps: number;
  goalReached: boolean;
  crashed: boolean;
  crashReason?: string;
}

export function PythonChallenge({
  title,
  description,
  grid,
  steps,
  solution: _solution, // eslint-disable-line @typescript-eslint/no-unused-vars
  availableCommands,
  successConditions,
  xpReward,
  language,
  onComplete,
}: PythonChallengeProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [code, setCode] = useState(steps[0]?.starterCode || "");
  const [showHint, setShowHint] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [robotState, setRobotState] = useState<RobotState>({
    position: { ...grid.robotStart },
    direction: grid.robotDirection,
    collected: [],
    steps: 0,
    goalReached: false,
    crashed: false,
  });
  const [animationSteps, setAnimationSteps] = useState<RobotState[]>([]); // eslint-disable-line @typescript-eslint/no-unused-vars
  const [currentAnimationIndex, setCurrentAnimationIndex] = useState(-1); // eslint-disable-line @typescript-eslint/no-unused-vars
  const [executionLog, setExecutionLog] = useState<string[]>([]);
  const [stepValidation, setStepValidation] = useState<"idle" | "correct" | "incorrect">("idle");
  const animationRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Get localized text
  const getText = useCallback(
    (obj: { en: string; vi: string; pl: string }) => obj[language] || obj.en,
    [language]
  );

  // Reset robot to initial state
  const resetRobot = useCallback(() => {
    setRobotState({
      position: { ...grid.robotStart },
      direction: grid.robotDirection,
      collected: [],
      steps: 0,
      goalReached: false,
      crashed: false,
    });
    setAnimationSteps([]);
    setCurrentAnimationIndex(-1);
    setExecutionLog([]);
    setIsRunning(false);
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
  }, [grid]);

  // Parse and execute Python code (simplified interpreter)
  const executeCode = useCallback(() => {
    resetRobot();
    setIsRunning(true);
    setExecutionLog([]);

    const states: RobotState[] = [];
    let currentState: RobotState = { // eslint-disable-line prefer-const
      position: { ...grid.robotStart },
      direction: grid.robotDirection,
      collected: [],
      steps: 0,
      goalReached: false,
      crashed: false,
    };
    states.push({ ...currentState });

    const log: string[] = [];

    // Simple Python interpreter for robot commands
    const lines = code.split("\n").filter((line) => line.trim() && !line.trim().startsWith("#"));

    const moveForward = () => {
      const { x, y } = currentState.position;
      let newX = x,
        newY = y;

      switch (currentState.direction) {
        case "up":
          newY = y - 1;
          break;
        case "down":
          newY = y + 1;
          break;
        case "left":
          newX = x - 1;
          break;
        case "right":
          newX = x + 1;
          break;
      }

      // Check bounds
      if (newX < 0 || newX >= grid.width || newY < 0 || newY >= grid.height) {
        currentState.crashed = true;
        currentState.crashReason = "Robot hit the boundary!";
        log.push("❌ Crashed: Hit boundary");
        return;
      }

      // Check obstacles
      const obstacle = grid.obstacles.find((o) => o.x === newX && o.y === newY);
      if (obstacle) {
        currentState.crashed = true;
        currentState.crashReason = `Robot crashed into ${obstacle.type}!`;
        log.push(`❌ Crashed: Hit ${obstacle.type}`);
        return;
      }

      currentState.position = { x: newX, y: newY };
      currentState.steps++;
      log.push(`↗️ Moved to (${newX}, ${newY})`);

      // Check collectibles
      const collectible = grid.collectibles?.find((c) => c.x === newX && c.y === newY);
      if (collectible && !currentState.collected.includes(`${newX},${newY}`)) {
        currentState.collected.push(`${newX},${newY}`);
        log.push(`✨ Collected ${collectible.type}`);
      }

      // Check goals
      const goal = grid.goals.find((g) => g.x === newX && g.y === newY);
      if (goal) {
        currentState.goalReached = true;
        log.push(`🎯 Reached goal (${goal.type})`);
      }
    };

    const turnLeft = () => {
      const directions: Direction[] = ["up", "left", "down", "right"];
      const currentIndex = directions.indexOf(currentState.direction);
      currentState.direction = directions[(currentIndex + 1) % 4];
      log.push(`↺ Turned left, now facing ${currentState.direction}`);
    };

    const turnRight = () => {
      const directions: Direction[] = ["up", "right", "down", "left"];
      const currentIndex = directions.indexOf(currentState.direction);
      currentState.direction = directions[(currentIndex + 1) % 4];
      log.push(`↻ Turned right, now facing ${currentState.direction}`);
    };

    const pickUp = () => {
      const { x, y } = currentState.position;
      const collectible = grid.collectibles?.find((c) => c.x === x && c.y === y);
      if (collectible && !currentState.collected.includes(`${x},${y}`)) {
        currentState.collected.push(`${x},${y}`);
        log.push(`✋ Picked up ${collectible.type}`);
      } else {
        log.push(`Nothing to pick up here`);
      }
    };

    // Execute each line
    for (const line of lines) {
      if (currentState.crashed) break;

      const trimmedLine = line.trim();

      // Handle for loops (simple pattern)
      const forMatch = trimmedLine.match(/for\s+\w+\s+in\s+range\((\d+)\):/);
      if (forMatch) {
        const iterations = parseInt(forMatch[1]);
        const loopBody: string[] = [];
        const lineIndex = lines.indexOf(line);
        
        // Collect indented lines
        for (let i = lineIndex + 1; i < lines.length; i++) {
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
            
            if (bodyLine.includes("robot.move_forward()") || bodyLine.includes("move_forward()")) {
              moveForward();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("robot.turn_left()") || bodyLine.includes("turn_left()")) {
              turnLeft();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("robot.turn_right()") || bodyLine.includes("turn_right()")) {
              turnRight();
              states.push({ ...currentState, collected: [...currentState.collected] });
            } else if (bodyLine.includes("robot.pick_up()") || bodyLine.includes("pick_up()")) {
              pickUp();
              states.push({ ...currentState, collected: [...currentState.collected] });
            }
          }
        }
        continue;
      }

      // Handle simple commands
      if (trimmedLine.includes("robot.move_forward()") || trimmedLine.includes("move_forward()")) {
        moveForward();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("robot.turn_left()") || trimmedLine.includes("turn_left()")) {
        turnLeft();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("robot.turn_right()") || trimmedLine.includes("turn_right()")) {
        turnRight();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("robot.pick_up()") || trimmedLine.includes("pick_up()")) {
        pickUp();
        states.push({ ...currentState, collected: [...currentState.collected] });
      } else if (trimmedLine.includes("print(")) {
        // Extract print content
        const match = trimmedLine.match(/print\(["'](.*)["']\)/);
        if (match) {
          log.push(`📢 ${match[1]}`);
        }
      }
    }

    setExecutionLog(log);
    setAnimationSteps(states);

    // Animate through states
    let index = 0;
    const animate = () => {
      if (index < states.length) {
        setCurrentAnimationIndex(index);
        setRobotState(states[index]);
        index++;
        animationRef.current = setTimeout(animate, 400);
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
          if (currentStep === steps.length - 1) {
            onComplete?.(true, code);
          }
        } else {
          setStepValidation("incorrect");
        }
      }
    };

    animate();
  }, [code, grid, resetRobot, successConditions, currentStep, steps.length, onComplete]);

  // Validate current step code against expected pattern (used for step progression)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const validateStep = useCallback(() => {
    const currentStepData = steps[currentStep];
    if (!currentStepData) return false;

    const pattern = new RegExp(currentStepData.expectedPattern);
    return pattern.test(code);
  }, [code, currentStep, steps]);

  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, []);

  // Render grid cell
  const renderCell = (x: number, y: number) => {
    const isRobot = robotState.position.x === x && robotState.position.y === y;
    const obstacle = grid.obstacles.find((o) => o.x === x && o.y === y);
    const goal = grid.goals.find((g) => g.x === x && g.y === y);
    const collectible = grid.collectibles?.find((c) => c.x === x && c.y === y);
    const isCollected = robotState.collected.includes(`${x},${y}`);

    let cellContent = null;
    let bgClass = "bg-slate-700/50";

    if (obstacle) {
      switch (obstacle.type) {
        case "wall":
          bgClass = "bg-slate-600";
          cellContent = <div className="w-full h-full bg-slate-500 rounded" />;
          break;
        case "water":
          bgClass = "bg-blue-500/40";
          cellContent = <span className="text-lg">🌊</span>;
          break;
        case "fire":
          bgClass = "bg-orange-500/40";
          cellContent = <span className="text-lg">🔥</span>;
          break;
      }
    } else if (goal && !isRobot) {
      bgClass = "bg-emerald-500/20";
      switch (goal.type) {
        case "star":
          cellContent = <Star className="w-5 h-5 text-yellow-400" fill="currentColor" />;
          break;
        case "gem":
          cellContent = <Gem className="w-5 h-5 text-purple-400" />;
          break;
        case "flag":
          cellContent = <Flag className="w-5 h-5 text-emerald-400" fill="currentColor" />;
          break;
      }
    } else if (collectible && !isCollected) {
      if (collectible.type === "coin") {
        cellContent = <span className="text-lg">🪙</span>;
      } else if (collectible.type === "key") {
        cellContent = <span className="text-lg">🔑</span>;
      }
    }

    if (isRobot) {
      const directionIcons: Record<Direction, React.ReactNode> = {
        up: <ArrowUp className="w-5 h-5" />,
        down: <ArrowDown className="w-5 h-5" />,
        left: <ArrowLeft className="w-5 h-5" />,
        right: <ArrowRight className="w-5 h-5" />,
      };

      cellContent = (
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            robotState.crashed
              ? "bg-red-500 text-white animate-pulse"
              : robotState.goalReached
              ? "bg-emerald-500 text-white"
              : "bg-blue-500 text-white"
          }`}
        >
          {robotState.crashed ? (
            <XCircle className="w-5 h-5" />
          ) : (
            directionIcons[robotState.direction]
          )}
        </div>
      );
    }

    return (
      <div
        key={`${x}-${y}`}
        className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center border border-slate-600/50 ${bgClass} transition-all duration-200`}
      >
        {cellContent}
      </div>
    );
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">
      {/* Header */}
      <div className="bg-slate-900/50 p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bot className="w-6 h-6 text-blue-400" />
            <div>
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="text-slate-400 text-sm">{description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-yellow-400">
            <Star className="w-5 h-5" fill="currentColor" />
            <span className="font-bold">{xpReward} XP</span>
          </div>
        </div>
      </div>

      <div className="p-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Grid and Controls */}
        <div className="space-y-4">
          {/* Step Progress */}
          <div className="flex items-center gap-2 mb-4">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  index < currentStep
                    ? "bg-emerald-500"
                    : index === currentStep
                    ? "bg-blue-500"
                    : "bg-slate-600"
                }`}
              />
            ))}
          </div>

          {/* Current Step Instruction */}
          {currentStepData && (
            <div className="bg-slate-700/50 rounded-lg p-3 border border-slate-600">
              <div className="flex items-start gap-2">
                <span className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
                  Step {currentStep + 1}
                </span>
                <p className="text-white text-sm">{getText(currentStepData.instruction)}</p>
              </div>
            </div>
          )}

          {/* Grid */}
          <div className="flex justify-center">
            <div
              className="grid gap-0.5 bg-slate-900/50 p-2 rounded-lg"
              style={{
                gridTemplateColumns: `repeat(${grid.width}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: grid.height }, (_, y) =>
                Array.from({ length: grid.width }, (_, x) => renderCell(x, y))
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={resetRobot}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
            <button
              onClick={executeCode}
              disabled={isRunning}
              className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/50 text-white rounded-lg flex items-center gap-2 font-medium transition-colors"
            >
              <Play className="w-4 h-4" fill="currentColor" />
              {isRunning ? "Running..." : "Run Code"}
            </button>
          </div>

          {/* Execution Log */}
          {executionLog.length > 0 && (
            <div className="bg-slate-900/50 rounded-lg p-3 max-h-32 overflow-y-auto">
              <p className="text-slate-400 text-xs font-medium mb-2">Execution Log:</p>
              {executionLog.map((log, i) => (
                <p key={i} className="text-slate-300 text-xs font-mono">
                  {log}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Right: Code Editor */}
        <div className="space-y-4">
          {/* Available Commands */}
          <div className="bg-slate-700/30 rounded-lg p-3">
            <p className="text-slate-400 text-xs font-medium mb-2">Available Commands:</p>
            <div className="flex flex-wrap gap-2">
              {availableCommands.map((cmd, i) => (
                <code
                  key={i}
                  className="px-2 py-1 bg-slate-800 text-emerald-400 text-xs rounded font-mono"
                >
                  {cmd}
                </code>
              ))}
            </div>
          </div>

          {/* Code Editor */}
          <div className="relative">
            <textarea
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setStepValidation("idle");
              }}
              placeholder="# Write your Python code here..."
              className="w-full h-64 bg-slate-900 text-emerald-400 font-mono text-sm p-4 rounded-lg border border-slate-600 focus:outline-none focus:border-emerald-500 resize-none"
              spellCheck={false}
            />
            {stepValidation === "correct" && (
              <div className="absolute top-2 right-2 text-emerald-400">
                <CheckCircle className="w-6 h-6" />
              </div>
            )}
            {stepValidation === "incorrect" && (
              <div className="absolute top-2 right-2 text-red-400">
                <XCircle className="w-6 h-6" />
              </div>
            )}
          </div>

          {/* Hint Button */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowHint(!showHint)}
              className="px-3 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 rounded-lg flex items-center gap-2 text-sm transition-colors"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>

            {/* Step Navigation */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="p-2 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-slate-400 text-sm">
                {currentStep + 1} / {steps.length}
              </span>
              <button
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={currentStep === steps.length - 1}
                className="p-2 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Hint Display */}
          {showHint && currentStepData && currentStepData.hints.length > 0 && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
              <p className="text-yellow-400 text-sm">
                💡 {getText(currentStepData.hints[0])}
              </p>
            </div>
          )}

          {/* Success Message */}
          {stepValidation === "correct" && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
              <div>
                <p className="text-emerald-400 font-medium">Great job!</p>
                <p className="text-emerald-300 text-sm">
                  {currentStep === steps.length - 1
                    ? `You've completed the challenge! +${xpReward} XP`
                    : "Move to the next step to continue."}
                </p>
              </div>
            </div>
          )}

          {/* Failure Message */}
          {stepValidation === "incorrect" && robotState.crashed && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 flex items-center gap-3">
              <XCircle className="w-6 h-6 text-red-400" />
              <div>
                <p className="text-red-400 font-medium">Oops!</p>
                <p className="text-red-300 text-sm">{robotState.crashReason || "Try again!"}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
