"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, Map, User, Settings, Terminal, 
  Maximize, ChevronDown,
  Cpu, Archive, Activity, Zap, Target, Play, Check
} from "lucide-react";

/**
 * GamePreview Component
 * 
 * A "Cyber-Minimalist" Bento Grid Dashboard designed for high-density, 
 * immersive command center feel.
 * 
 * Layout: CSS Grid (12 cols)
 * - Left (1): Slim Nav
 * - Center (8): Main Viewport (Game Canvas)
 * - Right (3): Data Stack
 */

export default function GamePreview() {
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM] Neural Link Established...",
    "[SYSTEM] Environment Loaded: Sector 7",
    "[MISSION] Objective Updated: Reach the Flag",
  ]);
  const [isTerminalOpen, setIsTerminalOpen] = useState(true);
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Simulate incoming logs
  useEffect(() => {
    const interval = setInterval(() => {
      const msgs = [
        "[NETWORK] Ping: 14ms",
        "[AI] Analyzing user input...",
        "[SYSTEM] optimization_matrix.exe running",
        "[UPDATE] XP Gained: +5",
      ];
      const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
      setLogs((prev) => [...prev.slice(-10), randomMsg]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-full bg-[#020617] text-slate-100 font-sans overflow-hidden p-4">
      
      {/* Main Grid Container */}
      <div className="grid grid-cols-12 gap-4 h-full">

        {/* ============================================
            LEFT COLUMN (Span 1) - Slim Navigation
           ============================================ */}
        <div className="col-span-1 flex flex-col items-center gap-6 py-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
          {/* Logo / Brand Icon */}
          <div className="p-3 bg-indigo-500/10 rounded-xl mb-4 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
            <Zap className="w-6 h-6 text-indigo-400" />
          </div>

          {/* Nav Items */}
          <NavItem icon={Home} label="Home" />
          <NavItem icon={Map} label="Map" active />
          <NavItem icon={User} label="Profile" />
          <NavItem icon={Settings} label="Settings" />

          <div className="mt-auto">
             <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                <span className="text-xs font-bold text-slate-400">AI</span>
             </div>
          </div>
        </div>

        {/* ============================================
            CENTER COLUMN (Span 8) - Main Viewport
           ============================================ */}
        <div className="col-span-8 relative flex flex-col gap-4">
          
          {/* Game Canvas Container */}
          <div className="relative flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl group">
             
             {/* HUD Overlays */}
             <div className="absolute top-4 left-4 flex gap-3 z-20">
                <Badge icon={Target} label="LVL 04" color="text-indigo-400" bg="bg-indigo-500/10" borderColor="border-indigo-500/20" />
                <Badge icon={Cpu} label="XP: 1,450" color="text-emerald-400" bg="bg-emerald-500/10" borderColor="border-emerald-500/20" />
             </div>

             <div className="absolute top-4 right-4 z-20">
                <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/5 text-xs font-mono text-slate-400">
                   FPS: 60 • PING: 12ms
                </div>
             </div>

             {/* Placeholder for ACTUAL GAME CANVAS */}
             {/* In production, render <CodePlaygroundGame /> here */}
             <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-900/20 to-slate-900/50">
                <div className="text-center space-y-4">
                   <div className="w-24 h-24 mx-auto rounded-full bg-indigo-500/20 flex items-center justify-center animate-pulse">
                      <Zap className="w-10 h-10 text-indigo-400" />
                   </div>
                   <h2 className="text-2xl font-bold tracking-tight text-white">Simulation Active</h2>
                   <p className="text-slate-400">Waiting for user code execution...</p>
                </div>
                
                {/* Grid Mesh Lines (Visual Flair) */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />
             </div>

             {/* Collapsible Terminal Overlay */}
             <AnimatePresence>
              {isTerminalOpen && (
                <motion.div 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="absolute bottom-0 left-0 right-0 h-1/3 bg-black/80 backdrop-blur-md border-t border-white/10 z-30 flex flex-col"
                >
                   {/* Terminal Header */}
                   <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/5">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-mono text-slate-300">CONSOLE OUT</span>
                      </div>
                      <button onClick={() => setIsTerminalOpen(false)} className="text-slate-400 hover:text-white">
                        <ChevronDown className="w-4 h-4" />
                      </button>
                   </div>
                   {/* Terminal Body */}
                   <div className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-1 text-slate-300">
                      <div><span className="text-emerald-500">➜</span> Initializing virtual environment...</div>
                      <div><span className="text-emerald-500">➜</span> Loading assets [####################] 100%</div>
                      <div><span className="text-blue-400">info</span> Sensor array online.</div>
                      <div className="text-slate-500">{"// Ready for input"}</div>
                   </div>
                </motion.div>
              )}
             </AnimatePresence>

             {/* Terminal Toggle Button (When Closed) */}
             {!isTerminalOpen && (
               <motion.button
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 onClick={() => setIsTerminalOpen(true)}
                 className="absolute bottom-4 right-4 p-2 bg-black/60 backdrop-blur rounded-lg border border-white/10 text-slate-400 hover:text-white z-20"
               >
                 <Terminal className="w-5 h-5" />
               </motion.button>
             )}

          </div>

          {/* Action Bar (Time permitting, or part of Canvas) */}
          <div className="h-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-between px-6">
              <div className="flex items-center gap-4">
                 <MagneticButton variant="primary">
                    <Play className="w-4 h-4 mr-2" /> Run Code
                 </MagneticButton>
                 <MagneticButton variant="secondary">
                    <Archive className="w-4 h-4 mr-2" /> Reset
                 </MagneticButton>
              </div>
              <div className="text-xs text-slate-500 font-mono">
                 Ln 42, Col 12 • UTF-8
              </div>
          </div>

        </div>

        {/* ============================================
            RIGHT COLUMN (Span 3) - Data Stack
           ============================================ */}
        <div className="col-span-3 flex flex-col gap-4 overflow-hidden">
          
          {/* Card 1: Mission Objectives */}
          <div className="flex-1 max-h-[40%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col">
             <div className="flex items-center gap-2 mb-4 text-indigo-400">
                <Target className="w-5 h-5" />
                <h3 className="font-bold tracking-wider text-sm uppercase">Mission Intel</h3>
             </div>
             
             <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                <ObjectiveItem label="Initialize Robot" completed />
                <ObjectiveItem label="Move to Coordinates (X:5, Y:2)" completed />
                <ObjectiveItem label="Collect Energy Core" active />
                <ObjectiveItem label="Return to Base" />
             </div>
          </div>

          {/* Card 2: Inventory / Variables */}
          <div className="flex-1 max-h-[30%] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
             <div className="flex items-center gap-2 mb-4 text-purple-400">
                <Archive className="w-5 h-5" />
                <h3 className="font-bold tracking-wider text-sm uppercase">Variable Stack</h3>
             </div>
             <div className="grid grid-cols-2 gap-2">
                <VarCard name="energy" value="85%" />
                <VarCard name="pos_x" value="5" />
                <VarCard name="pos_y" value="2" />
                <VarCard name="status" value="'idle'" />
             </div>
          </div>

           {/* Card 3: System Logs */}
           <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col">
             <div className="flex items-center gap-2 mb-4 text-slate-400">
                <Activity className="w-5 h-5" />
                <h3 className="font-bold tracking-wider text-sm uppercase">System Logs</h3>
             </div>
             <div className="flex-1 font-mono text-[10px] text-slate-400 space-y-2 overflow-y-hidden relative">
                <div className="absolute inset-0 overflow-y-auto scrollbar-hide">
                    {logs.map((log, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="border-l-2 border-slate-700 pl-2 py-0.5"
                      >
                        {log}
                      </motion.div>
                    ))}
                    <div ref={logsEndRef} />
                </div>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Sub-Components
// ----------------------------------------------------------------------------

type IconComponent = React.ComponentType<{ className?: string }>;

function NavItem({ icon: Icon, label, active }: { icon: IconComponent; label: string; active?: boolean }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={`p-3 rounded-xl transition-all ${
        active 
          ? "bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)] text-white" 
          : "text-slate-500 hover:text-indigo-400 hover:bg-white/5"
      }`}
    >
      <Icon className="w-6 h-6" />
      <span className="sr-only">{label}</span>
    </motion.button>
  );
}

function Badge({ icon: Icon, label, color, bg, borderColor }: { icon: IconComponent; label: string; color: string; bg: string; borderColor: string }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md ${bg} ${borderColor} ${color}`}>
       <Icon className="w-3.5 h-3.5" />
       <span className="text-xs font-bold tracking-wide">{label}</span>
    </div>
  );
}

function ObjectiveItem({ label, completed, active }: { label: string, completed?: boolean, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
       active 
        ? "bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.1)]" 
        : "bg-white/5 border-transparent hover:border-white/10"
    }`}>
       <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
          completed 
           ? "bg-emerald-500 border-emerald-400 text-white" 
           : active 
             ? "border-indigo-400 text-indigo-400 animate-pulse" 
             : "border-slate-600"
       }`}>
          {completed && <Check className="w-3 h-3" />}
          {active && <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />}
       </div>
       <span className={`text-sm ${completed ? "text-slate-500 line-through" : active ? "text-white font-medium" : "text-slate-400"}`}>
         {label}
       </span>
    </div>
  );
}

function VarCard({ name, value }: { name: string, value: string }) {
    return (
        <div className="p-2 rounded bg-black/20 border border-white/5">
            <div className="text-[10px] text-slate-500 uppercase">{name}</div>
            <div className="text-sm font-mono text-indigo-300">{value}</div>
        </div>
    )
}

function MagneticButton({ children, variant = "primary" }: { children: React.ReactNode, variant?: "primary" | "secondary" }) {
    const isPrimary = variant === "primary";
    return (
        <motion.button
            whileHover={{ scale: 1.05, boxShadow: isPrimary ? "0 0 20px rgba(99,102,241,0.4)" : "0 0 10px rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-2.5 rounded-lg font-bold text-sm flex items-center transition-colors ${
                isPrimary 
                 ? "bg-indigo-600 text-white hover:bg-indigo-500" 
                 : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
        >
            {children}
        </motion.button>
    )
}

// Icon Fix
// Removed local Check definition to use simpler import or just rely on imported Check if needed.
// If imported Check is causing issues, we can revert.
// But for now, let's remove the duplicate bottom definition since we imported Check.

