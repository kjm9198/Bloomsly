"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Database } from "lucide-react";
import { cn } from "@/lib/utils";

interface MagicFilingCabinetProps {
  onComplete?: () => void;
}

export function MagicFilingCabinet({ onComplete }: MagicFilingCabinetProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-8 items-center justify-center p-6 bg-slate-900/50 rounded-xl border border-white/10 relative overflow-hidden">
      
      {/* The Filing Cabinet */}
      <div className="relative group">
        <div className="w-48 h-64 bg-slate-800 rounded-lg border-2 border-slate-600 flex flex-col shadow-2xl relative z-10">
            {/* Drawers */}
            {[1, 2, 3].map((i) => (
                <div key={i} className="flex-1 border-b border-slate-700 p-4 flex items-center justify-center bg-slate-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    <div className="w-16 h-3 bg-slate-900 rounded-sm shadow-sm opacity-50" />
                </div>
            ))}
             <div className="absolute top-0 right-0 p-2">
                 <Database className="w-5 h-5 text-slate-500" />
             </div>
        </div>
        
        {/* Label */}
        <div className="absolute -bottom-8 left-0 right-0 text-center font-mono text-sm text-slate-500">
            database: &quot;users&quot;
        </div>

        {/* Revealed Data Projection */}
        <AnimatePresence>
            {isRevealed && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8, x: -50 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    className="absolute left-56 top-0 w-64 bg-slate-950 border border-indigo-500/50 rounded-lg overflow-hidden shadow-2xl z-20"
                >
                    <div className="bg-indigo-500/10 p-2 border-b border-indigo-500/20 flex justify-between items-center">
                        <span className="text-xs font-bold text-indigo-400">TABLE: USERS</span>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-red-500/50" />
                            <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                            <div className="w-2 h-2 rounded-full bg-green-500/50" />
                        </div>
                    </div>
                    <table className="w-full text-xs text-left">
                        <thead className="bg-slate-900 text-slate-400">
                            <tr>
                                <th className="p-2">ID</th>
                                <th className="p-2">Name</th>
                                <th className="p-2">Role</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-300">
                            <tr className="border-b border-white/5 bg-white/5">
                                <td className="p-2 font-mono text-indigo-400">1</td>
                                <td className="p-2">Alex</td>
                                <td className="p-2">Admin</td>
                            </tr>
                            <tr className="border-b border-white/5">
                                <td className="p-2 font-mono text-indigo-400">2</td>
                                <td className="p-2">Sam</td>
                                <td className="p-2">User</td>
                            </tr>
                            <tr className="border-b border-white/5 bg-white/5">
                                <td className="p-2 font-mono text-indigo-400">3</td>
                                <td className="p-2">Kai</td>
                                <td className="p-2">Dev</td>
                            </tr>
                        </tbody>
                    </table>
                </motion.div>
            )}
        </AnimatePresence>
      </div>

      {/* The Magic Lens (Draggable) */}
      <div className="relative z-30">
          <motion.div
            drag
            dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
            dragSnapToOrigin
            whileDrag={{ scale: 1.1, cursor: "grabbing" }}
            onDragEnd={(e, info) => {
                // Check if dragged near the cabinet (simplified check: left movement)
                if (info.offset.x < -50) {
                    setIsRevealed(true);
                    onComplete?.();
                } else {
                    setIsRevealed(false);
                }
            }}
            className={cn(
                "w-24 h-24 rounded-full bg-indigo-500/20 backdrop-blur-sm border-4 border-indigo-400 flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.3)] cursor-grab group",
                isRevealed && "bg-emerald-500/20 border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
            )}
          >
              <Search className={cn(
                  "w-10 h-10 text-indigo-200 transition-colors",
                  isRevealed && "text-emerald-200"
                )} 
              />
              
              {/* Handle */}
              <div className="absolute -bottom-10 right-0 w-4 h-16 bg-slate-700 rounded-full border border-slate-500 transform -rotate-45" />

              {!isRevealed && (
                  <div className="absolute -bottom-20 whitespace-nowrap bg-slate-900 text-slate-300 text-xs px-2 py-1 rounded border border-white/10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                      Drag me to the DB!
                  </div>
              )}
          </motion.div>
      </div>

      {/* SQL Console Output */}
      <div className="absolute top-4 right-4 max-w-[200px]">
         <AnimatePresence>
            {isRevealed && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-black/80 rounded-lg p-3 border border-emerald-500/30 shadow-lg"
                >
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] uppercase font-bold text-emerald-500">Query Success</span>
                    </div>
                    <code className="text-xs font-mono text-emerald-300">
                        SELECT * FROM users
                    </code>
                </motion.div>
            )}
         </AnimatePresence>
      </div>

    </div>
  );
}
