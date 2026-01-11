'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type Direction = "up" | "down" | "left" | "right";

interface GridConfig {
  width: number;
  height: number;
  characterStart: { x: number; y: number };
  characterDirection: Direction;
  goal: { x: number; y: number };
  obstacles?: { x: number; y: number }[];
  collectibles?: { x: number; y: number }[];
}

interface AutoPlayDemoProps {
  grid: GridConfig;
  solution: string;
}

// Copy exact SVG components from the actual game
const SproutlyBotSVG = ({ direction = "right" }: { direction?: Direction }) => {
  const directionArrows = {
    up: "M50 15 L45 25 L55 25 Z",
    down: "M50 85 L45 75 L55 75 Z",
    left: "M15 50 L25 45 L25 55 Z",
    right: "M85 50 L75 45 L75 55 Z"
  };

  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" fill="url(#bot_glow_demo)" fillOpacity="0.3"/>
      <path d={directionArrows[direction]} fill="#06b6d4" stroke="#fff" strokeWidth="1.5">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" />
      </path>
      <rect x="25" y="30" width="50" height="45" rx="12" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2"/>
      <rect x="32" y="37" width="36" height="25" rx="6" fill="#0f172a"/>
      <circle cx="42" cy="48" r="4" fill="#8b5cf6">
        <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="58" cy="48" r="4" fill="#8b5cf6">
        <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <path d="M40 30L35 20M60 30L65 20" stroke="#6366f1" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="35" cy="18" r="3" fill="#8b5cf6"/>
      <circle cx="65" cy="18" r="3" fill="#8b5cf6"/>
      <rect x="42" y="75" width="16" height="5" rx="2" fill="#4338ca"/>
      <defs>
        <radialGradient id="bot_glow_demo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 50) rotate(90) scale(45)">
          <stop stopColor="#8b5cf6"/>
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  );
};

const DataPortalSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" fill="none" stroke="#8b5cf6" strokeWidth="4" strokeDasharray="10 5">
      <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="4s" repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="50" r="30" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="5 5">
      <animateTransform attributeName="transform" type="rotate" from="360 50 50" to="0 50 50" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="50" r="20" fill="#6366f1" fillOpacity="0.2">
      <animate attributeName="r" values="15;22;15" dur="1s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const NeuralWall = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full" style={{ filter: 'drop-shadow(0 0 15px rgba(99,102,241,0.5))' }}>
    <defs>
      <linearGradient id="wallGrad_demo" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.3" />
      </linearGradient>
    </defs>
    <rect x="10" y="10" width="80" height="80" rx="12" fill="url(#wallGrad_demo)" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
    <path d="M30 30 L70 70 M30 70 L70 30" stroke="white" strokeWidth="1" strokeOpacity="0.2" />
    <circle cx="50" cy="50" r="5" fill="#6366f1">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const DataShard = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <path d="M50 5 L85 50 L50 95 L15 50 Z" fill="#6366f1" fillOpacity="0.6" stroke="#fff" strokeWidth="2" />
    <path d="M50 5 L50 95 M15 50 L85 50" stroke="white" strokeWidth="1" strokeOpacity="0.5" />
    <circle cx="50" cy="50" r="10" fill="white">
      <animate attributeName="r" values="8;12;8" dur="1.5s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.4;0.8;0.4" dur="1.5s" repeatCount="indefinite" />
    </circle>
  </svg>
);

export function AutoPlayDemo({ grid, solution }: AutoPlayDemoProps) {
  const [position, setPosition] = useState({ x: grid.characterStart.x, y: grid.characterStart.y });
  const [direction, setDirection] = useState(grid.characterDirection);
  const [collected, setCollected] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const executeSolution = async () => {
    const lines = solution.split('\n').filter(line => 
      line.trim() && !line.trim().startsWith('#')
    );

    const currentPos = { ...grid.characterStart };
    let currentDir = grid.characterDirection;
    const currentCollected: string[] = [];

    for (const line of lines) {
      await new Promise(resolve => setTimeout(resolve, 600));

      if (line.includes('move_forward()')) {
        const match = line.match(/range\((\d+)\)/);
        const count = match ? parseInt(match[1]) : 1;
        
        for (let i = 0; i < count; i++) {
          await new Promise(resolve => setTimeout(resolve, 400));
          
          if (currentDir === 'right' && currentPos.x < grid.width - 1) currentPos.x++;
          else if (currentDir === 'left' && currentPos.x > 0) currentPos.x--;
          else if (currentDir === 'down' && currentPos.y < grid.height - 1) currentPos.y++;
          else if (currentDir === 'up' && currentPos.y > 0) currentPos.y--;
          
          setPosition({ ...currentPos });
          
          const collectible = grid.collectibles?.find(c => c.x === currentPos.x && c.y === currentPos.y);
          if (collectible && !currentCollected.includes(`${collectible.x},${collectible.y}`)) {
            currentCollected.push(`${collectible.x},${collectible.y}`);
            setCollected([...currentCollected]);
          }
        }
      } else if (line.includes('turn_right()')) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const directions: Array<"up" | "down" | "left" | "right"> = ['up', 'right', 'down', 'left'];
        const currentIndex = directions.indexOf(currentDir);
        currentDir = directions[(currentIndex + 1) % 4];
        setDirection(currentDir);
      } else if (line.includes('turn_left()')) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const directions: Array<"up" | "down" | "left" | "right"> = ['up', 'left', 'down', 'right'];
        const currentIndex = directions.indexOf(currentDir);
        currentDir = directions[(currentIndex + 1) % 4];
        setDirection(currentDir);
      }
    }

    setCompleted(true);
    
    setTimeout(() => {
      setPosition({ ...grid.characterStart });
      setDirection(grid.characterDirection);
      setCollected([]);
      setCompleted(false);
      executeSolution();
    }, 2000);
  };

  useEffect(() => {
    const startTimer = setTimeout(() => {
      executeSolution();
    }, 1000);

    return () => clearTimeout(startTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-slate-800/40 dark:bg-slate-900/40 border border-slate-700/50 dark:border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
      <div 
        className="grid gap-1 mx-auto"
        style={{
          gridTemplateColumns: `repeat(${grid.width}, minmax(0, 1fr))`,
          maxWidth: `${grid.width * 60}px`
        }}
      >
        {Array.from({ length: grid.height }).map((_, y) =>
          Array.from({ length: grid.width }).map((_, x) => {
            const isCharacter = position.x === x && position.y === y;
            const isGoal = grid.goal.x === x && grid.goal.y === y;
            const isObstacle = grid.obstacles?.some(obs => obs.x === x && obs.y === y);
            const isCollectible = grid.collectibles?.some(c => c.x === x && c.y === y);
            const isCollected = collected.includes(`${x},${y}`);

            return (
              <motion.div
                key={`${x}-${y}`}
                className={`aspect-square rounded-lg border transition-all ${
                  isGoal
                    ? 'bg-purple-500/20 border-purple-400/50'
                    : isObstacle
                    ? 'bg-indigo-500/20 border-indigo-400/50'
                    : isCollectible && !isCollected
                    ? 'bg-cyan-500/20 border-cyan-400/50'
                    : 'bg-slate-700/30 dark:bg-slate-800/30 border-slate-600/30 dark:border-slate-600/20'
                }`}
                animate={{
                  scale: isCharacter ? 1.05 : 1,
                }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {isCharacter && (
                    <motion.div
                      className="w-full h-full p-1"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <SproutlyBotSVG direction={direction} />
                    </motion.div>
                  )}
                  {isGoal && (
                    <div className="w-full h-full p-1">
                      <DataPortalSVG />
                    </div>
                  )}
                  {isCollectible && !isCollected && (
                    <div className="w-full h-full p-1">
                      <DataShard />
                    </div>
                  )}
                  {isObstacle && (
                    <div className="w-full h-full p-0.5">
                      <NeuralWall />
                    </div>
                  )}
                  {completed && isCharacter && (
                    <motion.div
                      className="absolute inset-0 bg-emerald-400/20 rounded-lg"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
