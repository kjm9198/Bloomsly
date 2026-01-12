"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Loader2, Sparkles, BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";

export function SproutBot({ message, missionId }: { message?: string, missionId?: string | null }) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);

  // Blinking effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 4000); // Blink every 4s
    return () => clearInterval(blinkInterval);
  }, []);

  // Sync prop message to local tip state initially
  useEffect(() => {
    if (message) setTip(message);
  }, [message]);

  const handleRequestTip = async () => {
    if (!missionId || isLoading || cooldown) return;

    setIsLoading(true);
    setTip("Analyzing context parameters...");
    
    try {
      const res = await fetch('/api/ai/sprout-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ missionId })
      });
      const data = await res.json();
      if (data.tip) {
        setTip(data.tip);
        // Cooldown for 30 seconds
        setCooldown(true);
        setTimeout(() => setCooldown(false), 30000);
      }
    } catch {
      setTip("Neural link unstable. Retrying handshake...");
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end pointer-events-none isolate">
      
      {/* Holographic Speech Interface */}
      <AnimatePresence mode="wait">
        {tip && (
            <motion.div
                key={tip}
                initial={{ opacity: 0, scale: 0.9, y: 10, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.9, y: 5, filter: "blur(10px)" }}
                className="pointer-events-auto mb-6 mr-4 relative max-w-[280px]"
            >
                <div className="absolute inset-0 bg-transparent blur-none" />
                <div className="relative bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl rounded-br-sm shadow-2xl text-slate-200 text-sm font-medium leading-relaxed tracking-wide">
                    {/* Header */}
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
                        <BrainCircuit className="w-3 h-3 text-indigo-400" />
                        <span className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/80 font-bold">System Msg</span>
                    </div>
                    {tip}
                     {/* Decorative Elements */}
                     <div className="absolute -left-[1px] top-4 w-[2px] h-8 bg-indigo-500/50" />
                     <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-indigo-400/30 rounded-tr-lg" />
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Sprout-E Unit 2.0 */}
      <div className="relative group w-20 h-20 flex items-center justify-center pointer-events-auto">
        
        {/* Interaction Trigger (Help Button) */}
        {missionId && (
            <motion.div className="absolute -top-4 -left-4 z-50">
                <motion.button
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleRequestTip}
                    disabled={isLoading || cooldown}
                    className={cn(
                        "w-10 h-10 flex items-center justify-center bg-slate-900 text-white rounded-full shadow-[0_0_20px_rgba(99,102,241,0.3)] border border-indigo-500/30 hover:border-indigo-400 transition-colors relative overflow-hidden group/btn",
                        isLoading && "border-indigo-400 animate-pulse"
                    )}
                >
                   {isLoading ? (
                       <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                   ) : (
                       <Sparkles className="w-4 h-4 text-indigo-400 group-hover/btn:text-white transition-colors" />
                   )}
                   
                   {/* Button Gradient */}
                   <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent" />
                </motion.button>
            </motion.div>
        )}

        <motion.div
            animate={{ 
                y: isLoading ? [0, -4, 0] : [0, -8, 0],
            }}
            transition={{
                duration: isLoading ? 0.3 : 4,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            className="relative cursor-pointer w-full h-full flex items-center justify-center"
        >
        
        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-indigo-500/20 blur-[40px] rounded-full group-hover:bg-indigo-500/30 transition-all duration-700" />
        
        {/* Chassis */}
        <div className="w-16 h-16 bg-slate-950 border border-indigo-500/30 rounded-2xl flex items-center justify-center relative shadow-2xl backdrop-blur-md overflow-hidden z-10 group-hover:border-indigo-500/50 transition-colors duration-500">
            
            {/* Holographic Scanline */}
            <motion.div 
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-[1px] bg-indigo-400/20 shadow-[0_0_10px_rgba(129,140,248,0.5)] z-20"
            />

            {/* Antenna System */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-[1px] h-3 bg-slate-500 group-hover:bg-indigo-400 transition-colors" />
                <motion.div 
                    animate={{ scale: isLoading ? [1, 1.5, 1] : 1 }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,1)]" 
                />
            </div>

            {/* Digital Face */}
            <div className="w-12 h-10 bg-black/60 rounded-lg flex items-center justify-center gap-2 border border-white/5 relative overflow-hidden">
                {/* Screen Glare */}
                <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-br from-white/5 to-transparent rotate-45" />

                {/* Left Eye */}
                <motion.div 
                    animate={{ 
                        scaleY: isBlinking ? 0.1 : 1,
                        height: isLoading ? '4px' : '14px' // Squint when thinking
                    }}
                    className="w-3 bg-indigo-400 rounded-full shadow-[0_0_10px_rgba(129,140,248,0.8)] relative" 
                >
                     <div className="absolute top-1 left-1 w-1 h-1 bg-white/50 rounded-full" />
                </motion.div>

                {/* Right Eye */}
                <motion.div 
                    animate={{ 
                        scaleY: isBlinking ? 0.1 : 1,
                        height: isLoading ? '4px' : '14px'
                    }}
                    className="w-3 bg-indigo-400 rounded-full shadow-[0_0_10px_rgba(129,140,248,0.8)] relative" 
                >
                    <div className="absolute top-1 left-1 w-1 h-1 bg-white/50 rounded-full" />
                </motion.div>
            </div>
        </div>
      </motion.div>
      </div>
    </div>
  );
}
