"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ShieldAlert, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface UnbreakableBoxProps {
  onViolation: () => void;
}

const TUPLE_DATA = ["'Specter'", "1994", "'Admin'"];

export function UnbreakableBox({ onViolation }: UnbreakableBoxProps) {
  const [shake, setShake] = useState(false);

  const handleAttemptChange = () => {
    setShake(true);
    onViolation();
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-900/50 rounded-xl border border-white/10 relative overflow-hidden">
      
      <div className="text-center mb-8">
        <h3 className="text-indigo-400 font-bold flex items-center gap-2 justify-center mb-2">
            <Lock className="w-4 h-4" />
            Immutable Tuple
        </h3>
        <code className="bg-slate-950 px-4 py-2 rounded-lg text-yellow-400 border border-white/5 shadow-inner block">
            user_record = (<span className="text-green-400">&apos;Specter&apos;</span>, <span className="text-blue-400">1994</span>, <span className="text-green-400">&apos;Admin&apos;</span>)
        </code>
      </div>

      <div className="flex gap-4">
        {TUPLE_DATA.map((item, index) => (
            <div key={index} className="relative group">
                {/* The "Box" */}
                <motion.div
                    animate={shake ? { x: [-5, 5, -5, 5, 0], backgroundColor: "#7f1d1d" } : { backgroundColor: "rgba(30, 41, 59, 0.5)" }}
                    transition={{ duration: 0.4 }}
                    className={cn(
                        "w-24 h-24 rounded-xl border-2 flex items-center justify-center relative cursor-not-allowed",
                        shake ? "border-red-500" : "border-slate-600 border-dashed"
                    )}
                    onClick={handleAttemptChange} // Click interaction
                    whileHover={{ scale: 0.98 }}
                >
                    <span className="font-bold text-slate-300 group-hover:text-red-400 transition-colors">
                        {item}
                    </span>
                    
                    {/* Lock Overlay on Hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/80 rounded-lg">
                        <XCircle className="w-8 h-8 text-red-500" />
                    </div>
                </motion.div>

                {/* Index Label */}
                <div className="absolute -bottom-6 left-0 right-0 text-center text-xs font-mono text-slate-500">
                    index: {index}
                </div>
            </div>
        ))}
      </div>

      <AnimatePresence>
        {shake && (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute bottom-4 bg-red-500/10 text-red-400 px-4 py-2 rounded-lg border border-red-500/20 flex items-center gap-2 font-bold text-sm"
            >
                <ShieldAlert className="w-4 h-4" />
                Access Denied! Tuples cannot be changed.
            </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-4 right-4 opacity-20 hover:opacity-100 transition-opacity">
         <div className="text-[10px] text-slate-500 max-w-[150px] text-right">
            Unlike lists, Tuples use parentheses () and are locked 🔒
         </div>
      </div>

    </div>
  );
}
