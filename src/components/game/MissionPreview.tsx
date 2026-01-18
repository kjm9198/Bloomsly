"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, ChevronRight, Play, 
  Target, Zap, Shield, Info,
  Terminal, Layout, Cpu, Flag
} from "lucide-react";
import { SproutEIcon } from "./SproutEIcon";

// ============================================
// TYPES & CONSTANTS
// ============================================

interface MissionData {
  title: string;
  sector: string;
  xp: number;
  difficulty: string;
  optimalMoves?: number;
  levelNumber: number; // Added to fix the TypeScript error
}

interface MissionPreviewProps {
  missionData?: MissionData;
  onStart: () => void;
}

const PHASES = [
  { id: 1, title: "Mission Overview", icon: Info, color: "text-blue-400" },
  { id: 2, title: "Tactical Intel", icon: Target, color: "text-purple-400" },
  { id: 3, title: "Command Reference", icon: Terminal, color: "text-emerald-400" },
  { id: 4, title: "Field Preview", icon: Layout, color: "text-amber-400" },
];

// Phase content definitions
const PHASE_CONTENT: Record<number, { heading: string; body: string; task?: string }> = {
  1: {
    heading: "Mission Overview",
    body: "Before we can run, we must learn to walk! Every programmer starts with the simplest command possible.",
    task: "Type move_forward() and press Run! The robot will move 1 step to reach the flag.",
  },
  2: {
    heading: "Tactical Intel",
    body: "Your Sprout-E unit is positioned on a 5x5 grid. The objective marker (flag) is located 1 tile ahead. No obstacles detected in the immediate path.",
    task: "Analyze the grid layout and identify the optimal path to the objective.",
  },
  3: {
    heading: "Command Reference",
    body: "Available commands for this mission:",
    task: "move_forward() - Moves the robot 1 tile in its facing direction.\nturn_left() - Rotates the robot 90° counter-clockwise.\nturn_right() - Rotates the robot 90° clockwise.",
  },
  4: {
    heading: "Field Preview",
    body: "The simulation environment is ready. Your Sprout-E unit awaits your commands. Execute with precision.",
    task: "Press 'INITIATE MISSION' to begin the live simulation.",
  },
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function MissionPreview({ missionData, onStart }: MissionPreviewProps) {
  const [currentPhase, setCurrentPhase] = useState(1);

  // Fallback mission data
  const mission = missionData || {
    title: "BABY STEPS",
    sector: "Single Commands",
    xp: 20,
    difficulty: "BEGINNER",
    optimalMoves: 1,
  };

  const nextPhase = () => setCurrentPhase((prev) => Math.min(prev + 1, 4));
  const prevPhase = () => setCurrentPhase((prev) => Math.max(prev - 1, 1));

  const currentContent = PHASE_CONTENT[currentPhase];

  const renderLevel3Preview = () => (
    <div className="p-6 bg-indigo-900/20 border-l-4 border-indigo-500 rounded-lg">
      <h2 className="text-xl font-bold text-white mb-4">Logic Error: Vector Misalignment</h2>
      <p className="text-sm text-indigo-300 mb-4">
        Sprout-E has a "front" indicated by the Heading Dot. If you move forward now, you will hit the boundary. Use <code className="bg-indigo-700 px-1 py-0.5 rounded">turn_left()</code> to align with the Target.
      </p>
      <SproutEIcon size="lg" direction="S" className="mx-auto" />
      <button
        onClick={onStart}
        className="mt-6 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded shadow-lg"
      >
        Start Mission
      </button>
    </div>
  );

  // Render logic for the preview
  return (
    <div className="relative h-screen w-full bg-[#020617] text-slate-100 flex flex-col font-sans overflow-hidden">
      
      {/* ============================================
          1. TOP STATUS BAR
         ============================================ */}
      <div className="h-16 border-b-[0.5px] border-white/10 flex items-center justify-between px-8 bg-black/40 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-indigo-500/20 border border-indigo-500/40 rounded-sm">
             <SproutEIcon size="xs" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <h1 className="text-[10px] font-black tracking-[0.3em] text-emerald-500 uppercase">Mission Intel: Level 1</h1>
            </div>
            <h2 className="text-xl font-bold tracking-tight">{mission.title}</h2>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="flex-1 max-w-md mx-8">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest">{mission.sector}</span>
            <span className="text-[10px] text-slate-600 ml-auto">{currentPhase}/4</span>
          </div>
          <div className="h-1 w-full bg-slate-800 rounded-none overflow-hidden">
            <motion.div 
              animate={{ width: `${(currentPhase / 4) * 100}%` }}
              className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
            />
          </div>
        </div>

        <div className="flex gap-6">
            <StatItem label="XP REWARD" value={mission.xp.toString()} icon={Zap} color="text-amber-400" />
            <StatItem label="DIFFICULTY" value={mission.difficulty} icon={Shield} color="text-emerald-400" />
        </div>
      </div>

      {/* ============================================
          2. MAIN BENTO GRID CONTENT
         ============================================ */}
      <div className="flex-1 grid grid-cols-12 gap-px bg-white/5 overflow-hidden">
        
        {/* LEFT: ENHANCED PHASE NAVIGATION (Col 1-3) */}
        <div className="col-span-3 bg-[#020617] border-r-[0.5px] border-white/10 flex flex-col p-6 space-y-3">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Terminal className="w-3 h-3" /> Mission Phases
          </h3>
          
          {PHASES.map((phase) => (
            <button
              key={phase.id}
              onClick={() => setCurrentPhase(phase.id)}
              className={`relative group flex items-center gap-4 p-4 transition-all duration-300 border-[0.5px] ${
                currentPhase === phase.id 
                  ? "bg-indigo-600/10 border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.1)]" 
                  : "bg-transparent border-transparent hover:border-white/10 hover:bg-white/5"
              }`}
            >
              {currentPhase === phase.id && (
                <motion.div layoutId="activePhase" className="absolute left-0 w-1 h-full bg-indigo-500" />
              )}
              <phase.icon className={`w-5 h-5 ${currentPhase === phase.id ? phase.color : "text-slate-600"}`} />
              <div className="text-left">
                <p className={`text-[9px] font-bold uppercase tracking-wider ${currentPhase === phase.id ? "text-indigo-400" : "text-slate-600"}`}>
                  Phase 0{phase.id}
                </p>
                <p className={`text-sm font-bold ${currentPhase === phase.id ? "text-white" : "text-slate-500"}`}>
                  {phase.title}
                </p>
              </div>
              
              {/* Completion Indicator */}
              {phase.id < currentPhase && (
                <div className="ml-auto w-5 h-5 bg-emerald-500/20 border border-emerald-500/50 rounded-sm flex items-center justify-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                </div>
              )}
            </button>
          ))}

          {/* SPROUT-E COMMENTARY BOX */}
          <div className="p-4 bg-indigo-950/20 border border-indigo-500/20 flex items-start gap-3">
             <SproutEIcon size="sm" isThinking={false} />
             <p className="text-[11px] leading-relaxed text-indigo-300 font-mono">
               <span className="text-indigo-500 font-bold uppercase">Sprout-E:</span> Ensure you review the Command Reference before initiating simulation.
             </p>
          </div>
        </div>

        {/* RIGHT: MAIN INTEL AREA (Col 4-12) */}
        <div className="col-span-9 bg-[#020617] relative overflow-hidden flex flex-col">
          {/* Subtle Background Elements */}
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhase}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 p-12 flex-1 flex flex-col"
            >
              {/* Phase Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 border border-white/10 bg-white/5 flex items-center justify-center`}>
                  {React.createElement(PHASES[currentPhase - 1].icon, { 
                    className: `w-5 h-5 ${PHASES[currentPhase - 1].color}` 
                  })}
                </div>
                <h3 className="text-4xl font-black tracking-tight">
                  {currentContent.heading}
                </h3>
              </div>

              {/* Phase Body */}
              <div className="max-w-3xl">
                <p className="text-lg text-slate-400 leading-relaxed mb-8">
                  {currentContent.body}
                </p>
                
                {currentContent.task && (
                  <div className="p-6 bg-white/5 border-l-4 border-indigo-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/5 blur-xl" />
                    <div className="flex items-center gap-2 mb-2">
                      <Flag className="w-4 h-4 text-indigo-400" />
                      <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Primary Objective</span>
                    </div>
                    <p className="font-mono text-sm text-indigo-300 whitespace-pre-line">
                      {currentContent.task}
                    </p>
                  </div>
                )}
              </div>

              {/* Decorative Tech Detail */}
              <div className="mt-auto flex items-center gap-4 text-white/5 select-none pointer-events-none">
                 <Cpu className="w-24 h-24" />
                 <div className="text-[120px] font-black italic leading-none">0{currentPhase}</div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ============================================
          3. NAVIGATION FOOTER
         ============================================ */}
      <div className="h-20 border-t-[0.5px] border-white/10 px-8 flex items-center justify-between bg-black/60 shrink-0">
        <button 
          onClick={prevPhase}
          disabled={currentPhase === 1}
          className="flex items-center gap-2 px-6 py-3 border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-all disabled:opacity-30 disabled:pointer-events-none rounded-sm"
        >
          <ChevronLeft className="w-5 h-5" /> Previous
        </button>

        <div className="flex gap-4">
          {currentPhase < 4 ? (
            <button 
              onClick={nextPhase}
              className="flex items-center gap-2 px-10 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all shadow-lg shadow-cyan-500/20 rounded-sm"
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button 
              onClick={onStart}
              className="flex items-center gap-2 px-10 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-lg shadow-emerald-500/20 rounded-sm group"
            >
              <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" /> 
              INITIATE MISSION
            </button>
          )}
        </div>
      </div>

      {/* Level 3 Specific Preview */}
      {missionData?.levelNumber === 3 && renderLevel3Preview()}
    </div>
  );
}

// ============================================
// SUB-COMPONENTS
// ============================================

type IconComponent = React.ComponentType<{ className?: string }>;

function StatItem({ label, value, icon: Icon, color }: { label: string; value: string; icon: IconComponent; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className={`w-4 h-4 ${color}`} />
      <div>
        <p className="text-[10px] text-slate-500 font-bold tracking-widest">{label}</p>
        <p className="text-sm font-mono font-bold tracking-tighter">{value}</p>
      </div>
    </div>
  );
}
