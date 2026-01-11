"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

// Sproutly Bot SVG Component
const SproutlyBotSVG = ({ className = "" }: { className?: string }) => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="45" fill="url(#bot_glow)" fillOpacity="0.3"/>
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
      <radialGradient id="bot_glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 50) rotate(90) scale(45)">
        <stop stopColor="#8b5cf6"/>
        <stop offset="1" stopColor="#8b5cf6" stopOpacity="0"/>
      </radialGradient>
    </defs>
  </svg>
);

// Data Portal SVG Component
const DataPortalSVG = ({ className = "" }: { className?: string }) => (
  <svg width="100%" height="100%" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="30" cy="30" r="25" stroke="#6366f1" strokeWidth="2" strokeDasharray="8 4">
      <animateTransform attributeName="transform" type="rotate" from="0 30 30" to="360 30 30" dur="10s" repeatCount="indefinite" />
    </circle>
    <circle cx="30" cy="30" r="15" fill="url(#portal_grad)">
      <animate attributeName="r" values="12;16;12" dur="3s" repeatCount="indefinite" />
    </circle>
    <defs>
      <radialGradient id="portal_grad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(30 30) rotate(90) scale(15)">
        <stop stopColor="#8b5cf6"/>
        <stop offset="1" stopColor="#6366f1" stopOpacity="0.5"/>
      </radialGradient>
    </defs>
  </svg>
);

interface Position {
  x: number;
  y: number;
}

const GRID_SIZE = 5;
const CELL_SIZE = 64;

export function GameDemo() {
  const [robotPos, setRobotPos] = useState<Position>({ x: 0, y: 2 });
  const [showOverlay, setShowOverlay] = useState(true);
  const [step, setStep] = useState(0);

  // Auto-play sequence: move_forward(3), turn_right(), move_forward(2)
  const path = [
    { x: 0, y: 2 }, // Start
    { x: 1, y: 2 }, // Step 1
    { x: 2, y: 2 }, // Step 2
    { x: 3, y: 2 }, // Step 3
    { x: 3, y: 2 }, // Turn (stays in place)
    { x: 3, y: 3 }, // Step 4
    { x: 3, y: 4 }, // Step 5 (goal)
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => {
        const next = (prev + 1) % path.length;
        setRobotPos(path[next]);
        return next;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  const goalPos = { x: 3, y: 4 };

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center p-8"
      onMouseEnter={() => setShowOverlay(false)}
      onMouseLeave={() => setShowOverlay(true)}
    >
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: showOverlay ? 1 : 0 }}
        className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 to-purple-900/90 backdrop-blur-md flex flex-col items-center justify-center z-10 pointer-events-none"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{
            type: "tween",
            duration: 2,
            repeat: Infinity
          }}
          className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-6"
        >
          <Play className="w-10 h-10 text-white ml-1" fill="white" />
        </motion.div>
        <h3 className="text-2xl font-bold text-white mb-2">Start Your Journey</h3>
        <p className="text-white/70 text-sm">Hover to see the magic</p>
      </motion.div>

      {/* Game Grid */}
      <div className="relative">
        {/* Grid Container with Circuit Background */}
        <div
          className="relative grid gap-0 bg-slate-950 border-2 border-indigo-900/50 rounded-2xl shadow-2xl shadow-indigo-500/20 overflow-hidden"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
            width: GRID_SIZE * CELL_SIZE,
            height: GRID_SIZE * CELL_SIZE,
          }}
        >
          {/* Circuit texture background */}
          <div
            className="absolute inset-0 pointer-events-none z-0"
            style={{
              backgroundImage: "radial-gradient(#6366f1 0.5px, transparent 0.5px)",
              backgroundSize: "20px 20px",
              opacity: 0.1,
            }}
          />

          {/* Grid Cells */}
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isRobot = robotPos.x === x && robotPos.y === y;
            const isGoal = goalPos.x === x && goalPos.y === y;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: (x + y) * 0.02 }}
                className={`w-16 h-16 border border-indigo-500/10 flex items-center justify-center relative ${
                  isGoal ? "bg-purple-500/10" : "bg-slate-900/30"
                }`}
              >
                {isGoal && (
                  <div className="absolute inset-0 p-2">
                    <DataPortalSVG className="drop-shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
                  </div>
                )}
                {isRobot && (
                  <motion.div
                    key={`robot-${robotPos.x}-${robotPos.y}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="absolute inset-0 p-2 z-10"
                  >
                    <SproutlyBotSVG className="drop-shadow-lg" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Code Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute -bottom-16 left-0 right-0 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl p-4"
        >
          <pre className="text-emerald-400 font-mono text-xs">
            <code>
              {`for i in range(3):\n    move_forward()\nturn_right()\nfor i in range(2):\n    move_forward()`}
            </code>
          </pre>
        </motion.div>
      </div>
    </div>
  );
}
