import React from "react";
import { Bot, Target, Sparkles } from "lucide-react";

const MissionHUD = () => {
  return (
    <div className="flex flex-col gap-6 p-4 bg-slate-950 text-blue-400 font-mono border border-blue-900/30 w-80">
      {/* SPROUT-E BOT UNIT */}
      <div className="relative p-3 border-l-2 border-blue-500 bg-blue-500/5 rounded-r-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-full animate-pulse">
            <Bot size={24} className="text-blue-300" />
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase">Sprout-E V1.0</h3>
            <p className="text-[10px] text-blue-500/70">"Ready for mission deployment, Cadet."</p>
          </div>
        </div>
        <div className="mt-2 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 w-[85%] shadow-[0_0_8px_#3b82f6]" />
        </div>
      </div>

      {/* THE GOAL (CYBER-TARGET) */}
      <div className="group relative flex items-center justify-between p-3 border border-emerald-900/50 bg-emerald-500/5 rounded-lg hover:bg-emerald-500/10 transition-all">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Target size={20} className="text-emerald-400" />
            <div className="absolute inset-0 scale-150 blur-sm bg-emerald-400/20 rounded-full animate-ping" />
          </div>
          <span className="text-xs uppercase font-semibold text-emerald-300">Objective: Sector Alpha</span>
        </div>
        <span className="text-[10px] bg-emerald-900/30 px-2 py-0.5 rounded text-emerald-400">10% SYNC</span>
      </div>

      {/* THE STARS (COLLECTIBLE NEURAL NODES) */}
      <div className="flex gap-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex-1 flex flex-col items-center p-2 border border-blue-900/20 bg-slate-900/50 rounded hover:border-blue-400/50 transition-colors cursor-help"
          >
            <Sparkles
              size={16}
              className={i <= 2 ? "text-yellow-400 drop-shadow-[0_0_5px_#facc15]" : "text-slate-700"}
            />
            <span className="text-[8px] mt-1 uppercase text-slate-500">Node {i}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MissionHUD;
