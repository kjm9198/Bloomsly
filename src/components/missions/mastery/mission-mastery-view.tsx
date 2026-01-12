"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MissionIntel } from "@/data/friendly-missions";
import { useI18n } from "@/providers/i18n-provider";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, Code2, Play, Puzzle, Sparkles, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import confetti from 'canvas-confetti';

interface MissionMasteryViewProps {
  mission: MissionIntel;
  onBack: () => void;
  onComplete: () => void;
}

type MasteryStage = "discovery" | "logic" | "project";

export function MissionMasteryView({ mission, onBack, onComplete }: MissionMasteryViewProps) {
  const { t, locale } = useI18n();
  const [stage, setStage] = useState<MasteryStage>("discovery");
  
  // Content from registry (via MissionIntel spread)
  // We need to cast or access the mastery property if it exists on the merged object
  // Since MissionIntel is an interface in friendly-missions, we might need to extend it or just access it loosely for now
  // For safety, let's assume the passed mission object has the mastery data merged in from the registry
  const mastery = (mission as any).mastery;

  const handleStageComplete = (currentStage: MasteryStage) => {
    if (currentStage === "discovery") setStage("logic");
    if (currentStage === "logic") setStage("project");
    if (currentStage === "project") {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#ec4899']
      });
      onComplete();
    }
  };

  if (!mastery) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        Mission content under construction...
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-950 absolute inset-0 z-50">
      {/* Header / Nav */}
      <header className="shrink-0 h-16 border-b border-white/10 flex items-center px-6 gap-4 bg-slate-900/50 backdrop-blur-md">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        <div className="flex flex-col">
          <h2 className="text-lg font-bold text-white leading-tight">{mission.title}</h2>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="uppercase tracking-wider">{t.missions.tracks.python.title}</span>
            <span>•</span>
            <span>Level {mission.id.split('-')[2]}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="ml-auto flex items-center gap-2 bg-slate-900 rounded-full p-1 border border-white/10">
          <StageTab active={stage === "discovery"} completed={stage !== "discovery"} icon={BookOpen} label={t.missions.status.briefing || "Read"} />
          <div className="w-4 h-0.5 bg-slate-800" />
          <StageTab active={stage === "logic"} completed={stage === "project"} icon={Puzzle} label={t.missions.status.logicMap || "Quiz"} />
          <div className="w-4 h-0.5 bg-slate-800" />
          <StageTab active={stage === "project"} completed={false} icon={Code2} label={t.missions.status.liveOutput || "Project"} />
        </div>
      </header>

      {/* Main Stage Content */}
      <main className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {stage === "discovery" && (
            <DiscoveryStage 
              key="discovery" 
              content={mastery.discovery} 
              onNext={() => handleStageComplete("discovery")} 
              locale={locale}
            />
          )}
          {stage === "logic" && (
            <LogicLabStage 
              key="logic" 
              content={mastery.quiz} 
              onNext={() => handleStageComplete("logic")}
              locale={locale} 
            />
          )}
          {stage === "project" && (
            <ProjectStage 
              key="project" 
              content={mastery.project} 
              onFinish={() => handleStageComplete("project")}
              locale={locale} 
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function StageTab({ active, completed, icon: Icon, label }: { active: boolean; completed: boolean; icon: any; label: string }) {
  return (
    <div className={cn(
      "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all",
      active ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" : 
      completed ? "bg-emerald-500/10 text-emerald-400" : "text-slate-500"
    )}>
      {completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
      <span className="hidden md:inline">{label}</span>
    </div>
  );
}

// --- STAGE COMPONENTS ---

function DiscoveryStage({ content, onNext, locale }: { content: any, onNext: () => void, locale: string }) {
  const tTitle = content.metaphorTitle[locale];
  const tDef = content.conceptDefinition[locale];
  const tCareer = content.careerIntel[locale];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -50 }}
      className="h-full flex flex-col md:flex-row"
    >
      {/* Visual Side */}
      <div className="flex-1 bg-linear-to-br from-indigo-500/5 to-purple-500/5 flex items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        
        {/* Metaphor Visual: The Smart Label */}
        <div className="relative z-10 text-center">
            <div className="w-64 h-64 mx-auto bg-slate-900 rounded-3xl border border-indigo-500/30 shadow-[0_0_100px_-20px_rgba(99,102,241,0.3)] flex flex-col items-center justify-center relative group">
                {/* The "Box" */}
                <div className="w-32 h-32 bg-slate-800 rounded-xl flex items-center justify-center mb-4 border border-white/5">
                    <span className="text-4xl">📦</span>
                </div>
                {/* The "Label" */}
                <div className="absolute -right-4 top-12 bg-yellow-400 text-black font-bold px-4 py-2 rounded-lg shadow-lg rotate-12 group-hover:rotate-0 transition-transform">
                    user_id
                </div>
            </div>
            <h1 className="mt-8 text-4xl md:text-5xl font-black text-white tracking-tight">
              {tTitle}
            </h1>
        </div>
      </div>

      {/* Content Side */}
      <div className="flex-1 p-8 md:p-12 flex flex-col justify-center bg-slate-950 border-l border-white/5">
        <div className="max-w-lg mx-auto space-y-8">
            <div className="space-y-4">
                <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest">Phase 1: Discovery</span>
                <p className="text-xl md:text-2xl text-slate-200 leading-relaxed">
                    {tDef}
                </p>
            </div>

            <div className="bg-indigo-900/20 border border-indigo-500/20 rounded-2xl p-6 relative">
                 <div className="absolute -top-3 left-6 px-3 py-1 bg-indigo-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Career Intel
                 </div>
                 <p className="text-indigo-200 text-sm leading-relaxed mt-2">
                    {tCareer}
                 </p>
            </div>

            <button 
                onClick={onNext}
                className="w-full py-4 bg-white text-slate-950 rounded-xl font-bold hover:bg-indigo-50 transition-colors flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl hover:scale-[1.02] transform duration-200"
            >
                Start Logic Lab <ChevronRight className="w-5 h-5" />
            </button>
        </div>
      </div>
    </motion.div>
  );
}

function LogicLabStage({ content, onNext, locale }: { content: any, onNext: () => void, locale: string }) {
  const tChallenge = content.challenge[locale];

  return (
    <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        className="h-full flex flex-col items-center justify-center p-8"
    >
        <div className="text-center max-w-2xl mb-12">
            <span className="text-yellow-400 font-mono text-xs uppercase tracking-widest mb-2 block">Phase 2: Logic Lab</span>
            <h2 className="text-3xl font-bold text-white mb-4">{tChallenge}</h2>
        </div>

        {/* Placeholder for Block Game Logic - Simplified for this demo */}
        <div className="w-full max-w-3xl bg-slate-900 rounded-3xl border border-white/10 p-12 min-h-[400px] flex flex-col items-center justify-center relative">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
            
            <div className="flex items-center gap-4 text-2xl font-mono text-slate-400 bg-slate-950 p-6 rounded-xl border border-dashed border-slate-700">
                <span className="text-purple-400">pilot_name</span>
                <span>=</span>
                <span className="text-green-400">"Sprout-E"</span>
            </div>
            
            <p className="mt-8 text-slate-500 text-sm">
                (Interactive Block Puzzle Placeholder)
            </p>

            <button 
                onClick={onNext}
                className="mt-12 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center gap-2"
            >
                <CheckCircle2 className="w-5 h-5" /> Run Simulation
            </button>
        </div>
    </motion.div>
  );
}

function ProjectStage({ content, onFinish, locale }: { content: any, onFinish: () => void, locale: string }) {
    const tTitle = content.title[locale];
    const tInstr = content.instructions[locale];

    return (
        <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-full flex flex-col md:flex-row overflow-hidden"
        >
            {/* Editor Side */}
            <div className="flex-1 bg-slate-900 border-r border-white/10 flex flex-col">
                <div className="p-6 border-b border-white/5">
                    <span className="text-emerald-400 font-mono text-xs uppercase tracking-widest block mb-1">Phase 3: The Project</span>
                    <h2 className="text-2xl font-bold text-white">{tTitle}</h2>
                    <p className="text-slate-400 text-sm mt-2">{tInstr}</p>
                </div>
                
                <div className="flex-1 p-6 font-mono text-sm relative">
                    <div className="absolute left-6 top-6 bottom-6 w-px bg-white/10" />
                    <div className="pl-6 space-y-2">
                        <div className="text-slate-500"># Define your hero</div>
                        <div className="flex gap-2">
                            <span className="text-purple-400">hero_name</span>
                            <span className="text-white">=</span>
                            <span className="text-green-400">"Shadow"</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-purple-400">power_level</span>
                            <span className="text-white">=</span>
                            <span className="text-orange-400">9000</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-yellow-400">print</span>
                            <span className="text-white">(</span>
                            <span className="text-purple-400">hero_name</span>
                            <span className="text-slate-400">,</span>
                            <span className="text-green-400">"is ready!"</span>
                            <span className="text-white">)</span>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-white/5 bg-slate-900/50">
                    <button 
                        onClick={onFinish}
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
                    >
                        <Play className="w-4 h-4" /> Deploy Project
                    </button>
                </div>
            </div>

            {/* Preview Side */}
            <div className="w-full md:w-[400px] bg-slate-950 p-8 flex flex-col items-center justify-center">
                <div className="w-full bg-slate-900 rounded-2xl border border-white/10 p-6 shadow-2xl">
                    <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/5">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                            <UserCircle className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider">Identity</div>
                            <div className="text-xl font-bold text-white">Shadow</div>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-slate-400">Power Level</span>
                                <span className="text-orange-400 font-bold">9000</span>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500 w-[90%]" />
                            </div>
                        </div>
                        
                        <div className="bg-emerald-500/10 text-emerald-400 text-xs px-3 py-2 rounded-lg text-center font-bold border border-emerald-500/20">
                            STATUS: ACTIVE
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
