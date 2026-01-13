"use client";
import { motion } from "framer-motion";
import { Trophy, Star, Zap, Target, Shield, Flame, Code, Cpu, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const CATEGORIES = ["All", "Logic", "Speed", "Social", "Secret"];

// Mock Data - In production this would come from an API/Convex
const ALL_ACHIEVEMENTS = [
  { id: 1, title: "Binary Architect", category: "Logic", rarity: "Legendary", icon: <Cpu />, progress: 100, unlocked: true, description: "Build a system with 0 errors." },
  { id: 2, title: "Speed Demon", category: "Speed", rarity: "Rare", icon: <Zap />, progress: 85, unlocked: true, description: "Complete a mission in < 30s." },
  { id: 3, title: "Star Collector", category: "All", rarity: "Common", icon: <Star />, progress: 100, unlocked: true, description: "Earn your first star." },
  { id: 4, title: "Pattern Seeker", category: "Logic", rarity: "Epic", icon: <Target />, progress: 40, unlocked: false, description: "Identify 50 patterns." },
  { id: 5, title: "Code Warrior", category: "Logic", rarity: "Rare", icon: <Code />, progress: 100, unlocked: true, description: "Write 1000 lines of code." },
  { id: 6, title: "Social Butterfly", category: "Social", rarity: "Common", icon: <Flame />, progress: 100, unlocked: true, description: "Join a Dojo." },
  { id: 7, title: "Bug Hunter", category: "Logic", rarity: "Epic", icon: <Shield />, progress: 20, unlocked: false, description: "Find 10 platform bugs." },
  { id: 8, title: "First Blood", category: "Speed", rarity: "Common", icon: <Trophy />, progress: 100, unlocked: true, description: "Win a PVP match." },
];

export default function AchievementArchive() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 lg:p-16 custom-scrollbar overflow-y-auto">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Navigation / Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-white/5 pb-8">
          <div>
            <Link href="/profile" className="inline-flex items-center gap-2 text-slate-500 hover:text-white mb-4 transition-colors">
                 <ChevronLeft size={16} /> Back to Profile
            </Link>
            <h1 className="text-6xl font-black italic tracking-tighter text-white uppercase leading-none">
              Neural <span className="text-purple-500">Archive</span>
            </h1>
            <p className="text-slate-500 font-mono tracking-widest mt-4 uppercase text-sm">
              Collection Progress: {ALL_ACHIEVEMENTS.filter(a => a.unlocked).length} / {ALL_ACHIEVEMENTS.length + 12} Unlocked
            </p>
          </div>
          
          {/* Category Filter HUD */}
          <div className="flex gap-2 bg-white/5 p-1 rounded-xl border border-white/10 overflow-x-auto max-w-full">
            {CATEGORIES.map(cat => (
              <button key={cat} className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors rounded-lg ${cat === 'All' ? 'bg-purple-500 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Achievement Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {ALL_ACHIEVEMENTS.map((ach) => (
            <motion.div
              key={ach.id}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`relative group aspect-square rounded-3xl border flex flex-col items-center justify-center p-6 transition-all duration-500 cursor-pointer overflow-hidden
                ${ach.unlocked 
                  ? "bg-gradient-to-br from-purple-900/10 to-slate-900 border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.05)] hover:border-purple-500/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] bg-slate-900/40 backdrop-blur-sm" 
                  : "bg-slate-900/20 border-white/5 grayscale hover:grayscale-0 hover:border-white/10"}
              `}
            >
              {/* Rarity Indicator Hook */}
              <div className={`absolute top-4 right-4 w-1.5 h-1.5 rounded-full shadow-[0_0_8px_currentColor] 
                ${ach.rarity === 'Legendary' ? 'text-amber-400' : ach.rarity === 'Epic' ? 'text-purple-400' : ach.rarity === 'Rare' ? 'text-blue-400' : 'text-slate-500'}`} 
              />

              <div className={`mb-4 transition-transform group-hover:scale-110 ${ach.unlocked ? "text-purple-400" : "text-slate-600"} [&>svg]:w-8 [&>svg]:h-8`}>
                {ach.icon}
              </div>

              <h3 className={`text-[10px] font-black uppercase tracking-tighter text-center leading-tight mb-2 ${ach.unlocked ? 'text-white' : 'text-slate-500'}`}>
                {ach.title}
              </h3>
              
              {/* Description (visible on unlock or hover) */}
              <p className="text-[9px] text-center text-slate-500 line-clamp-2 px-2 hidden group-hover:block transition-all">
                  {ach.description}
              </p>

              {/* Progress Bar for Locked items */}
              {!ach.unlocked && (
                <div className="mt-4 w-full h-1 bg-white/5 rounded-full overflow-hidden absolute bottom-6 left-6 right-6 w-auto">
                  <div className="h-full bg-purple-500" style={{ width: `${ach.progress}%` }} />
                </div>
              )}
              
              {/* Hover Details overlay */}
              <div className="absolute inset-0 bg-purple-600/5 rounded-3xl opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity" />
            </motion.div>
          ))}
          
          {/* Placeholder for "Locked" Mystery Achievements */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-3xl border border-white/5 bg-slate-950/20 flex items-center justify-center opacity-30">
                <Shield size={20} className="text-slate-800" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
