"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Backpack, Apple, Key, Map, Flashlight, X, LucideIcon } from "lucide-react";

interface BackpackItem {
  id: string;
  idx: number; // 0, 1, 2
  label: string;
  icon: LucideIcon;
  color: string;
}

const AVAILABLE_ITEMS = [
  { id: "apple", label: "Snack", icon: Apple, color: "text-red-400" },
  { id: "key", label: "KeyCard", icon: Key, color: "text-yellow-400" },
  { id: "map", label: "Map", icon: Map, color: "text-blue-400" },
  { id: "light", label: "Torch", icon: Flashlight, color: "text-white" },
];

export function BackpackBuilder() {
  const [items, setItems] = useState<BackpackItem[]>([]);

  const addToBackpack = (itemDef: typeof AVAILABLE_ITEMS[0]) => {
    if (items.length >= 4) return;
    
    const newItem: BackpackItem = {
      id: crypto.randomUUID(),
      idx: items.length,
      label: itemDef.label,
      icon: itemDef.icon,
      color: itemDef.color
    };
    
    setItems([...items, newItem]);
  };

  const removeFromBackpack = (idxToRemove: number) => {
    // In Python lists, removing an item shifts everything else
    const newItems = items
      .filter((_, idx) => idx !== idxToRemove)
      .map((item, newIndex) => ({ ...item, idx: newIndex })); // Re-index
    
    setItems(newItems);
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-6 p-4">
      
      {/* Item Shelf */}
      <div className="flex md:flex-col gap-3 justify-center">
        {AVAILABLE_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => addToBackpack(item)}
            disabled={items.length >= 4}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed p-3 rounded-xl transition-all border border-white/5 active:scale-95"
          >
            <item.icon className={`w-5 h-5 ${item.color}`} />
            <span className="text-slate-300 font-bold text-sm hidden md:inline">{item.label}</span>
          </button>
        ))}
      </div>

      {/* The Backpack (List Visualization) */}
      <div className="flex-1 bg-slate-900 rounded-2xl border-2 border-indigo-500/30 p-6 relative overflow-hidden flex flex-col items-center">
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 bg-slate-950/80 p-2 flex justify-between items-center px-4 border-b border-white/5 z-10">
          <div className="flex items-center gap-2 text-indigo-400">
            <Backpack className="w-5 h-5" />
            <span className="font-mono font-bold">inventory = []</span>
          </div>
          <span className="text-xs text-slate-500">{items.length}/4 slots</span>
        </div>

        {/* List Slots */}
        <div className="flex-1 w-full flex flex-col justify-center gap-2 mt-8">
            <AnimatePresence mode="popLayout">
                {items.length === 0 && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-slate-600 text-center italic"
                    >
                        Your backpack is empty. <br/> Click items to add them!
                    </motion.div>
                )}

                {items.map((item) => (
                    <motion.div
                        key={item.id}
                        layout
                        initial={{ scale: 0.8, opacity: 0, x: -50 }}
                        animate={{ scale: 1, opacity: 1, x: 0 }}
                        exit={{ scale: 0.8, opacity: 0, x: 50 }}
                        className="bg-slate-800 rounded-xl p-3 flex items-center justify-between border border-white/5 group relative"
                    >
                        {/* Index Label */}
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-indigo-400">
                             index: {item.idx}
                        </div>

                        <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950 border border-slate-700 flex items-center justify-center text-xs font-mono text-slate-400 opacity-50">
                            #{item.idx}
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-950 rounded-lg">
                                <item.icon className={`w-5 h-5 ${item.color}`} />
                            </div>
                            <span className="font-bold text-slate-200">&apos;{item.label}&apos;</span>
                        </div>

                        <button 
                            onClick={() => removeFromBackpack(item.idx)}
                            className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 text-red-400 rounded-lg transition-all"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>

        {/* Visualized Python Output */}
        <div className="mt-auto w-full pt-6 border-t border-white/5 font-mono text-sm">
            <div className="text-slate-500 mb-1"># Python Code:</div>
            <div className="text-green-400 break-all">
                inventory = [<br/>
                {items.map((item, i) => (
                    <span key={item.id} className="ml-4">
                        <span className="text-yellow-300">&apos;{item.label}&apos;</span>
                        {i < items.length - 1 ? ',' : ''} <span className="text-slate-600">{`// Index ${i}`}</span><br/>
                    </span>
                ))}
                ]
            </div>
        </div>

      </div>
    </div>
  );
}
