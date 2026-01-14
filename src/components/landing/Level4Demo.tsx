"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, AlertCircle, Terminal, Flag, CheckCircle2 } from "lucide-react";

// ==========================================
// ASSETS (Authentic Game SVGs)
// ==========================================

const SproutlyBotSVG = ({ direction = "right" }: { direction: string }) => {
  const rotation = {
    up: 270,
    down: 90,
    left: 180,
    right: 0,
  }[direction] || 0;

  return (
    <motion.svg 
      width="100%" 
      height="100%" 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      animate={{ rotate: rotation }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      <circle cx="50" cy="50" r="45" fill="url(#bot_glow_demo)" fillOpacity="0.3"/>
      {/* Body */}
      <rect x="25" y="30" width="50" height="45" rx="12" fill="#1e1b4b" stroke="#6366f1" strokeWidth="2"/>
      <rect x="32" y="37" width="36" height="25" rx="6" fill="#0f172a"/>
      {/* Eyes */}
      <circle cx="42" cy="48" r="4" fill="#8b5cf6">
         <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="58" cy="48" r="4" fill="#8b5cf6">
         <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </circle>
      {/* Wheel tracks */}
      <rect x="42" y="75" width="16" height="5" rx="2" fill="#4338ca"/>
      
      <defs>
        <radialGradient id="bot_glow_demo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 50) rotate(90) scale(45)">
          <stop stopColor="#8b5cf6"/>
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0"/>
        </radialGradient>
      </defs>
    </motion.svg>
  );
};

// ==========================================
// CONSTANTS
// ==========================================

// Level 4 Config: L-Shape
// Start (0,0) facing Right.
// Goal (2,2).
const CODE_SEQUENCE = `move_forward()\nmove_forward()\nturn_right()\nmove_forward()\nmove_forward()`;

const SIMULATION_STEPS = [
  { x: 0, y: 0, dir: "right" }, // Start
  { x: 1, y: 0, dir: "right" }, // move 1
  { x: 2, y: 0, dir: "right" }, // move 2
  { x: 2, y: 0, dir: "down" },  // turn right
  { x: 2, y: 1, dir: "down" },  // move 3
  { x: 2, y: 2, dir: "down" },  // move 4 (Goal)
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export function Level4Demo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [code, setCode] = useState("");
  const [botState, setBotState] = useState({ x: 0, y: 0, dir: "right" });
  const [isSuccess, setIsSuccess] = useState(false);

  // Auto-play loop when hovering
  useEffect(() => {
    let typeTimeout: NodeJS.Timeout;
    let moveInterval: NodeJS.Timeout;

    if (isPlaying) {
      // 1. Typewriter Effect
      let charIndex = 0;
      setBotState(SIMULATION_STEPS[0]);
      setIsSuccess(false);

      const typeNextChar = () => {
        if (charIndex < CODE_SEQUENCE.length) {
          setCode(CODE_SEQUENCE.slice(0, charIndex + 1));
          charIndex++;
          // Varied typing speed
          const delay = Math.random() * 30 + 30; 
          typeTimeout = setTimeout(typeNextChar, delay);
        } else {
          // 2. Run Execution after typing
          startExecution();
        }
      };

      const startExecution = () => {
        let currentStep = 0;
        moveInterval = setInterval(() => {
          if (currentStep < SIMULATION_STEPS.length - 1) {
            currentStep++;
            setBotState(SIMULATION_STEPS[currentStep]);
          } else {
            clearInterval(moveInterval);
            setIsSuccess(true);
          }
        }, 600);
      };

      typeNextChar();
    } else {
      // Reset
      setCode("");
      setBotState(SIMULATION_STEPS[0]);
      setIsSuccess(false);
    }

    return () => {
      clearTimeout(typeTimeout);
      clearInterval(moveInterval);
    };
  }, [isPlaying]);

  return (
    <div 
      className="w-full h-full flex flex-col md:flex-row bg-[#09090b] text-white overflow-hidden relative group"
      onMouseEnter={() => setIsPlaying(true)}
      onMouseLeave={() => setIsPlaying(false)}
    >
      
      {/* ----------------------------------------------------
          LEFT: Mini Compiler
          ---------------------------------------------------- */}
      <div className="w-full md:w-1/2 flex flex-col border-r border-white/5 bg-[#0D0D11]">
        {/* Header */}
        <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between">
           <div className="flex items-center gap-2">
              <Terminal size={12} className="text-emerald-500" />
              <div className="flex flex-col leading-none">
                  <span className="text-[10px] font-bold text-white">LEVEL 04</span>
                  <span className="text-[8px] font-mono uppercase tracking-widest text-muted-foreground">The Square Corner</span>
              </div>
           </div>
           
           {/* Run Button Indicator */}
           <div className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors
              ${isPlaying && code.length === CODE_SEQUENCE.length && !isSuccess ? 'bg-indigo-500 text-white' : 'bg-white/5 text-muted-foreground'}`}>
               <Play size={8} fill="currentColor" />
               {isSuccess ? 'Completed' : 'Running'}
           </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 p-4 font-mono text-xs leading-6 relative">
             {/* Code */}
             <div className="pl-2 text-slate-300 whitespace-pre-wrap">
                 {code}
                 <motion.span 
                   animate={{ opacity: [1, 0] }} 
                   transition={{ duration: 0.8, repeat: Infinity }}
                   className="inline-block w-1.5 h-3 bg-emerald-500 ml-0.5 align-middle"
                 />
             </div>
             
             {!isPlaying && code.length === 0 && (
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <p className="text-[10px] uppercase tracking-widest text-muted-foreground/40 animate-pulse">
                         Hover to Activate
                     </p>
                 </div>
             )}
        </div>
        
        {/* Console */}
        <div className="h-24 border-t border-white/5 bg-black/40 p-3 font-mono text-[9px]">
            <div className="text-muted-foreground flex items-center gap-2">
                <AlertCircle size={10} />
                <span>Console Output</span>
            </div>
            {isSuccess && (
                <motion.div 
                    initial={{ opacity: 0, y: 5 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-emerald-500"
                >
                    {'>'} System: Flag Reached.<br/>
                    {'>'} Reward: 50 XP awarded.<br/>
                    {'>'} Status: Level 4 Complete.
                </motion.div>
            )}
        </div>
      </div>


      {/* ----------------------------------------------------
          RIGHT: Game Board (Level 4 - Square Corner)
          ---------------------------------------------------- */}
      <div className="w-full md:w-1/2 relative bg-[#0c0a1f] flex items-center justify-center p-8">
          
          {/* Grid Background */}
          <div 
             className="absolute inset-0 opacity-20"
             style={{
                 backgroundImage: `linear-gradient(rgba(99,102,241,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.2) 1px, transparent 1px)`,
                 backgroundSize: '40px 40px',
                 backgroundPosition: 'center'
             }} 
          />
          
          {/* Header Overlay */}
          <div className="absolute top-4 left-4 z-10">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Flag size={14} className="text-indigo-400" />
                  The Square Corner
              </h3>
              <p className="text-[10px] text-indigo-300/60 uppercase tracking-widest font-mono">Level 04</p>
          </div>

          {/* 3x3 Grid Wrapper */}
          <div className="relative w-[120px] h-[120px]">
              
              {/* Path Highlight (L Shape) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10">
                  <path d="M20 20 L100 20 L100 100" stroke="white" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>

              {/* Start Marker */}
              <div className="absolute top-0 left-0 w-[40px] h-[40px] border border-white/10 flex items-center justify-center">
                   <div className="w-1.5 h-1.5 bg-white/20 rounded-full" />
              </div>

              {/* Goal Marker (2,2 - Bottom Right) */}
              <div className="absolute bottom-0 right-0 w-[40px] h-[40px] border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center">
                   <Flag size={16} className={`text-emerald-500 transition-all ${isSuccess ? 'scale-125 brightness-150' : ''}`} />
              </div>

              {/* Robot Character */}
              <motion.div
                 className="absolute top-0 left-0 w-[40px] h-[40px] p-1 z-20"
                 animate={{
                     x: botState.x * 40,
                     y: botState.y * 40,
                 }}
                 transition={{ type: "spring", stiffness: 150, damping: 20 }}
              >
                  <SproutlyBotSVG direction={botState.dir} />
              </motion.div>

          </div>

          {/* Victory Overlay */}
          <AnimatePresence>
            {isSuccess && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-30"
                >
                    <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                        <CheckCircle2 size={24} className="text-white" />
                    </div>
                    <span className="text-lg font-black italic text-emerald-400 uppercase tracking-tighter">Level Complete</span>
                </motion.div>
            )}
          </AnimatePresence>

      </div>
    </div>
  );
}
