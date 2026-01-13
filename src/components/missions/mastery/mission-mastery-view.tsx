import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { MissionIntel } from "@/data/friendly-missions";
import { MISSION_REGISTRY, MissionLevel } from "@/lib/mission-registry";
import { useI18n } from "@/providers/i18n-provider";
import { useCurrentUser } from "@/hooks/use-current-user";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, Code2, Puzzle, UserCircle, Scan, Fingerprint, AlertCircle, Save, LucideIcon, MoveRight, Brain, Sparkles, Loader2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import confetti from 'canvas-confetti';

const AI_USAGE_KEY = "sproutly-ai-usage";
const MAX_AI_USES_PER_DAY = 3;

interface MissionMasteryViewProps {
  mission: MissionIntel;
  onBack: () => void;
  onComplete: () => void;
}

type MasteryStage = "discovery" | "logic" | "project";

export function MissionMasteryView({ mission, onBack, onComplete }: MissionMasteryViewProps) {
  const { t, locale } = useI18n();
  const { user } = useCurrentUser();
  const [stage, setStage] = useState<MasteryStage>("discovery");
  const [isScanning, setIsScanning] = useState(false);
  const [logicState, setLogicState] = useState<Record<string, any>>({});
  
  // Replay & Economy Logic
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isReplay = (user as any)?.completedMissions?.includes(mission.id);

  // Persistence
  const progressKey = `mission-progress-${mission.id}`;

  useEffect(() => {
    const saved = localStorage.getItem(progressKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.stage) setStage(parsed.stage);
        if (parsed.logicState) setLogicState(parsed.logicState);
      } catch (e) {
        console.error("Failed to load mission progress", e);
      }
    }
  }, [mission.id, progressKey]);

  useEffect(() => {
    localStorage.setItem(progressKey, JSON.stringify({ stage, logicState }));
  }, [stage, logicState, mission.id, progressKey]);
  
  // Resolve registry data
  const registryId = mission.registryId || mission.id;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const registryData = (MISSION_REGISTRY as any[]).find((m: any) => m.id === registryId) as MissionLevel;
  const mastery = registryData?.mastery;

  const handleStageComplete = (currentStage: MasteryStage, data?: any) => {
    if (data) setLogicState(prev => ({ ...prev, ...data }));
    
    setIsScanning(true);
    setTimeout(() => {
      if (currentStage === "discovery") setStage("logic");
      if (currentStage === "logic") setStage("project");
      if (currentStage === "project") {
        // Clear progress so next playthrough is fresh
        localStorage.removeItem(progressKey);

        if (!isReplay) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#6366f1', '#a855f7', '#ec4899']
            });
        }
        onComplete();
      }
      setIsScanning(false);
    }, 1500); // Scan duration
  };

  const handleReset = () => {
    if (window.confirm(isReplay ? "Restart simulation?" : "Restart mission? Current progress will be reset.")) {
        localStorage.removeItem(progressKey);
        setStage("discovery");
        setLogicState({});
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
    <div className="relative w-full h-full flex flex-col z-0 overflow-hidden bg-slate-950">
        {/* Main Floating Wrapper - HARD EDGE OVERHAUL */}
        <main className="flex-grow flex flex-col w-full h-full max-w-7xl mx-auto p-10 z-10 relative">
            
             {/* Header */}
            <header className="shrink-0 h-20 mb-8 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={onBack}
                        className="w-12 h-12 rounded-sm bg-slate-900 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-all group"
                    >
                        <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-white" />
                    </button>
                    <div>
                         <h2 className="text-2xl font-black text-white leading-tight uppercase tracking-tight">{registryData?.title[locale] || mission.id}</h2>
                         <div className="flex items-center gap-3 text-sm text-slate-400 font-mono mt-1">
                            <span className="uppercase tracking-widest text-indigo-400">{t.missions.tracks.python.title}</span>
                            <span>//</span>
                            <span>Level {mission.id.split('-')[2]}</span>
                            {isReplay && (
                                <span className="ml-4 px-2 py-0.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-[10px] uppercase tracking-widest">
                                    Simulation Mode: No XP Gain
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Side: Progress + Controls */}
                <div className="flex items-center gap-3">
                     {/* Progress Tabs - SQUARED */}
                     <div className="flex items-center gap-1 bg-slate-900 border border-white/10 p-1">
                        <StageTab active={stage === "discovery"} completed={stage !== "discovery"} icon={BookOpen} label="Briefing" />
                        <div className="w-4 h-px bg-white/10" />
                        <StageTab active={stage === "logic"} completed={stage === "project"} icon={Puzzle} label="Logic Lab" />
                        <div className="w-4 h-px bg-white/10" />
                        <StageTab active={stage === "project"} completed={false} icon={Code2} label="Deploy" />
                    </div>

                    <button 
                        onClick={handleReset}
                        className="w-10 h-9.5 rounded-sm bg-slate-900 border border-white/10 flex items-center justify-center hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 text-slate-600 transition-all"
                        title="Restart Mission"
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>
            </header>

            {/* Content Container - SQUARED & PADDED */}
            <div className="flex-1 rounded-none overflow-hidden shadow-2xl bg-slate-900/40 backdrop-blur-xl border border-white/10 relative transition-all flex flex-col">
                 {/* Scanner Overlay */}
                 <AnimatePresence>
                    {isScanning && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center cursor-wait backdrop-blur-xl"
                    >
                         <motion.div 
                            initial={{ height: "0%" }}
                            animate={{ height: "100%" }}
                            transition={{ duration: 1.2, ease: "easeInOut" }}
                            className="w-full absolute top-0 bg-indigo-500/10 border-b border-indigo-500/50 shadow-[0_0_50px_rgba(99,102,241,0.5)]"
                         />
                        <div className="relative z-10 flex flex-col items-center gap-4">
                            <Scan className="w-16 h-16 text-indigo-400 animate-pulse" />
                            <div className="text-indigo-400 font-mono text-sm uppercase tracking-[0.2em] animate-pulse">
                                System Integrating...
                            </div>
                        </div>
                    </motion.div>
                    )}
                 </AnimatePresence>

                 <main className="flex-1 relative overflow-y-auto">
                    <AnimatePresence mode="wait">
                    {stage === "discovery" && (
                        <DiscoveryStage 
                        key="discovery" 
                        content={mastery.discovery.lessonPlan} 
                        onNext={() => handleStageComplete("discovery")} 
                        locale={locale}
                        />
                    )}
                    {stage === "logic" && (
                        <LogicLabStage 
                        key="logic" 
                        content={mastery.quiz} 
                        onNext={(data) => handleStageComplete("logic", data)} 
                        locale={locale} 
                        />
                    )}
                    {stage === "project" && (
                        <ProjectStage 
                        key="project" 
                        content={mastery.project} 
                        data={logicState}
                        onFinish={() => handleStageComplete("project")} 
                        locale={locale} 
                        />
                    )}
                    </AnimatePresence>
                </main>
            </div>
        </main>
    </div>
  );
}

function StageTab({ active, completed, icon: Icon, label }: { active: boolean; completed: boolean; icon: LucideIcon; label: string }) {
  return (
    <div className={cn(
      "relative flex items-center gap-2 px-4 py-2 rounded-none text-xs font-bold transition-all border border-transparent",
      active ? "bg-indigo-600 text-white border-indigo-400" : 
      completed ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "text-slate-500 hover:text-slate-300"
    )}>
      {active && (
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-400 shadow-[0_0_10px_currentColor] animate-pulse" />
      )}
      {completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
      <span className="hidden md:inline uppercase tracking-wider">{label}</span>
    </div>
  );
}

// --- STAGE COMPONENTS ---

// Lesson Content Component (Briefing Refactor - SQUARE & ORGANIZED)
function DiscoveryStage({ content, onNext, locale }: { content: any, onNext: () => void, locale: string }) {
    const [activeSection, setActiveSection] = useState<'concept' | 'syntax' | 'errors'>('concept');
    const [readSections, setReadSections] = useState<string[]>(['concept']);

    if (!content) return null;

    const handleSectionChange = (section: 'concept' | 'syntax' | 'errors') => {
        setActiveSection(section);
        if (!readSections.includes(section)) {
            setReadSections(prev => [...prev, section]);
        }
    };

    const canComplete = readSections.length >= 3;

    // Mapping content to sections
    const conceptData = content.concept;
    // content.anatomy + content.rules -> Syntax
    const syntaxData = content.anatomy || content.rules; 
    // content.trap -> Common Errors
    const errorsData = content.trap;

    return (
        <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-6 md:p-12 relative overflow-hidden">
             
             <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-6xl bg-slate-900 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative z-10 flex flex-col md:flex-row h-175"
             >
                {/* Sidebar Navigation - HARD EDGE */}
                <div className="w-full md:w-64 bg-black/40 border-b md:border-b-0 md:border-r border-white/5 p-0 flex flex-col">
                    <div className="p-6 border-b border-white/5">
                        <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-1">Briefing</div>
                        <div className="text-xl font-bold text-white">Manual</div>
                    </div>

                    <div className="flex flex-col">
                        <SectionButton 
                            label="Concept" 
                            active={activeSection === 'concept'} 
                            completed={readSections.includes('concept')}
                            onClick={() => handleSectionChange('concept')} 
                            icon={Brain}
                        />
                        <SectionButton 
                            label="Syntax" 
                            active={activeSection === 'syntax'} 
                            completed={readSections.includes('syntax')}
                            onClick={() => handleSectionChange('syntax')} 
                            icon={Code2}
                        />
                        <SectionButton 
                            label="Common Errors" 
                            active={activeSection === 'errors'} 
                            completed={readSections.includes('errors')}
                            onClick={() => handleSectionChange('errors')} 
                            icon={AlertCircle}
                        />
                    </div>
                    
                    <div className="mt-auto p-6 border-t border-white/10">
                         <button 
                            onClick={onNext}
                            disabled={!canComplete}
                            className={cn(
                                "w-full py-4 text-sm uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 rounded-sm border",
                                canComplete 
                                    ? "bg-indigo-600 text-white border-indigo-500 hover:bg-indigo-500" 
                                    : "bg-slate-800 text-slate-500 border-white/5 cursor-not-allowed"
                            )}
                        >
                            {canComplete ? "Proceed" : "Read All"}
                            {canComplete && <ChevronRight className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-8 md:p-12 overflow-y-auto relative custom-scrollbar bg-slate-950/30">
                     <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSection}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-8 max-w-3xl"
                        >
                            {activeSection === 'concept' && conceptData && (
                                <>
                                    <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                                        {conceptData.title[locale] || "Core Concept"}
                                    </h2>
                                    <div className="prose prose-invert prose-lg text-slate-300 font-light leading-relaxed">
                                        {conceptData.text[locale]}
                                    </div>
                                    <div className="p-8 bg-slate-900 border border-white/5 mt-8">
                                        <div className="text-xs uppercase tracking-widest text-indigo-400 mb-4">Visualization</div>
                                        {/* Simple visualization placeholder or re-use existing logic */}
                                        <div className="flex items-center justify-center gap-8 opacity-80">
                                            <div className="w-20 h-20 border border-slate-700 flex items-center justify-center bg-black">
                                                <span className="font-mono text-2xl text-slate-500">?</span>
                                            </div>
                                            <MoveRight className="w-8 h-8 text-slate-600" />
                                            <div className="w-24 h-24 border-2 border-indigo-500 flex flex-col items-center justify-center bg-indigo-900/10 relative">
                                                <div className="absolute -top-3 bg-indigo-500 text-white text-[10px] px-2 py-0.5 font-bold uppercase">Variable</div>
                                                <span className="font-mono text-3xl text-indigo-400">5</span>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeSection === 'syntax' && syntaxData && (
                                <>
                                    <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                                        Syntax & Structure
                                    </h2>
                                    <div className="grid gap-6">
                                        <div className="bg-black/50 border-l-4 border-emerald-500 p-6 font-mono text-sm leading-8 text-emerald-300">
                                            <span className="text-slate-500"># Correct Assignment</span><br/>
                                            <span className="text-purple-400">player_score</span> <span className="text-white">=</span> <span className="text-orange-400">0</span>
                                        </div>
                                        
                                        <div className="bg-slate-900 p-6 border border-white/10">
                                            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-widest">Key Anatomy</h4>
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="font-mono text-purple-400 bg-purple-900/20 px-2 py-1">variable_name</div>
                                                    <div className="text-sm text-slate-400">The label for the box</div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="font-mono text-white">=</div>
                                                    <div className="text-sm text-slate-400">The assignment operator</div>
                                                </div>
                                                 <div className="flex items-center gap-4">
                                                    <div className="font-mono text-orange-400 bg-orange-900/20 px-2 py-1">value</div>
                                                    <div className="text-sm text-slate-400">The data being stored</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {activeSection === 'errors' && errorsData && (
                                <>
                                    <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                                        Common Pitfalls
                                    </h2>
                                    <div className="bg-red-950/20 border border-red-500/20 p-8">
                                        <div className="flex items-start gap-4 mb-6">
                                            <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                                            <div>
                                                <h3 className="text-xl font-bold text-red-400 mb-2">
                                                    {errorsData.title[locale] || "Type Mismatch"}
                                                </h3>
                                                <p className="text-red-200/80 leading-relaxed">
                                                    {errorsData.text?.[locale] || "Be careful when mixing data types. Python is strict about adding numbers to text."}
                                                </p>
                                            </div>
                                        </div>
                                        
                                        <div className="bg-black p-4 font-mono text-sm border border-red-900/30">
                                            <div className="flex justify-between text-xs uppercase text-slate-600 mb-2 border-b border-white/5 pb-2">
                                                <span>Console Output</span>
                                                <span className="text-red-500">ERROR</span>
                                            </div>
                                            <span className="text-red-400">TypeError: can only concatenate str (not &quot;int&quot;) to str</span>
                                        </div>
                                    </div>
                                </>
                            )}

                            {!activeSection && <div className="text-slate-500">Select a section from the manual.</div>}
                        </motion.div>
                     </AnimatePresence>
                </div>
             </motion.div>
        </div>
    );
}

function SectionButton({ label, active, completed, onClick, icon: Icon }: { label: string, active: boolean, completed: boolean, onClick: () => void, icon: any }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full text-left px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-between border-l-2",
                active 
                    ? "bg-indigo-600/10 border-indigo-500 text-white" 
                    : "border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/5"
            )}
        >
            <div className="flex items-center gap-3">
                <Icon className={cn("w-4 h-4", active ? "text-indigo-400" : "text-slate-600")} />
                <span>{label}</span>
            </div>
            {completed && !active && <CheckCircle2 className="w-4 h-4 text-emerald-500/50" />}
        </button>
    );
}

// LogicLabStage Component - HARD EDGE & SECURITY HARDENED

interface LogicItem {
    id: string;
    type: string;
    value: string | number | boolean;
}

interface LogicLabel {
    id: string;
    name: string;
    acceptedType: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function LogicLabStage({ content, onNext, locale }: { content: any, onNext: (data: any) => void, locale: string }) {
  const tChallenge = content.challenge[locale] || content.challenge['en'];
  const [items, setItems] = useState<LogicItem[]>(content.items || []);
  const [filledSlots, setFilledSlots] = useState<Record<string, LogicItem>>({});
  const [error, setError] = useState<string | null>(null);

  // Refs for checking drop targets
  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo, item: LogicItem) => {
    // Simple collision detection
    const dropPoint = { x: info.point.x, y: info.point.y };
    let droppedInSlotId: string | null = null;

    Object.entries(slotRefs.current).forEach(([slotId, element]) => {
        if (!element) return;
        const rect = element.getBoundingClientRect();
        if (dropPoint.x >= rect.left && dropPoint.x <= rect.right && dropPoint.y >= rect.top && dropPoint.y <= rect.bottom) {
            droppedInSlotId = slotId;
        }
    });

    if (droppedInSlotId) {
        // High-Fidelity Validation
        // Check if types match
        const slot = content.labels?.find((l: LogicLabel) => l.id === droppedInSlotId);
        if (slot) {
             // SECURITY: Strict Type Checking
            if (slot.acceptedType !== item.type) {
                setError(`Security Alert: Expected ${slot.acceptedType.toUpperCase()} but got ${item.type.toUpperCase()}`);
                // Auto-clear error after 3 seconds
                setTimeout(() => setError(null), 3000);
                return;
            }
            
            // SECURITY: Deep Value Warning (Anti-Injection)
            const actualType = typeof item.value;
            const expectedActualType = slot.acceptedType === 'integer' ? 'number' : slot.acceptedType;
            if (slot.acceptedType !== 'string' && actualType !== expectedActualType) { // Strings can be anything technically but logic types must match
                 setError(`CRITICAL: Data corruption detected. Value type mismatch.`);
                 setTimeout(() => setError(null), 3000);
                 return;
            }
        }

        setFilledSlots(prev => ({ ...prev, [droppedInSlotId as string]: item }));
        setItems(prev => prev.filter(i => i.id !== item.id));
        setError(null);
    }
  };

  const handleExecute = () => {
    // Compiler Validation Logic!
    const slots = content.labels as LogicLabel[];
    let validationError = null;

    for (const slot of slots) {
      const item = filledSlots[slot.id];
      if (!item) {
        validationError = `Missing data for ${slot.name}!`;
        break;
      }
      if (item.type !== slot.acceptedType) {
        validationError = `Type Error: '${slot.name}' expects ${slot.acceptedType}, but got ${item.type} (${item.value}).`;
        break;
      }
    }

    if (validationError) {
      setError(validationError);
    } else {
      // SUCCESS
      onNext(filledSlots);
    }
  };

  const allFilled = content.labels.length === Object.keys(filledSlots).length;

  // Derive preview data from slots (specific to Identity mission for now, but generic enough)
  const pilotName = filledSlots['l1']?.value || "Unknown";
  const powerLevel = filledSlots['l2']?.value || 0;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const sysStatus = filledSlots['l3']?.value;

  return (
    <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="h-full flex flex-col md:flex-row bg-slate-950 relative overflow-hidden"
    >
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-size-[40px_40px]" />

        {/* Left Panel: Logic Workspace */}
        <div className="flex-1 flex flex-col p-10 relative z-10 border-r border-white/5">
            <div className="mb-8">
                <span className="text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2 block">Phase 2: Logic Link</span>
                <h2 className="text-3xl font-bold text-white max-w-xl">{tChallenge}</h2>
                <div className="h-1 w-20 bg-cyan-500 mt-4" />
            </div>
            
            <div className="flex-1 flex flex-col gap-8">
                {/* Data Pool Area - SQUARED */}
                <div className="bg-slate-900/50 border border-white/5 p-8 min-h-48 relative z-30 pointer-events-auto">
                    <div className="text-xs uppercase text-slate-500 tracking-widest mb-4 flex justify-between">
                        <span>Data Pool</span>
                        <span className="text-slate-600">Drag to Assign</span>
                    </div>
                    <div className="flex flex-wrap gap-4 relative z-30">
                        <AnimatePresence>
                        {items.map((item) => (
                            <motion.div 
                                key={item.id}
                                layoutId={item.id}
                                drag
                                dragSnapToOrigin
                                onDragStart={() => setError(null)}
                                onDragEnd={(e, info) => handleDragEnd(e, info, item)}
                                whileDrag={{ scale: 1.15, zIndex: 200, cursor: "grabbing", rotate: 3 }}
                                whileHover={{ scale: 1.08, cursor: "grab" }}
                                className={cn(
                                    "px-8 py-4 border-2 font-mono font-bold text-lg shadow-lg relative z-30 cursor-grab rounded-sm pointer-events-auto touch-none",
                                    item.type === 'string' ? "bg-purple-900/20 border-purple-500/30 text-purple-300" : 
                                    item.type === 'integer' ? "bg-green-900/20 border-green-500/30 text-green-300" :
                                    "bg-cyan-900/20 border-cyan-500/30 text-cyan-300"
                                )}
                            >
                                {typeof item.value === 'string' ? `"${item.value}"` : item.value.toString()}
                            </motion.div>
                        ))}
                        </AnimatePresence>
                        {items.length === 0 && (
                            <div className="w-full h-full flex items-center justify-center italic text-slate-600 font-mono text-sm">
                                All variables assigned
                            </div>
                        )}
                    </div>
                </div>

                {/* Variable Slots Area */}
                <div className="space-y-4 relative z-20">
                    <div className="text-xs uppercase text-slate-500 tracking-widest pl-2">System Variables</div>
                    <div className="grid gap-4">
                    {content.labels?.map((label: LogicLabel) => {
                        const filledItem = filledSlots[label.id];
                        return (
                            <motion.div 
                                key={label.id} 
                                ref={(el) => { slotRefs.current[label.id] = el; }}
                                animate={filledItem ? {
                                  borderColor: [
                                    "rgba(6, 182, 212, 0.5)",
                                    "rgba(6, 182, 212, 0.9)",
                                    "rgba(6, 182, 212, 0.5)"
                                  ]
                                } : {}}
                                transition={{ duration: 0.6, ease: "easeInOut" }}
                                className={cn(
                                    "relative h-24 border-2 transition-all flex items-center px-6 overflow-hidden rounded-sm",
                                    filledItem ? "bg-slate-900/80 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.1)]" : "bg-slate-900/30 border-white/5 border-dashed"
                                )}
                                onClick={() => {
                                    if (filledItem) {
                                        setFilledSlots(prev => {
                                            const next = { ...prev };
                                            delete next[label.id];
                                            return next;
                                        });
                                        setItems(prev => [...prev, filledItem]);
                                        setError(null);
                                    }
                                }}
                            >
                                <div className="flex-1">
                                     <span className="font-mono text-xs uppercase text-cyan-500 block mb-1">{label.name}</span>
                                     {/* Placeholder line if empty */}
                                     {!filledItem && <div className="h-1 w-full max-w-50 bg-slate-800" />}
                                     
                                     {filledItem && (
                                         <motion.div 
                                            layoutId={filledItem.id}
                                            initial={{ scale: 0.8, opacity: 0, x: -20 }}
                                            animate={{ 
                                              scale: 1.05, 
                                              opacity: 1, 
                                              x: 0
                                            }}
                                            transition={{ 
                                              type: "spring", 
                                              stiffness: 300, 
                                              damping: 25,
                                              delay: 0.05
                                            }}
                                            className={cn(
                                                "font-bold font-mono text-xl drop-shadow-[0_0_12px_currentColor]",
                                                filledItem.type === 'string' ? "text-purple-300" :
                                                filledItem.type === 'integer' ? "text-green-300" : "text-cyan-300"
                                            )}
                                        >
                                            {typeof filledItem.value === 'string' ? `"${filledItem.value}"` : filledItem.value.toString()}
                                        </motion.div>
                                     )}
                                </div>

                                {/* Status Indicator */}
                                <div className={cn(
                                    "w-3 h-3 rounded-none border shadow-[0_0_10px_currentColor]",
                                    filledItem ? "bg-emerald-500 border-emerald-400 text-emerald-500" : "bg-slate-800 border-slate-600 text-slate-800"
                                )} />
                            </motion.div>
                        );
                    })}
                    </div>
                </div>
            </div>

            {/* AI Helper - Left Panel */}
            <AIHelperButton 
              missionUrl={typeof window !== 'undefined' ? window.location.href : ''}
              onHintReceived={(hint) => console.log('AI Hint:', hint)}
            />

            {/* Error Display Only */}
            <div className="mt-8">
                <AnimatePresence>
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ 
                                opacity: 1, 
                                x: 0,
                                rotate: [0, -2, 2, -2, 2, 0]
                            }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ 
                                rotate: { duration: 0.5, times: [0, 0.2, 0.4, 0.6, 0.8, 1] }
                            }}
                            className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 text-sm flex items-center gap-2 rounded-sm"
                        >
                            <AlertCircle className="w-4 h-4" /> {error}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>

        {/* Right Panel: Live Preview - SQUARED */}
        <div className="w-87.5 bg-slate-900 border-l border-white/5 relative flex flex-col items-center justify-center p-8">
             <div className="absolute top-6 right-6 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-sm bg-emerald-500 animate-pulse" />
                 <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Live Preview</span>
             </div>

             {/* The Preview Card */}
             <div className="w-full aspect-3/4 bg-slate-950 border border-white/10 p-6 relative overflow-hidden shadow-2xl rounded-sm">
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-size-[20px_20px]" />
                 
                 <div className="relative z-10 flex flex-col h-full items-center text-center">
                      <div className="w-full flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                          <span className="text-[10px] text-slate-500 font-mono">ID_CARD_V1</span>
                          <span className="text-[10px] text-emerald-500 font-mono flex items-center gap-1">
                              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-sm" /> ONLINE
                          </span>
                      </div>

                      <div className="w-32 h-32 border-2 border-indigo-500/50 p-1 mb-6 relative group rounded-sm">
                            <div className="absolute inset-0 bg-indigo-500/20 blur-xl group-hover:blur-2xl transition-all" />
                            <div className="w-full h-full bg-slate-900 flex items-center justify-center relative z-10 overflow-hidden rounded-sm">
                                <UserCircle className="w-20 h-20 text-indigo-400" />
                            </div>
                      </div>

                      <div className="mt-2">
                          <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">Pilot Name</div>
                          <h3 className="text-2xl font-bold text-white transition-all duration-300">
                             {pilotName}
                          </h3>
                      </div>

                      <div className="mt-auto w-full grid grid-cols-2 gap-4">
                          <div className="bg-slate-900/50 p-3 border border-white/5 rounded-sm">
                              <div className="text-[10px] uppercase text-slate-500 mb-1">Power</div>
                              <div className="text-xl font-mono text-orange-400">⚡ {powerLevel}</div>
                          </div>
                          <div className="bg-slate-900/50 p-3 border border-white/5 rounded-sm">
                              <div className="text-[10px] uppercase text-slate-500 mb-1">Status</div>
                              <div className="text-xl font-mono text-emerald-400">
                                   {filledSlots['l3']?.value ? "OK" : "---"}
                              </div>
                          </div>
                      </div>
                 </div>
             </div>

             {/* Fill All Slots Button - Relocated to Sidebar */}
             <button 
                onClick={handleExecute}
                className={cn(
                    "w-full py-6 font-black transition-all flex items-center justify-center gap-3 shadow-2xl rounded-sm uppercase tracking-widest text-base mt-6 border-2",
                    allFilled 
                        ? "bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-500/30 border-indigo-400/50 hover:border-indigo-300 hover:scale-[1.02]" 
                        : "bg-slate-800 text-slate-500 cursor-not-allowed border-slate-700"
                )}
                disabled={!allFilled}
             >
                {allFilled ? (
                    <>
                        <CheckCircle2 className="w-6 h-6" />
                        Verify & Deploy
                    </>
                ) : (
                    "Fill All Slots"
                )}
             </button>
        </div>
    </motion.div>
  );
}

// AI Helper Component with Daily Limit
function AIHelperButton({ missionUrl, onHintReceived }: { missionUrl: string; onHintReceived: (hint: string) => void }) {
  const [isLoading, setIsLoading] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const [hint, setHint] = useState<string | null>(null);

  // Load usage count on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(AI_USAGE_KEY);
      if (saved) {
        try {
          const data = JSON.parse(saved);
          const today = new Date().toDateString();
          if (data.date === today) {
            setUsageCount(data.count);
          } else {
            // Reset for new day
            localStorage.setItem(AI_USAGE_KEY, JSON.stringify({ date: today, count: 0 }));
          }
        } catch {
          localStorage.setItem(AI_USAGE_KEY, JSON.stringify({ date: new Date().toDateString(), count: 0 }));
        }
      }
    }
  }, []);

  const handleAIHelp = async () => {
    if (usageCount >= MAX_AI_USES_PER_DAY) {
      setHint("Daily limit reached (3/3). Try again tomorrow!");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ missionUrl })
      });

      const data = await response.json();
      const hintText = data.hint || "Try matching the data types correctly!";
      setHint(hintText);
      onHintReceived(hintText);

      // Increment usage
      const newCount = usageCount + 1;
      setUsageCount(newCount);
      const today = new Date().toDateString();
      localStorage.setItem(AI_USAGE_KEY, JSON.stringify({ date: today, count: newCount }));
    } catch (error) {
      console.error('AI hint error:', error);
      setHint("Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const remainingUses = MAX_AI_USES_PER_DAY - usageCount;

  return (
    <div className="mt-6 w-full space-y-3">
      <button
        onClick={handleAIHelp}
        disabled={isLoading || usageCount >= MAX_AI_USES_PER_DAY}
        className={cn(
          "w-full py-3 px-4 rounded-sm border-2 font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2",
          usageCount >= MAX_AI_USES_PER_DAY
            ? "bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed"
            : "bg-indigo-600/20 border-indigo-500/50 text-indigo-300 hover:bg-indigo-600/30 hover:border-indigo-400"
        )}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            AI Hint ({remainingUses}/3)
          </>
        )}
      </button>

      <AnimatePresence>
        {hint && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-indigo-900/30 border border-indigo-500/30 rounded-sm p-3 text-xs text-indigo-200"
          >
            {hint}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ProjectStage Component - HARD EDGE & TERMINAL AESTHETIC
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ProjectStage({ content, onFinish, locale, data }: { content: any, onFinish: () => void, locale: string, data?: any }) {
    const tTitle = content.title[locale] || content.title['en'];
    const [isExporting, setIsExporting] = useState(false);

    const handleDeploy = () => {
        setIsExporting(true);
        setTimeout(() => {
            onFinish();
        }, 2000);
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full flex flex-col md:flex-row overflow-hidden bg-black"
        >
            {/* Terminal Side - Padded & Squared */}
            <div className="flex-1 flex flex-col border-r border-white/10 relative order-2 md:order-1">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-size-[20px_20px]" />
                
                <div className="p-8 border-b border-white/10 z-10 bg-black/80 backdrop-blur-md flex justify-between items-center">
                    <div>
                        <span className="text-emerald-500 font-mono text-xs uppercase tracking-widest block mb-1">Secure Terminal // {content.outputTemplate?.toUpperCase()}</span>
                        <h2 className="text-xl font-bold text-white">{tTitle}</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-sm bg-emerald-500 animate-pulse" />
                        <span className="text-emerald-500 text-xs font-mono">ONLINE</span>
                    </div>
                </div>
                
                <div className="flex-1 p-10 font-mono text-sm relative z-10 overflow-y-auto">
                    <div className="text-slate-500 mb-6"># System: Initializing Identity Protocol...</div>
                    <div className="space-y-4">
                        <div className="flex gap-4 items-center opacity-50">
                            <span className="text-slate-600">01</span>
                            <span className="text-purple-400">citizen_id</span>
                            <span className="text-white">=</span>
                            <span className="text-slate-500">...</span>
                        </div>
                        <div className="flex gap-4 items-center">
                            <span className="text-slate-600">02</span>
                            <span className="text-purple-400">codename</span>
                            <span className="text-white">=</span>
                            <span className="text-emerald-400">&quot;Specter&quot;</span>
                            <span className="ml-4 text-slate-500 italic">{/* // Type your name */}</span>
                        </div>
                        <div className="flex gap-4 items-center">
                            <span className="text-slate-600">03</span>
                            <span className="text-purple-400">security_level</span>
                            <span className="text-white">=</span>
                            <span className="text-orange-400">5</span>
                        </div>
                        <div className="flex gap-4 items-center mt-6">
                            <span className="text-slate-600">04</span>
                            <span className="text-yellow-400">print</span>
                            <span className="text-white">(</span>
                            <span className="text-emerald-400">&quot;Identity Confirmed.&quot;</span>
                            <span className="text-white">)</span>
                        </div>
                        
                        {/* Blinking Cursor */}
                        <div className="h-4 w-2 bg-emerald-500 animate-pulse mt-2" />
                    </div>
                </div>

                <div className="p-8 border-t border-white/10 bg-black z-10">
                    <button 
                        onClick={handleDeploy}
                        disabled={isExporting}
                        className="w-full py-4 bg-emerald-900/30 border border-emerald-500/50 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 rounded-sm font-mono uppercase tracking-widest transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                        {isExporting ? <span className="animate-pulse">Exporting to Database...</span> : "[ Upload_Identity ]"}
                    </button>
                </div>
            </div>

            {/* Holographic Output Side */}
            <div className="w-full md:w-112.5 bg-slate-950 p-12 flex flex-col items-center justify-center relative overflow-hidden order-1 md:order-2">
                {/* Hologram Effect Background */}
                <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-emerald-500/10 to-transparent pointer-events-none" />

                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="relative z-10 w-full aspect-3/4 border-2 border-emerald-500/30 rounded-sm p-6 flex flex-col items-center bg-slate-900/80 backdrop-blur-sm shadow-[0_0_50px_rgba(16,185,129,0.1)]"
                >
                     {/* Scanline */}
                     <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(16,185,129,0.05)_50%)] bg-size-[100%_4px] pointer-events-none" />

                    <div className="absolute top-4 right-4 animate-pulse">
                        <Fingerprint className="w-8 h-8 text-emerald-500/50" />
                    </div>

                    <div className="w-32 h-32 rounded-sm border-2 border-emerald-500 p-1 mb-8 shadow-[0_0_30px_rgba(16,185,129,0.3)] bg-slate-900">
                        <div className="w-full h-full rounded-sm bg-emerald-900/50 flex items-center justify-center overflow-hidden">
                             <UserCircle className="w-24 h-24 text-emerald-400" />
                        </div>
                    </div>
                    
                    <div className="text-center w-full space-y-6">
                        <div>
                            <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-2">Codename</div>
                            <div className="text-3xl font-black text-white tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">SPECTER</div>
                        </div>
                        
                        <div>
                            <div className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-2">Clearance</div>
                            <div className="text-xl font-mono text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.5)]">LEVEL 5 ACCESS</div>
                        </div>

                         <div className="mt-auto w-full border-t border-emerald-500/20 pt-6">
                            <div className="flex justify-between items-center text-xs font-mono text-emerald-500/70">
                                <span>ID: #882-991</span>
                                <span>VALID</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Save Success Animation */}
                <AnimatePresence>
                {isExporting && (
                    <motion.div 
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bottom-10 px-6 py-3 bg-emerald-500 text-black font-bold rounded-sm flex items-center gap-2 shadow-[0_0_30px_rgba(16,185,129,0.5)] z-20"
                    >
                        <Save className="w-4 h-4" />
                        Saving to Achievements...
                    </motion.div>
                )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

