"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Activity, Terminal, Code, Target, Shield,
  Cpu, Server, type LucideIcon
} from "lucide-react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

// ============================================
// Types & Constants
// ============================================

interface CommandCenterProps {
  levelId: string;
  onLifeLoss: () => void;
}

interface LogMessage {
  id: string;
  text: string;
  type: "info" | "success" | "error" | "system";
  timestamp: string;
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function CommandCenter({ levelId, onLifeLoss }: CommandCenterProps) {
  // -- Convex Data --
  const user = useQuery(api.functions.getCurrentUser);
  const reportFailure = useMutation(api.game.reportFailure);
  const checkIntegrity = useMutation(api.game.checkIntegrity);

  // levelId can be used for level-specific game logic in the future
  console.log("Current Level:", levelId);

  // -- Local State --
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);

  // -- Helpers --
  const addLog = useCallback((text: string, type: LogMessage["type"] = "info") => {
    setLogs(prev => [...prev.slice(-30), {
      id: Math.random().toString(36),
      text,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute:"2-digit", second:"2-digit" })
    }]);
  }, []);

  // -- Mount Logic (Focus Mode & Integrity Check) --
  useEffect(() => {
    // Check if lives need regenerating
    if (user) {
        checkIntegrity();
    }
  }, [user, checkIntegrity]); 
  
  // Initialize logs on mount (using ref to avoid cascading renders)
  const hasInitialized = useRef(false);
  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      // Schedule log updates for next tick to avoid cascading renders
      queueMicrotask(() => {
        setLogs([
          {
            id: Math.random().toString(36),
            text: "System initialized. Focus Mode active.",
            type: "system",
            timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute:"2-digit", second:"2-digit" })
          },
          {
            id: Math.random().toString(36),
            text: "Connecting to Neural Interface...",
            type: "info",
            timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute:"2-digit", second:"2-digit" })
          }
        ]);
      });
      
      const timer = setTimeout(() => {
          addLog("Connection established. Welcome back, Cadet.", "success");
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [addLog]);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleFailAttempt = async () => {
    // Visual Feedback
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);

    try {
      const result = await reportFailure();
      
      if (!result.success && result.message) {
         addLog(`CRITICAL: ${result.message}`, "error");
      } else {
         addLog("Execution Failed. System Integrity Compromised.", "error");
         addLog(`Lives Remaining: ${result.lives}`, "system");
      }
      
      // If out of lives, trigger callback to return to preview
      if (result.lives === 0) {
          addLog("ALL LIVES LOST. RETURNING TO BRIEFING.", "error");
          setTimeout(() => onLifeLoss(), 1500);
      }

    } catch (err) {
      console.error(err);
      addLog("Network Error: Failed to report status.", "error");
    }
  };

  // Determine current stats (fallback to safe defaults)
  const lives = user?.gameState?.lives ?? 3;
  const isPro = user?.subscription?.status === "active" || user?.role === "admin";

  return (
    // Game Container (Relative to Dashboard Main Area)
    <div className="relative h-screen w-full bg-[#020617] text-slate-100 font-sans overflow-hidden flex flex-col">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />

      {/* Main Grid Content */}
      <motion.div 
        animate={isShaking ? { x: [-5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="flex-1 grid grid-cols-12 w-full overflow-hidden"
      >

        {/* ============================================
            CENTER (Col 1-10): Game Viewport & Workstation
           ============================================ */}
        <div className="col-span-10 flex flex-col bg-[#050b1f] border-r-[0.5px] border-white/10 relative">
            
            {/* TOP: Game Viewport (60% Height) */}
            <div className="h-[60%] relative overflow-hidden border-b-[0.5px] border-white/10 group">
                {/* HUD Overlay */}
                <div className="absolute top-6 left-6 z-10 flex gap-4">
                    <Badge icon={Target} label={`Level 04`} color="text-indigo-400" />
                    <Badge icon={Cpu} label={`Pos: 4, 2`} color="text-blue-400" />
                </div>

                {/* Isometric Canvas */}
                <div className="absolute inset-0 flex items-center justify-center perspective-1000 bg-[url('/grid.svg')] opacity-20">
                    <div className="relative w-[400px] h-[400px] transform rotate-x-60 rotate-z-45 transition-transform duration-700 ease-out group-hover:scale-105">
                         {/* Grid Floor */}
                        <div className="absolute inset-0 border-2 border-indigo-500/20 grid grid-cols-5 grid-rows-5 bg-indigo-500/5 backdrop-blur-sm">
                            {Array.from({ length: 25 }).map((_, i) => (
                                <div key={i} className="border border-indigo-500/10 hover:bg-indigo-500/20 transition-colors duration-300" />
                            ))}
                        </div>
                        {/* Robot Entity */}
                        <div className="absolute top-[40%] left-[20%] w-[20%] h-[20%] shadow-2xl transform -translate-y-4 transition-all duration-500">
                            <div className="absolute bottom-0 w-full h-full bg-indigo-600 border border-indigo-400" />
                            <div className="absolute -top-4 left-0 w-full h-4 bg-indigo-500 transform origin-bottom skew-x-[45deg] border border-indigo-400" /> 
                            <div className="absolute top-0 -right-4 w-4 h-full bg-indigo-700 transform origin-left skew-y-[45deg] border border-indigo-400" />
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTTOM: Workstation (40% Height) */}
            <div className="h-[40%] flex">
                 {/* Code Editor */}
                <div className="flex-1 bg-[#0a0f20] flex flex-col border-r-[0.5px] border-white/10">
                     <div className="flex items-center justify-between px-6 py-2 bg-white/5 border-b-[0.5px] border-white/10">
                        <div className="flex items-center gap-2">
                             <Code className="w-4 h-4 text-emerald-400" />
                             <span className="text-xs font-mono text-slate-400">script_v1.py</span>
                        </div>
                        <div className="flex gap-2">
                             <button onClick={handleFailAttempt} className="text-xs px-2 py-1 bg-red-500/10 text-red-400 hover:text-red-300 transition-colors border border-red-500/20 rounded-sm">Fail</button>
                             <button onClick={() => addLog("Script executed.", "success")} className="text-xs px-2 py-1 bg-indigo-500/10 text-indigo-400 hover:text-indigo-300 transition-colors border border-indigo-500/20 rounded-sm">Excecute</button>
                        </div>
                     </div>
                     <div className="flex-1 p-6 font-mono text-xs md:text-sm text-indigo-100/90 leading-relaxed overflow-y-auto">
                        <div className="flex gap-4">
                             <div className="flex flex-col text-slate-700 select-none text-right min-w-[1.5rem] border-r border-white/5 pr-4">
                                {Array.from({length: 12}).map((_, i) => <span key={i}>{i+1}</span>)}
                             </div>
                             <div>
                                 <span className="text-purple-400">def</span> <span className="text-yellow-300">main</span>():<br/>
                                 &nbsp;&nbsp;<span className="text-slate-500"># TODO: Reach the flag</span><br/>
                                 &nbsp;&nbsp;<span className="text-blue-400">robot</span>.<span className="text-yellow-300">move_forward</span>()<br/>
                                 &nbsp;&nbsp;<span className="text-blue-400">robot</span>.<span className="text-yellow-300">turn_right</span>()<br/>
                                 &nbsp;&nbsp;<span className="text-purple-400">if</span> <span className="text-blue-400">detect_hazard</span>():<br/>
                                 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">robot</span>.<span className="text-yellow-300">jump</span>()<br/>
                             </div>
                        </div>
                     </div>
                </div>
                
                {/* Terminal Area - Reduced Width */}
                <div className="w-1/3 bg-black/40 backdrop-blur-md flex flex-col">
                    <div className="flex items-center px-4 py-2 border-b-[0.5px] border-white/10 bg-white/5">
                        <Terminal className="w-3 h-3 text-slate-500 mr-2" />
                        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">System Output</span>
                    </div>
                    <div className="flex-1 p-4 font-mono text-[10px] space-y-1 overflow-y-auto custom-scrollbar">
                        {logs.map((log) => (
                            <div key={log.id} className={`flex gap-2 ${
                                log.type === 'error' ? 'text-red-400' : 
                                log.type === 'success' ? 'text-emerald-400' : 
                                log.type === 'system' ? 'text-yellow-400' : 'text-slate-500'
                            }`}>
                                <span className="opacity-40">[{log.timestamp}]</span>
                                <span>{log.text}</span>
                            </div>
                        ))}
                        <div ref={logsEndRef} />
                    </div>
                </div>
            </div>
        </div>

        {/* ============================================
            RIGHT SIDEBAR (Col 11-12): Health & Activity
           ============================================ */}
        <div className="col-span-2 bg-black/40 backdrop-blur-xl border-l-[0.5px] border-white/10 flex flex-col p-6 gap-6">
            
            {/* Neural Sync Heartbeat */}
            <div className="bg-white/5 border-[0.5px] border-white/10 rounded-sm p-4 relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Neural Sync</span>
                    <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
                </div>
                <div className="h-10 flex items-center justify-center gap-1">
                    {[1,2,3,4,5,6].map((i) => (
                        <motion.div 
                           key={i}
                           animate={{ height: [10, 24, 10] }}
                           transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                           className="w-1 bg-indigo-500 rounded-full"
                        />
                    ))}
                </div>
                <div className="mt-2 text-center text-xs font-mono text-indigo-300">ONLINE_STABLE</div>
            </div>

            {/* Health (Lives) */}
            <div className="space-y-3">
                 <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Health</div>
                 <div className="flex justify-between px-2">
                    {isPro ? (
                         <div className="w-full py-2 border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-center text-xs font-bold tracking-widest">
                             UNLIMITED ACCESS
                         </div>
                    ) : (
                        [1, 2, 3].map(i => (
                            <div key={i} className={`relative `}>
                                <Shield 
                                    className={`w-8 h-8 transition-all duration-500 ${lives >= i ? 'text-indigo-500 fill-indigo-500/10' : 'text-slate-800 fill-transparent'}`} 
                                    strokeWidth={1.5}
                                />
                                {lives >= i && <div className="absolute inset-0 bg-indigo-500/20 blur-md rounded-full" />}
                            </div>
                        ))
                    )}
                 </div>
            </div>

            {/* Recent Activity Feed */}
            <div className="flex-1 bg-white/5 border-[0.5px] border-white/10 rounded-sm relative overflow-hidden flex flex-col">
                 <div className="p-3 bg-white/5 border-b-[0.5px] border-white/10">
                     <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Fleet Activity</span>
                 </div>
                 <div className="flex-1 p-3 space-y-3 overflow-hidden">
                     <ActivityItem user="Cadet_01" action="Completed Lvl 3" time="2m ago" />
                     <ActivityItem user="Neon_Dev" action="Earned 'Logic'" time="5m ago" />
                     <ActivityItem user="System" action="Server Sync" time="10m ago" />
                     <ActivityItem user="Guest_99" action="Failed Mission" time="12m ago" />
                 </div>
                 {/* Scanline overlay */}
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20" />
            </div>

        </div>

      </motion.div>

      {/* ============================================
          FOOTER: System Ticker
         ============================================ */}
      <div className="h-8 bg-[#020617] border-t-[0.5px] border-white/10 flex items-center px-4 gap-8 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
          <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>System Online</span>
          </div>
          <div className="flex items-center gap-2">
               <Server className="w-3 h-3" />
               <span>US-EAST-1</span>
          </div>
          <div className="flex items-center gap-2">
               <Cpu className="w-3 h-3" />
               <span>Latency: 24ms</span>
          </div>
          <div className="flex-1 text-right text-indigo-500/50">
               SPROUTSLY_OS v2.4.0 // BUILD 2026.01.14
          </div>
      </div>

    </div>
  );
}

// ============================================
// SUB-COMPONENTS
// ============================================

interface BadgeProps {
  icon: LucideIcon;
  label: string;
  color: string;
}

function Badge({ icon: Icon, label, color }: BadgeProps) {
    return (
        <div className="flex items-center gap-2 px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-sm">
            <Icon className={`w-3 h-3 ${color}`} />
            <span className={`text-[10px] font-bold tracking-wide uppercase ${color}`}>{label}</span>
        </div>
    )
}

interface ActivityItemProps {
  user: string;
  action: string;
  time: string;
}

function ActivityItem({ user, action, time }: ActivityItemProps) {
    return (
        <div className="flex flex-col gap-0.5 border-b border-white/5 pb-2 last:border-0">
            <div className="flex justify-between items-center text-xs text-indigo-300">
                <span>{user}</span>
                <span className="text-[9px] text-slate-600">{time}</span>
            </div>
            <span className="text-[10px] text-slate-500">{action}</span>
        </div>
    )
}
