"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Loader2, Sparkles, BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";

const POSITION_KEY = "sproutbot-position";

export function SproutBot({
  message,
  missionId,
  context,
}: {
  message?: string;
  missionId?: string | null;
  context?: string;
}) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [showMessage, setShowMessage] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const constraintsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    // Load saved position from localStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(POSITION_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setPosition(parsed);
        } catch {
          // Use default position
        }
      }
    }
  }, []);

  // Save position on drag end
  const handleDragEnd = (_: unknown, info: { point: { x: number; y: number } }) => {
    const newPosition = { x: info.point.x, y: info.point.y };
    setPosition(newPosition);
    if (typeof window !== 'undefined') {
      localStorage.setItem(POSITION_KEY, JSON.stringify(newPosition));
    }
  };

  // Blinking effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 4000); // Blink every 4s
    return () => clearInterval(blinkInterval);
  }, []);

  // Sync prop message to local tip state initially - BUT DO NOT AUTO-SHOW
  useEffect(() => {
    if (message) {
        setTip(message);
        // setShowMessage(true); // User requires clicking to see content
    }
  }, [message]);

  const handleRequestTip = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent toggling message when clicking refresh
    if (!missionId || isLoading || cooldown) {
        // Just toggle visibility if no API call needed or cooling down
        setShowMessage(!showMessage);
        return;
    }

    setIsLoading(true);
    setTip("Thinking...");
    setShowMessage(true);
    
    try {
      const res = await fetch('/api/ai/sprout-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          missionId,
          context: context || `User is on mission ${missionId}. Provide a brief, encouraging hint.`,
          language: 'en'
        })
      });
      const data = await res.json();

      if (res.status === 401) {
        setTip("Please sign in to use Sprout-E.");
        return;
      }

      if (res.status === 429) {
        const limit = typeof data.limit === "number" ? data.limit : 3;
        setTip(`Daily limit reached (${limit}/${limit}). Try again tomorrow!`);
        return;
      }

      if (data.tip) {
        setTip(data.tip);
        // Cooldown for 15 seconds (reduced for free tier usage)
        setCooldown(true);
        setTimeout(() => setCooldown(false), 15000);
      }
    } catch {
      setTip("Connection unstable...");
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div ref={constraintsRef} className="fixed inset-0 pointer-events-none z-999">
      <div className="fixed bottom-8 right-8 flex flex-col items-end pointer-events-none">
      
      {/* Holographic Speech Interface */}
      <AnimatePresence mode="wait">
        {tip && showMessage && (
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
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5 justify-between">
                        <div className="flex items-center gap-2">
                             <BrainCircuit className="w-3 h-3 text-indigo-400" />
                             <span className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/80 font-bold">System Msg</span>
                        </div>
                        <button onClick={() => setShowMessage(false)} className="text-slate-500 hover:text-white transition-colors cursor-pointer">
                            <span className="sr-only">Close</span>
                             <span className="text-xs">×</span>
                        </button>
                    </div>
                    {tip}
                     {/* Decorative Elements */}
                     <div className="absolute -left-px top-4 w-0.5 h-8 bg-indigo-500/50" />
                     <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-indigo-400/30 rounded-tr-lg" />
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Sprout-E Unit 2.0 - DRAGGABLE */}
      <motion.div 
        drag
        dragMomentum={false}
        dragElastic={0.1}
        dragConstraints={constraintsRef}
        onDragEnd={handleDragEnd}
        className="relative group w-20 h-20 flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing"
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        onClick={() => setShowMessage(!showMessage)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        whileDrag={{ scale: 1.1, rotate: 5, cursor: "grabbing" }}
      >
      
        {/* AI Hint Badge - Floating Above Robot Head */}
        {missionId && (
                <motion.button
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    whileTap={{ scale: 0.85 }}
                    onClick={handleRequestTip}
                    disabled={isLoading || cooldown}
                    className={cn(
                        "absolute -top-2 -right-2 w-8 h-8 flex items-center justify-center bg-slate-900 text-white rounded-full shadow-[0_0_20px_rgba(99,102,241,0.6)] border-2 border-indigo-500/50 hover:border-indigo-400 transition-all overflow-hidden group/btn z-[1000]",
                        isLoading && "border-indigo-400 animate-pulse",
                        cooldown && "opacity-50 cursor-not-allowed"
                    )}
                >
                   {isLoading ? (
                       <Loader2 className="w-5 h-5 animate-spin text-indigo-400" />
                   ) : (
                       <Sparkles className="w-5 h-5 text-indigo-400 group-hover/btn:text-white transition-colors" />
                   )}
                   
                   {/* Button Gradient Shine */}
                   <div className="absolute inset-0 bg-linear-to-br from-indigo-500/20 to-transparent" />
                </motion.button>
        )}

        {/* Inner Body Wrapper for Jitter Animation */}
        <motion.div
            animate={{ 
                y: isLoading ? [0, -2, 0] : 0, 
            }}
            transition={{
                duration: isLoading ? 0.2 : 0,
                repeat: Infinity,
            }}
            className="relative w-full h-full flex items-center justify-center"
        >
        
        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700" />
        
        {/* Chassis */}
        <div className="w-16 h-16 bg-slate-950 border border-indigo-500/30 rounded-2xl flex items-center justify-center relative shadow-2xl backdrop-blur-md overflow-hidden z-10 group-hover:border-indigo-500/50 transition-colors duration-500">
            
            {/* Holographic Scanline */}
            <motion.div 
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-px bg-indigo-400/20 shadow-[0_0_10px_rgba(129,140,248,0.5)] z-20"
            />

            {/* Antenna System */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
                <div className="w-px h-3 bg-slate-500 group-hover:bg-indigo-400 transition-colors" />
                <motion.div 
                    animate={{ scale: isLoading ? [1, 1.5, 1] : 1 }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,1)]" 
                />
            </div>

            {/* Digital Face */}
            <div className="w-12 h-10 bg-black/60 rounded-lg flex items-center justify-center gap-2 border border-white/5 relative overflow-hidden">
                {/* Screen Glare */}
                <div className="absolute -top-10 -left-10 w-20 h-20 bg-linear-to-br from-white/5 to-transparent rotate-45" />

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
      </motion.div>
      </div>
    </div>
  );
}
