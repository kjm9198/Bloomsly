"use client";

import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { motion, AnimatePresence } from "framer-motion";
import { CloudRain, Sun, Code, Eye, RefreshCcw } from "lucide-react";

const INITIAL_DATA = [
  { name: 'Day 1', value: 10 },
  { name: 'Day 2', value: 15 },
  { name: 'Day 3', value: 8 },
  { name: 'Day 4', value: 12 },
  { name: 'Day 5', value: 20 },
];

export function DataPainter() {
  const [data, setData] = useState(INITIAL_DATA);
  const [viewMode, setViewMode] = useState<"visual" | "code">("visual");

  const handleInfluence = (type: "sun" | "rain") => {
    setData(prev => prev.map(item => ({
      ...item,
      value: type === "sun" 
        ? Math.min(100, item.value + Math.floor(Math.random() * 8) + 2)
        : Math.max(0, item.value - (Math.floor(Math.random() * 8) + 2))
    })));
  };

  const handleReset = () => {
    setData(INITIAL_DATA);
  };

  return (
    <div className="w-full perspectiv-1000">
      <AnimatePresence mode="wait" initial={false}>
        {viewMode === "visual" ? (
          <motion.div
            key="front"
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full bg-slate-900 border border-indigo-500/30 rounded-xl overflow-hidden shadow-2xl"
          >
            {/* Toolbar */}
            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-slate-950/50 backdrop-blur-sm">
                <div className="flex gap-2">
                    <button 
                        onClick={() => handleInfluence('sun')}
                        className="flex items-center gap-2 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 rounded-lg text-sm font-bold transition-colors border border-amber-500/20"
                    >
                        <Sun className="w-4 h-4" /> More Sun
                    </button>
                    <button 
                         onClick={() => handleInfluence('rain')}
                         className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg text-sm font-bold transition-colors border border-blue-500/20"
                    >
                        <CloudRain className="w-4 h-4" /> More Rain
                    </button>
                    <button 
                        onClick={handleReset}
                        className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 transition-colors"
                        title="Reset Data"
                    >
                        <RefreshCcw className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-500 hidden sm:inline">The Digital Lens</span>
                    <button 
                        onClick={() => setViewMode("code")}
                        className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg hover:shadow-indigo-500/25"
                    >
                        <Code className="w-3 h-3" /> See Python
                    </button>
                </div>
            </div>

            {/* Chart Area */}
            <div className="h-[300px] w-full p-2 relative group">
                {/* Background Metaphor Hint */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                    <Eye className="w-32 h-32 text-indigo-500" />
                </div>

                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                        <XAxis 
                            dataKey="name" 
                            stroke="#94a3b8" 
                            fontSize={12} 
                            tickLine={false} 
                            axisLine={false}
                        />
                        <YAxis 
                            stroke="#94a3b8" 
                            fontSize={12} 
                            tickLine={false} 
                            axisLine={false}
                        />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#312e81', borderRadius: '8px', color: '#fff' }}
                            itemStyle={{ color: '#818cf8' }}
                            cursor={{ stroke: '#6366f1', strokeWidth: 1 }}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="value" 
                            stroke="#6366f1" 
                            strokeWidth={3}
                            fillOpacity={1} 
                            fill="url(#colorValue)" 
                            animationDuration={1000}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="bg-slate-950 p-2 text-center border-t border-white/5">
                <p className="text-xs text-slate-500">
                    Watching the <span className="text-indigo-400">plant_growth</span> variable change in real-time.
                </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full bg-slate-950 border border-indigo-500/30 rounded-xl overflow-hidden shadow-2xl relative h-[400px] flex flex-col"
          >
             {/* Toolbar Back */}
             <div className="flex items-center justify-between p-4 border-b border-indigo-500/20 bg-indigo-500/5">
                <span className="text-sm font-bold text-indigo-400 font-mono">script.py</span>
                <button 
                    onClick={() => setViewMode("visual")}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold transition-all border border-white/10"
                >
                    <Eye className="w-3 h-3" /> Back to Visuals
                </button>
            </div>

            {/* Code Body */}
            <div className="flex-1 p-6 font-mono text-sm overflow-auto text-slate-300 space-y-4">
                <p className="text-slate-500 not-italic"># This is the actual code generating that chart!</p>
                <div className="space-y-1">
                    <div className="text-purple-400">import <span className="text-white">matplotlib.pyplot</span> as <span className="text-white">plt</span></div>
                    <div className="text-purple-400">import <span className="text-white">random</span></div>
                    <br />
                    <div><span className="text-blue-400">data</span> = {JSON.stringify(data.map(d => d.value))}</div>
                    <br />
                    <div className="text-slate-500"># When you click Sun/Rain, we run this:</div>
                    <div>
                        <span className="text-purple-400">def</span> <span className="text-yellow-400">update_growth</span>(influence):
                    </div>
                    <div className="pl-4">
                        <span className="text-purple-400">for</span> i <span className="text-purple-400">in</span> <span className="text-yellow-400">range</span>(<span className="text-yellow-400">len</span>(data)):
                    </div>
                    <div className="pl-8">
                         data[i] += influence  <span className="text-slate-500"># Magic Math! ✨</span>
                    </div>
                    <br />
                    <div><span className="text-yellow-400">plt.plot</span>(data)</div>
                    <div><span className="text-yellow-400">plt.show</span>()</div>
                </div>
            </div>
            
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-50" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
