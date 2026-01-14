"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from "@/lib/utils";
import { 
  Terminal, 
  Cpu, 
  Smartphone, 
  Rocket, 
  HeartPulse, 
  Play, 
  Zap, 
  MousePointer2, 
  CheckCircle2,
  ArrowRight,
  Music,
  Palette,
  Sparkles
} from "lucide-react";
import { Button } from '@/components/ui/button';

export default function Level1Content({ onComplete }: { onComplete?: () => void }) {
  const [stage, setStage] = useState(1);
  // Stages: 
  // 1: The Briefing (Montage)
  // 2: The Logic Bridge (Input/Process/Output)
  // 3: The Spark (Mini-Game)
  // 4: The First Command (Terminal)

  return (
    <div className="w-full h-full min-h-screen bg-[#020205] text-white flex flex-col relative overflow-hidden font-sans selection:bg-indigo-500/30">
        
        {/* PROGRESS BAR */}
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5 z-50">
            <motion.div 
                className="h-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"
                initial={{ width: "0%" }}
                animate={{ width: `${(stage / 4) * 100}%` }}
                transition={{ duration: 0.5 }}
            />
        </div>

        <AnimatePresence mode="wait">
            {stage === 1 && <StageBriefing onNext={() => setStage(2)} />}
            {stage === 2 && <StageLogicBridge onNext={() => setStage(3)} />}
            {stage === 3 && <StageTheSpark onNext={() => setStage(4)} />}
            {stage === 4 && <StageFirstCommand onComplete={() => onComplete?.()} />}
        </AnimatePresence>
    </div>
  );
}

// ===============================================
// STAGE 1: THE BRIEFING
// ===============================================

function StageBriefing({ onNext }: { onNext: () => void }) {
    const apps = [
        { icon: Smartphone, label: "Apps", color: "text-blue-400" },
        { icon: Rocket, label: "Space", color: "text-orange-400" },
        { icon: HeartPulse, label: "Medicine", color: "text-red-400" },
        { icon: Zap, label: "Energy", color: "text-yellow-400" },
    ];

    return (
        <motion.div 
            className="flex-1 flex flex-col items-center justify-center p-8 relative z-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}
        >
            <div className="max-w-3xl text-center space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-6">
                        You are not <br/> just a <span className="text-white/20">User</span>.
                    </h1>
                    <h2 className="text-2xl md:text-4xl font-mono text-indigo-400 uppercase tracking-widest">
                        You are an Architect.
                    </h2>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {apps.map((item, idx) => (
                         <motion.div
                            key={item.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + (idx * 0.2) }}
                            className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm"
                         >
                            <item.icon className={cn("w-12 h-12", item.color)} />
                            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{item.label}</span>
                         </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                >
                    <Button 
                        onClick={onNext}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-12 py-8 rounded-full text-lg font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all hover:scale-105"
                    >
                        Initialize Protocol
                    </Button>
                </motion.div>
            </div>
            
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10 pointer-events-none -z-10" />
        </motion.div>
    )
}

// ===============================================
// STAGE 2: LOGIC BRIDGE
// ===============================================

function StageLogicBridge({ onNext }: { onNext: () => void }) {
    const [active, setActive] = useState(false);

    const handleActivate = () => {
        setActive(true);
        setTimeout(() => {
            onNext();
        }, 4000); // Wait for animation
    }

    return (
        <motion.div 
            className="flex-1 flex flex-col items-center justify-center p-8 z-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }}
        >
             <div className="max-w-4xl w-full space-y-16">
                <div className="text-center">
                    <h2 className="text-3xl font-black italic uppercase mb-2">The Logic Bridge</h2>
                    <p className="text-muted-foreground font-mono">Everything computer does follows this path.</p>
                </div>

                {/* THE DIAGRAM */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative py-12">
                     {/* CONNECTION LINES */}
                     <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -z-10 hidden md:block" />
                     
                     {/* SIGNAL DOT */}
                     {active && (
                        <motion.div 
                            className="absolute top-1/2 left-[10%] w-4 h-4 bg-indigo-500 rounded-full shadow-[0_0_20px_#6366f1] z-0 hidden md:block"
                            animate={{ left: "90%" }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                        />
                     )}

                     {/* NODE 1: INPUT */}
                     <div className="relative group">
                        <div className={cn("w-40 h-40 rounded-3xl border border-white/10 bg-[#0A0A0F] flex flex-col items-center justify-center gap-4 transition-all duration-300", active && "border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]")}>
                            <MousePointer2 className={cn("w-10 h-10 text-white/50", active && "text-indigo-400")} />
                            <span className="font-mono text-xs uppercase tracking-widest text-white/50">Input</span>
                        </div>
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-mono whitespace-nowrap opacity-50">You Click</div>
                     </div>

                     <ArrowRight className="md:hidden text-white/20" />

                     {/* NODE 2: PROCESS */}
                     <div className="relative">
                        <div className={cn("w-40 h-40 rounded-full border border-white/10 bg-[#0A0A0F] flex flex-col items-center justify-center gap-4 transition-all duration-300 delay-700", active && "border-indigo-500/50 shadow-[0_0_50px_rgba(99,102,241,0.3)] bg-indigo-500/10")}>
                            <Cpu className={cn("w-12 h-12 text-white/50", active && "text-indigo-400 animate-pulse")} />
                            <span className="font-mono text-xs uppercase tracking-widest text-white/50">Process</span>
                        </div>
                         <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-mono whitespace-nowrap opacity-50">Code Thinks</div>
                     </div>

                     <ArrowRight className="md:hidden text-white/20" />

                     {/* NODE 3: OUTPUT */}
                     <div className="relative">
                        <div className={cn("w-40 h-40 rounded-3xl border border-white/10 bg-[#0A0A0F] flex flex-col items-center justify-center gap-4 transition-all duration-300 delay-[1.5s]", active && "border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]")}>
                            <Smartphone className={cn("w-10 h-10 text-white/50", active && "text-emerald-400")} />
                            <span className="font-mono text-xs uppercase tracking-widest text-white/50">Output</span>
                        </div>
                         <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-mono whitespace-nowrap opacity-50">App Opens</div>
                     </div>
                </div>

                <div className="flex justify-center">
                    <Button 
                        disabled={active}
                        onClick={handleActivate}
                        className="bg-white text-black hover:bg-white/90 px-8 py-6 rounded-full font-bold uppercase tracking-widest disabled:opacity-50"
                    >
                        {active ? "Processing Signal..." : "Send Data Packet"}
                    </Button>
                </div>
             </div>
        </motion.div>
    )
}

// ===============================================
// STAGE 3: THE SPARK (COMMAND CENTER)
// ===============================================

function StageTheSpark({ onNext }: { onNext: () => void }) {
    const [timeline, setTimeline] = useState<string[]>([]);
    
    // Commands
    const commands = [
        { id: 'color', icon: Palette, label: "Change Color", color: "bg-pink-500" },
        { id: 'sound', icon: Music, label: "Play Sound", color: "bg-cyan-500" },
        { id: 'particle', icon: Sparkles, label: "Particles", color: "bg-yellow-500" },
    ];

    const addToTimeline = (id: string) => {
        if (timeline.length < 3) {
            setTimeline([...timeline, id]);
        }
    };

    const handleRun = () => {
        // Simple mock run
        setTimeout(() => {
            onNext();
        }, 2000);
    }

    return (
        <motion.div 
            className="flex-1 flex flex-col items-center justify-center p-8 z-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }}
        >
             <div className="max-w-2xl w-full bg-[#0F0F16] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                {/* Header */}
                <div className="h-12 bg-white/5 border-b border-white/5 flex items-center px-4 justify-between">
                    <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Command Center v1.0</span>
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/20" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                    </div>
                </div>

                <div className="p-8 space-y-8">
                    {/* Visualizer Area */}
                    <div className="h-48 rounded-xl border border-white/5 bg-black relative flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                        <div className="w-20 h-20 bg-white/10 rounded-xl animate-pulse" />
                        {timeline.length === 3 && (
                             <motion.div 
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="absolute inset-0 flex items-center justify-center bg-black/80 font-mono text-emerald-500 uppercase tracking-widest"
                             >
                                 Simulation Ready
                             </motion.div>
                        )}
                    </div>

                    {/* Timeline Drop Zone */}
                    <div className="space-y-2">
                        <label className="text-xs font-mono uppercase text-muted-foreground">Execution Timeline</label>
                        <div className="h-20 bg-white/5 rounded-xl border border-white/5 flex items-center p-2 gap-2">
                            {timeline.map((item, idx) => {
                                const cmd = commands.find(c => c.id === item);
                                return (
                                    <motion.div 
                                        key={idx} layoutId={item + idx}
                                        className={cn("h-full aspect-square rounded-lg flex items-center justify-center", cmd?.color)}
                                    >
                                        {cmd && <cmd.icon className="text-black w-6 h-6" />}
                                    </motion.div>
                                )
                            })}
                            
                            {[...Array(3 - timeline.length)].map((_, i) => (
                                <div key={i} className="h-full aspect-square rounded-lg border border-dashed border-white/10 flex items-center justify-center text-white/10 text-xs font-mono">
                                    [EMPTY]
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Toolbox */}
                    <div className="flex gap-4">
                        {commands.map((cmd) => (
                            <button 
                                key={cmd.id}
                                onClick={() => addToTimeline(cmd.id)}
                                className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors flex flex-col items-center gap-2 group"
                            >
                                <div className={cn("p-2 rounded-full text-black", cmd.color, "grayscale group-hover:grayscale-0 transition-all")}>
                                    <cmd.icon className="w-5 h-5" />
                                </div>
                                <span className="text-[10px] font-mono uppercase tracking-widest">{cmd.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Run Button */}
                    <Button 
                        disabled={timeline.length < 3}
                        onClick={handleRun}
                        className="w-full py-6 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-widest shadow-lg shadow-emerald-900/20 disabled:opacity-30 disabled:grayscale"
                    >
                        <Play className="w-5 h-5 mr-3 fill-current" /> Initialize Sequence
                    </Button>
                </div>
             </div>
        </motion.div>
    )
}

// ===============================================
// STAGE 4: FIRST COMMAND (TERMINAL)
// ===============================================

function StageFirstCommand({ onComplete }: { onComplete: () => void }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState<string[]>([]);
    const [isComplete, setIsComplete] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            const cmd = input.trim();
            if (cmd === 'print("Hello World")' || cmd === "print('Hello World')") {
                setOutput(prev => [...prev, `> ${cmd}`, "Hello World"]);
                setIsComplete(true);
                setTimeout(onComplete, 2000);
            } else {
                setOutput(prev => [...prev, `> ${cmd}`, "Error: Sequence mismatch. Try: print(\"Hello World\")"]);
            }
            setInput("");
        }
    }

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    return (
        <motion.div 
            className="flex-1 flex flex-col items-center justify-center p-8 z-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        >
             <div className="max-w-3xl w-full space-y-8">
                 <div className="text-center space-y-4">
                    <h2 className="text-4xl font-black italic uppercase">Override The System</h2>
                    <p className="text-mono text-muted-foreground">Type the universal greeting to claim this node.</p>
                 </div>

                 <div className="bg-[#0A0A0E] border border-white/10 rounded-xl overflow-hidden shadow-2xl font-mono text-sm md:text-base">
                    {/* Terminal Header */}
                    <div className="bg-white/5 px-4 py-2 flex items-center justify-between">
                         <div className="flex gap-2">
                             <div className="w-3 h-3 rounded-full bg-red-500" />
                             <div className="w-3 h-3 rounded-full bg-yellow-500" />
                             <div className="w-3 h-3 rounded-full bg-green-500" />
                         </div>
                         <div className="text-white/30 text-xs uppercase tracking-widest">architect_console_v2</div>
                    </div>

                    <div className="p-6 h-80 overflow-y-auto space-y-2 text-slate-300" onClick={() => inputRef.current?.focus()}>
                        <div className="text-emerald-500/50">System: Connection Established...</div>
                        <div className="text-emerald-500/50">System: Waiting for input...</div>
                        
                        {output.map((line, i) => (
                            <div key={i} className={line.startsWith("Error") ? "text-red-400" : line === "Hello World" ? "text-indigo-400 font-bold text-xl my-4 pl-4 border-l-2 border-indigo-500" : "text-white"}>
                                {line}
                            </div>
                        ))}

                        <div className="flex items-center gap-2 text-white">
                            <span className="text-indigo-500">➜</span>
                            <span className="text-cyan-500">~</span>
                            <input 
                                ref={inputRef}
                                type="text" 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="bg-transparent border-none outline-none flex-1 font-mono text-white placeholder:text-white/20"
                                placeholder='print("Hello World")'
                                spellCheck={false}
                                autoComplete="off"
                            />
                        </div>
                    </div>
                </div>

                {isComplete && (
                     <motion.div 
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-center gap-2 text-emerald-400"
                    >
                        <CheckCircle2 className="w-6 h-6" />
                        <span className="font-mono uppercase tracking-widest">Node Captured</span>
                     </motion.div>
                )}
             </div>
        </motion.div>
    )
}
