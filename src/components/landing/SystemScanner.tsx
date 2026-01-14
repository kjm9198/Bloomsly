"use client";

import { motion } from "framer-motion";
import { Scan } from "lucide-react";

export function SystemIntegratingScanner() {
  return (
    <div className="absolute inset-0 z-50 bg-slate-950/80 flex flex-col items-center justify-center backdrop-blur-sm">
        <motion.div 
           initial={{ height: "0%" }}
           animate={{ height: "100%" }}
           transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
           className="w-full absolute top-0 bg-indigo-500/10 border-b border-indigo-500/50 shadow-[0_0_50px_rgba(99,102,241,0.5)]"
        />
       <div className="relative z-10 flex flex-col items-center gap-4">
           <Scan className="w-12 h-12 text-indigo-400 animate-pulse" />
           <div className="text-indigo-400 font-mono text-xs uppercase tracking-[0.2em] animate-pulse">
               System Integrating...
           </div>
       </div>
   </div>
  );
}
