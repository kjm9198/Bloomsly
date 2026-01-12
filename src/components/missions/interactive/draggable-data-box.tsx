"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Box, Music, Hash, Key, LucideIcon } from "lucide-react";

interface DraggableItemProps {
  label: string;
  icon: LucideIcon;
  value: string;
  color: string;
  onDrop: (value: string) => void;
}

const DraggableItem = ({ label, icon: Icon, value, color, onDrop }: DraggableItemProps) => {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      whileDrag={{ scale: 1.1, zIndex: 50, cursor: "grabbing" }}
      whileHover={{ scale: 1.05, cursor: "grab" }}
      onDragEnd={(e, info) => {
        // Simple logic: if dropped roughly 100px down, consider it captured
        if (info.offset.y > 50) {
            onDrop(value);
        }
      }}
      className={`p-3 rounded-lg ${color} text-white font-bold text-sm flex items-center gap-2 shadow-lg select-none`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </motion.div>
  );
};

export function DraggableDataBox() {
  const [boxContent, setBoxContent] = useState<string | null>(null);

  return (
    <div className="w-full h-[350px] bg-slate-900 rounded-xl relative overflow-hidden flex flex-col items-center p-6 border border-white/10">
      
      {/* Draggable Zone */}
      <div className="flex gap-4 mb-10 z-20 relative">
        <DraggableItem 
            label="My Song" 
            value="'Song.mp3'" 
            icon={Music} 
            color="bg-pink-500" 
            onDrop={setBoxContent} 
        />
        <DraggableItem 
            label="Score" 
            value="9000" 
            icon={Hash} 
            color="bg-blue-500" 
            onDrop={setBoxContent} 
        />
        <DraggableItem 
            label="Secret" 
            value="'Password'" 
            icon={Key} 
            color="bg-emerald-500" 
            onDrop={setBoxContent} 
        />
      </div>

      {/* The Data Box */}
      <div className="mt-auto relative z-10 group">
        <div className="w-40 h-40 bg-slate-800/50 border-2 border-dashed border-indigo-500/30 rounded-xl flex items-center justify-center relative overflow-visible transition-colors group-hover:border-indigo-500/60">
            
            {/* Inner Glow Logic */}
            <motion.div 
                className="absolute inset-0 bg-indigo-500/10 rounded-xl"
                animate={{ 
                    scale: boxContent ? [1, 1.1, 1] : 1,
                    backgroundColor: boxContent ? "rgba(99, 102, 241, 0.2)" : "rgba(99, 102, 241, 0.1)"
                }}
            />

            <Box className="w-16 h-16 text-indigo-400 opacity-50" />
            
            <div className="absolute -bottom-8 font-mono text-indigo-300 font-bold bg-slate-800 px-3 py-1 rounded-full border border-indigo-500/30 text-sm">
               my_variable
            </div>

            {/* The Content inside */}
            <AnimatePresenceContent content={boxContent} />
        </div>
      </div>

      <div className="absolute bottom-4 right-4 text-xs text-slate-500 max-w-[200px] text-right hidden sm:block">
        👇 Drag items into the variable box to store them!
      </div>
    </div>
  );
}

function AnimatePresenceContent({ content }: { content: string | null }) {
    if (!content) return null;
    
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            key={content} // Re-animate on change
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-slate-900 font-black px-4 py-2 rounded-lg shadow-xl whitespace-nowrap z-30 ring-4 ring-indigo-500/20"
        >
            {content}
        </motion.div>
    );
}
