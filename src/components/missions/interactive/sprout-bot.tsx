"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Loader2, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function SproutBot({ message, missionId }: { message?: string, missionId?: string | null }) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);

  // Sync prop message to local tip state initially
  useEffect(() => {
    if (message) setTip(message);
  }, [message]);

  const handleRequestTip = async () => {
    if (!missionId || isLoading || cooldown) return;

    setIsLoading(true);
    setTip("Thinking... *beep boop*");
    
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
    } catch (e) {
      setTip("Connection error... *sad beep*");
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {tip && (
            <motion.div
                key={tip}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                className="bg-white text-slate-900 px-4 py-3 rounded-2xl rounded-tr-none shadow-xl mb-4 font-bold text-sm max-w-[200px] border-2 border-indigo-500 mr-2 relative pointer-events-auto"
            >
                {tip}
                <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white border-b-2 border-r-2 border-indigo-500 transform rotate-45"></div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Sprout-E Body */}
      <div className="relative group flex flex-col items-center gap-2 pointer-events-auto">
        
        {/* Help Button (Only shows if missionId is present) */}
        {missionId && (
            <motion.div className="absolute -top-12 -left-12 flex flex-col items-center">
                {/* Thinking/Scanning Label */}
                <AnimatePresence>
                    {isLoading && (
                        <motion.span
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute -top-6 whitespace-nowrap text-[10px] font-mono text-indigo-300 font-bold bg-slate-900 px-2 py-0.5 rounded-full border border-indigo-500/30"
                        >
                            Scanning Archive...
                        </motion.span>
                    )}
                </AnimatePresence>

                <motion.button
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleRequestTip}
                    disabled={isLoading || cooldown}
                    className={cn(
                        "bg-indigo-600/90 text-white p-2 rounded-full shadow-lg backdrop-blur-sm border border-white/20 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden",
                        isLoading && "ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900"
                    )}
                >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <HelpCircle className="w-5 h-5" />}
                    
                    {/* Scanning Beam Effect */}
                    {isLoading && (
                        <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent w-full h-full"
                        />
                    )}
                </motion.button>
            </motion.div>
        )}

        <motion.div
            animate={{ 
                y: isLoading ? [0, -5, 0] : [0, -10, 0],
                rotate: isLoading ? [0, 10, -10, 0] : 0,
            }}
            transition={{
                duration: isLoading ? 0.5 : 3,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            className="relative cursor-help"
        >
        {/* Glow */}
        <div className="absolute inset-0 bg-emerald-500/30 blur-xl rounded-full scale-0 group-hover:scale-125 transition-transform" />
        
        {/* Main Body Container */}
        <div className="w-16 h-16 bg-slate-900 border-2 border-emerald-400 rounded-2xl flex items-center justify-center relative shadow-2xl overflow-hidden">
            
            {/* The Sprout Antenna */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-3 bg-emerald-400 rounded-full" />
            <div className="absolute -top-4 left-1/2 ml-1 w-3 h-3 bg-emerald-400 rounded-full transform rotate-45" />

            {/* Face Screen */}
            <div className="w-12 h-10 bg-emerald-900/50 rounded-lg flex items-center justify-center gap-1.5 border border-emerald-500/20">
                {/* Eyes */}
                <motion.div 
                    animate={{ scaleY: isBlinking ? 0.1 : 1 }}
                    className="w-2.5 h-3.5 bg-emerald-300 rounded-full shadow-[0_0_8px_rgba(110,231,183,0.8)]" 
                />
                <motion.div 
                    animate={{ scaleY: isBlinking ? 0.1 : 1 }}
                    className="w-2.5 h-3.5 bg-emerald-300 rounded-full shadow-[0_0_8px_rgba(110,231,183,0.8)]" 
                />
            </div>
        </div>
      </motion.div>
      </div>
    </div>
  );
}
