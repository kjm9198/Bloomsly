"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Search } from "lucide-react"; // Placeholders for badges
import { useI18n } from "@/providers/i18n-provider";
import { cn } from "@/lib/utils";
import confetti from 'canvas-confetti';
import { useEffect } from "react";

export interface CareerCelebrationProps {
  isOpen: boolean;
  onClose: () => void;
  track: "python" | "sql";
  aiExplanation: string;
}

export function CareerCelebration({ isOpen, onClose, track, aiExplanation }: CareerCelebrationProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (isOpen) {
      // Trigger confetti from corners
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.8 },
          colors: track === 'python' ? ['#6366f1', '#a855f7'] : ['#10b981', '#06b6d4']
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.8 },
          colors: track === 'python' ? ['#6366f1', '#a855f7'] : ['#10b981', '#06b6d4']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isOpen, track]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-xl p-4"
      >
        <motion.div 
          initial={{ scale: 0.8, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 20 }}
          className={cn(
            "relative w-full max-w-lg rounded-3xl p-8 border text-center overflow-hidden",
            "bg-gradient-to-b from-slate-900 to-slate-950",
            track === 'python' ? "border-indigo-500/30 shadow-[0_0_50px_rgba(99,102,241,0.2)]" : "border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.2)]"
          )}
        >
            {/* Background Effects */}
            <div className={cn("absolute inset-0 opacity-20 bg-[url('/grid.svg')] bg-center")} />
            <div className={cn("absolute -top-20 -left-20 w-40 h-40 blur-3xl rounded-full opacity-30", track === 'python' ? "bg-indigo-500" : "bg-emerald-500")} />
            
            {/* Badge Icon */}
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
              className="relative z-10 w-32 h-32 mx-auto mb-6 flex items-center justify-center"
            >
               <div className={cn("absolute inset-0 blur-2xl opacity-50 rounded-full", track === 'python' ? "bg-indigo-400" : "bg-emerald-400")} />
               {track === 'python' ? (
                   <Rocket className="w-24 h-24 text-indigo-300 drop-shadow-[0_0_15px_rgba(165,180,252,0.8)]" />
               ) : (
                   <Search className="w-24 h-24 text-emerald-300 drop-shadow-[0_0_15px_rgba(110,231,183,0.8)]" />
               )}
            </motion.div>

            {/* Titles */}
            <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="relative z-10 text-3xl font-bold text-white mb-2 tracking-tight"
            >
                {t.missions.career.unlock}
            </motion.h2>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className={cn(
                    "relative z-10 inline-block px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-6 border",
                    track === 'python' ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-300" : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                )}
            >
                {track === 'python' ? t.missions.career.pythonBadge : t.missions.career.sqlBadge}
            </motion.div>

            {/* AI Explanation Content */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="relative z-10 bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 text-left"
            >
                <p className="text-slate-300 leading-relaxed font-medium">
                    {aiExplanation}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 font-mono uppercase">
                     <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                     Analysis by Sprout-E AI
                </div>
            </motion.div>

            {/* Continue Button */}
            <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                onClick={onClose}
                className={cn(
                    "relative z-10 w-full py-4 rounded-xl font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]",
                    track === 'python' ? "bg-indigo-600 hover:bg-indigo-500" : "bg-emerald-600 hover:bg-emerald-500"
                )}
            >
                {t.missions.career.continue}
            </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
