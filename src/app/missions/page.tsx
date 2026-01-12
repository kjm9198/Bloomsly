"use client";

import { useState, useEffect } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { FRIENDLY_MISSIONS, MissionIntel, getMissionWithIntel } from "@/data/friendly-missions";
import { MissionCard } from "@/components/missions/mission-card";
import { LogicMap } from "@/components/missions/logic-map";
import { DataVisualizer } from "@/components/missions/data-visualizer";
import { SproutBot } from "@/components/missions/interactive/sprout-bot";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft,
  Sparkles,
  Database,
  Terminal,
  Search
} from "lucide-react";
import confetti from 'canvas-confetti';
import { useI18n } from "@/providers/i18n-provider";

const PROGRESS_KEY = "sproutly-game-progress";

interface IntelProgress {
  readMissions: string[];
  lastIntelViewed: string | null;
}

export default function MissionsPage() {
  const { t, locale } = useI18n();
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<"python" | "sql" | null>(null);
  const [viewState, setViewState] = useState<"tracks" | "directory" | "briefing">("tracks");
  const [intelProgress, setIntelProgress] = useState<IntelProgress>({
    readMissions: [],
    lastIntelViewed: null
  });

  // Load progress
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.intel) {
            // eslint-disable-next-line
            setIntelProgress(parsed.intel);
          }
        } catch (e) {
          console.error("Failed to load mission progress", e);
        }
      }
    }
  }, []);

  const saveProgress = (newProgress: IntelProgress) => {
    setIntelProgress(newProgress);
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      let fullProgress = saved ? JSON.parse(saved) : {};
      fullProgress = { ...fullProgress, intel: newProgress };
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(fullProgress));
    }
  };

  const selectedMission = selectedMissionId ? getMissionWithIntel(selectedMissionId, locale) : null;
  
  const filteredMissions = FRIENDLY_MISSIONS.filter(m => {
    if (selectedTrack === 'python') return m.trackId === 'python' || !m.trackId;
    if (selectedTrack === 'sql') return m.trackId === 'sql';
    return false;
  }).map(m => {
    const intel = getMissionWithIntel(m.id, locale);
    if (!intel) return null;
    return {
      ...intel,
      briefing: intel.description, // Map description to briefing for UI
    };
  }).filter((m): m is NonNullable<typeof m> => !!m);

  const handleSelectTrack = (track: "python" | "sql") => {
    setSelectedTrack(track);
    setViewState("directory");
  };

  const handleBackToTracks = () => {
    setSelectedTrack(null);
    setViewState("tracks");
  };

  const handleSelectMission = (mission: MissionIntel) => {
    setSelectedMissionId(mission.id);
    setViewState("briefing");
    saveProgress({
      ...intelProgress,
      lastIntelViewed: mission.id
    });
  };

  const handleCompleteMission = () => {
    if (!selectedMissionId) return;

    // Trigger Celebration
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#a855f7', '#ec4899']
    });

    if (!intelProgress.readMissions.includes(selectedMissionId)) {
      saveProgress({
        ...intelProgress,
        readMissions: [...intelProgress.readMissions, selectedMissionId]
      });
    }
  };

  return (
    <AppShell bgClass="bg-slate-950">
      <div className="flex flex-col h-full overflow-hidden relative">
        <SproutBot message={selectedMission ? t.missions.welcome : t.missions.tracks.subtitle} missionId={selectedMissionId} />
        
        <AnimatePresence mode="wait">
          
          {/* VIEW 0: Track Selection (The Fork) */}
          {viewState === "tracks" && (
            <motion.div
              key="tracks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex-1 overflow-y-auto p-6 lg:p-10 flex flex-col items-center justify-center min-h-0"
            >
              <div className="text-center mb-12 max-w-2xl">
                <h1 className="text-4xl lg:text-6xl font-black text-white mb-4 tracking-tight">
                  {t.missions.tracks.title}
                </h1>
                <p className="text-slate-400 text-xl">
                  {t.missions.tracks.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
                {/* Python Track Card (World-Builder) */}
                <button
                  onClick={() => handleSelectTrack('python')}
                  className="group relative h-96 rounded-3xl bg-slate-900 border border-white/5 p-8 flex flex-col items-center text-center transition-all hover:scale-[1.02] hover:shadow-[0_0_80px_-20px_rgba(99,102,241,0.4)] cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-b from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="w-24 h-24 rounded-3xl bg-slate-950 border border-indigo-500/30 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-2xl relative z-10">
                    <Terminal className="w-10 h-10 text-indigo-400" />
                  </div>
                  
                  <h2 className="text-3xl font-bold text-white mb-4 tracking-tight group-hover:text-indigo-300 transition-colors relative z-10">
                    {t.missions.tracks.python.title}
                  </h2>
                  <p className="text-slate-400 text-lg leading-relaxed group-hover:text-slate-300 relative z-10 max-w-sm">
                    {t.missions.tracks.python.desc}
                  </p>
                  
                  {/* Career Intel Tooltip (Mockup) */}
                  <div className="mt-auto relative z-10 opacity-60 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-widest">
                       <Sparkles className="w-3 h-3" /> Career: AI, Gaming
                    </div>
                  </div>
                </button>

                {/* SQL Track Card (Architect) */}
                <button
                  onClick={() => handleSelectTrack('sql')}
                  className="group relative h-96 rounded-3xl bg-slate-900 border border-white/5 p-8 flex flex-col items-center text-center transition-all hover:scale-[1.02] hover:shadow-[0_0_80px_-20px_rgba(16,185,129,0.4)] cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-b from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="w-24 h-24 rounded-3xl bg-slate-950 border border-emerald-500/30 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-2xl relative z-10">
                    <Database className="w-10 h-10 text-emerald-400" />
                  </div>
                  
                  <h2 className="text-3xl font-bold text-white mb-4 tracking-tight group-hover:text-emerald-300 transition-colors relative z-10">
                    {t.missions.tracks.sql.title}
                  </h2>
                  <p className="text-slate-400 text-lg leading-relaxed group-hover:text-slate-300 relative z-10 max-w-sm">
                    {t.missions.tracks.sql.desc}
                  </p>

                   {/* Career Intel Tooltip (Mockup) */}
                   <div className="mt-auto relative z-10 opacity-60 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-1.5 flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-widest">
                       <Search className="w-3 h-3" /> Career: Big Data
                    </div>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* VIEW 1: Mission Directory */}
          {viewState === "directory" && (
            <motion.div 
              key="directory"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 overflow-y-auto p-6 lg:p-10"
            >
              <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <button 
                    onClick={handleBackToTracks}
                    className="flex items-center gap-2 text-slate-400 hover:text-white mb-2 transition-colors text-sm font-medium"
                  >
                    <ArrowLeft className="w-4 h-4" /> {t.missions.back}
                  </button>
                  <h1 className="text-4xl font-black text-white mb-2 flex items-center gap-3">
                    {selectedTrack === 'python' ? <Terminal className="w-10 h-10 text-indigo-500" /> : <Database className="w-10 h-10 text-emerald-500" />}
                    {selectedTrack === 'python' ? t.missions.tracks.python.title : t.missions.tracks.sql.title}
                  </h1>
                  <p className="text-slate-400 text-lg">
                    {t.missions.subtitle}
                  </p>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {filteredMissions.map((mission, idx) => (
                  <MissionCard
                    key={mission.id}
                    {...mission}
                    index={idx}
                    isCompleted={intelProgress.readMissions.includes(mission.id)}
                    onClick={() => handleSelectMission(mission)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* VIEW 2: Mission Briefing (The Friendly Interface) */}
          {viewState === "briefing" && selectedMission && (
            <motion.div 
              key="briefing"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex-1 flex flex-col overflow-hidden bg-slate-950"
            >
              {/* Header */}
              <div className="shrink-0 h-16 border-b border-white/10 flex items-center px-6 gap-4 bg-slate-900/50 backdrop-blur-md">
                <button 
                  onClick={() => setViewState("directory")}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                    {selectedMission.category === 'data' ? 'Data Science' : 'Core Concept'}
                  </span>
                  <h2 className="text-xl font-bold text-white">{selectedMission.title}</h2>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  {intelProgress.readMissions.includes(selectedMission.id) && (
                    <div className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> {t.missions.status.completed}
                    </div>
                  )}
                </div>
              </div>

              {/* Main Content Split */}
              <div className="flex-1 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row">
                
                {/* Left: Logic Map & Interactive Demo */}
                <div className="flex-1 p-6 lg:p-10 lg:border-r border-white/10 overflow-y-auto">
                  <div className="max-w-2xl mx-auto space-y-8">
                    
                    <section>
                      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-sm font-black">1</span>
                        {t.missions.status.briefing}
                      </h3>
                      <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-line">
                        {selectedMission.briefing}
                      </p>
                    </section>
                    
                    {selectedMission.visualLogic && (
                      <section>
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <span className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-sm font-black">2</span>
                          {t.missions.status.logicMap}
                        </h3>
                        <LogicMap 
                          nodes={selectedMission.visualLogic.nodes}
                          edges={selectedMission.visualLogic.edges}
                        />
                        <p className="text-sm text-slate-500 mt-2 text-center italic">
                          Hover over nodes to see how data flows!
                        </p>
                      </section>
                    )}

                    {selectedMission.liveDemo && (
                      <section>
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                          <span className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-sm font-black">3</span>
                          {t.missions.status.liveOutput}
                        </h3>
                        <div className="rounded-xl overflow-hidden border border-white/10 bg-black/40">
                          <DataVisualizer 
                            type={selectedMission.liveDemo.type}
                            data={selectedMission.liveDemo.initialData}
                            onComplete={handleCompleteMission}
                          />
                        </div>
                      </section>
                    )}
                    
                    <div className="pt-8 flex justify-center pb-20">
                      <button
                        onClick={handleCompleteMission}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
                      >
                       <Sparkles className="w-5 h-5" /> Mark Mission Complete
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </AppShell>
  );
}
