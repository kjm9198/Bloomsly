"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { MiniDraggableMission } from '@/components/landing/MiniDraggableMission';

import { SystemIntegratingScanner } from '@/components/landing/SystemScanner';
import { Level4Demo } from '@/components/landing/Level4Demo';

// ----------------------------------------------------------------------
// TYPES & CONTENT
// ----------------------------------------------------------------------

type Lang = 'en' | 'pl' | 'vn';

const CONTENT = {
  en: {
    hero: {
      title_1: "GROW",
      title_2: "TOGETHER",
      scroll: "Scroll to Initialize"
    },
    bento: {
      sub: "Module_02 // Mission_Integration",
      arena: {
        hover: "Connect to Neural Arena",
      },
      mission: {
        title: "Mini Mission",
      },
      levels: {
        status: "STATUS: ACTIVE",
        count: "80",
        desc: "Missions are strictly sequential. Python foundations to Data Engineering."
      },
      auth: {
        signin: "Sign In",
        join: "Join"
      }
    }
  },
  pl: {
    hero: {
      title_1: "ROSNĄĆ",
      title_2: "RAZEM",
      scroll: "Przewiń aby rozpocząć"
    },
    bento: {
      sub: "Moduł_02 // Integracja_Misji",
      arena: {
        hover: "Połącz z Areną Neuralną",
      },
      mission: {
        title: "Mini Misja",
      },
      levels: {
        status: "STATUS: AKTYWNY",
        count: "80",
        desc: "Misje są ściśle sekwencyjne. Od podstaw Pythona do Inżynierii Danych."
      },
      auth: {
        signin: "Zaloguj",
        join: "Dołącz"
      }
    }
  },
  vn: {
    hero: {
      title_1: "PHÁT TRIỂN",
      title_2: "CÙNG NHAU",
      scroll: "Cuộn để Khởi tạo"
    },
    bento: {
      sub: "Mô-đun_02 // Tích_hợp_Nhiệm_vụ",
      arena: {
        hover: "Kết nối Đấu trường",
      },
      mission: {
        title: "Nhiệm vụ Nhỏ",
      },
      levels: {
        status: "TRẠNG THÁI: HOẠT ĐỘNG",
        count: "80",
        desc: "Các nhiệm vụ theo trình tự nghiêm ngặt. Từ cơ bản Python đến Kỹ thuật Dữ liệu."
      },
      auth: {
        signin: "Đăng Nhập",
        join: "Tham Gia"
      }
    }
  }
};

// ----------------------------------------------------------------------
// PAGE 3: LEGAL & ROADMAP
// ----------------------------------------------------------------------

// ----------------------------------------------------------------------
// PAGE 3: FINAL CONVERSION (UNIFIED TERMINAL)
// ----------------------------------------------------------------------

interface Page3Props {
  isLevelComplete: boolean;
  onBackToGame: () => void;
}

function FinalConversionPage({ isLevelComplete, onBackToGame }: Page3Props) {
  return (
    <section className="h-screen w-full snap-start flex flex-col items-center justify-center bg-background relative overflow-hidden p-6 lg:p-12">
      
      {/* Dynamic Background Glow: Purple if success, Dimmed if pending */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] blur-[150px] rounded-full pointer-events-none transition-colors duration-1000 ${isLevelComplete ? 'bg-primary/20' : 'bg-white/5'}`} />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center z-10">
        
        {/* LEFT COLUMN: Mission Status / Context */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {isLevelComplete ? (
              <div className="space-y-4">
                <span className="text-emerald-500 font-mono text-xs tracking-[0.4em] uppercase">Status: Sequence_Verified</span>
                <h2 className="text-[6vw] font-black italic uppercase leading-[0.85] text-foreground">
                  LEVEL 04 <br/> <span className="text-primary">COMPLETE</span>
                </h2>
                <p className="text-muted-foreground font-mono text-xs uppercase tracking-widest max-w-sm">
                  Your progress is cached. Establish your Neural Link to save 450 XP and unlock the next module.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <span className="text-white/30 font-mono text-xs tracking-[0.4em] uppercase">Status: Guest_Access</span>
                <h2 className="text-[6vw] font-black italic uppercase leading-[0.85] text-white/20">
                  GROW <br/> TOGETHER
                </h2>
                <p className="text-muted-foreground font-mono text-xs uppercase tracking-widest max-w-sm">
                  Join the SPROUTSLY sequence. You can complete your missions at any time from your dashboard.
                </p>
              </div>
            )}
          </motion.div>

          {/* Mission Stats (Fills the "Missing" space) */}
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white/[0.03] border border-white/5 p-6 rounded-2xl">
                <div className="text-[10px] font-mono text-muted-foreground uppercase mb-2">Current XP</div>
                <div className={`text-3xl font-black italic ${isLevelComplete ? 'text-primary' : 'text-white/20'}`}>
                  {isLevelComplete ? '450' : '000'}
                </div>
             </div>
             <div className="bg-white/[0.03] border border-white/5 p-6 rounded-2xl">
                <div className="text-[10px] font-mono text-muted-foreground uppercase mb-2">Total Modules</div>
                <div className="text-3xl font-black italic text-white/80">80</div>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: The Registration Terminal (Always Available) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/[0.02] border border-white/10 backdrop-blur-3xl rounded-[3rem] p-10 lg:p-12 shadow-2xl relative"
        >
          {/* Header for the Terminal */}
          <div className="flex items-center justify-between mb-10 border-b border-white/5 pb-6">
            <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                <div className="w-2 h-2 rounded-full bg-green-500/50" />
            </div>
            <span className="font-mono text-[10px] text-white/20 uppercase tracking-widest">Profile_Initialization</span>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-primary uppercase tracking-widest ml-2 block">Access_ID</label>
              <input 
                type="text" 
                placeholder="choose_username" 
                className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 focus:border-primary/50 focus:bg-primary/5 outline-none transition-all font-mono text-sm" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-primary uppercase tracking-widest ml-2 block">Neural_Link</label>
              <input 
                type="email" 
                placeholder="email@address.com" 
                className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 focus:border-primary/50 focus:bg-primary/5 outline-none transition-all font-mono text-sm" 
              />
            </div>

            <button className="w-full py-5 bg-primary text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] mt-4 cursor-pointer">
              Initialize Profile
            </button>
          </form>

          {isLevelComplete && (
            <div className="mt-6 flex items-center justify-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
               <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Bonus Progress Detected</span>
            </div>
          )}
        </motion.div>

      </div>

      {/* FOOTER */}
      <footer className="absolute bottom-10 left-12 right-12 flex justify-between items-center border-t border-white/5 pt-8 opacity-40">
        <div className="text-[10px] font-mono uppercase tracking-widest">SPROUTSLY // GROW TOGETHER</div>
        <div className="flex gap-6 text-[10px] font-mono uppercase tracking-widest">
            <span>© 2026</span>
            <Link href="/tos" className="hover:text-primary transition-colors">Terms</Link>
        </div>
      </footer>
    </section>
  );
}

// ----------------------------------------------------------------------
// MAIN LAYOUT
// ----------------------------------------------------------------------

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const t = CONTENT[lang];

  const handleBackToGame = () => {
    document.getElementById('bento-section')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div className="relative h-screen w-full bg-background overflow-hidden">
        {/* SCROLL CONTAINER */}
        <main className="relative h-full w-full overflow-y-scroll snap-y snap-mandatory text-foreground scroll-smooth">
            <Navbar lang={lang} setLang={setLang} t={t} />
            <HeroSection t={t.hero} />
            <BentoSection t={t.bento} onLevelSuccess={() => setIsLevelComplete(true)} />
            <FinalConversionPage isLevelComplete={isLevelComplete} onBackToGame={handleBackToGame} />
        </main>
    </div>
  );
}

// ----------------------------------------------------------------------
// NAVBAR
// ----------------------------------------------------------------------

function Navbar({ lang, setLang, t }: { lang: Lang, setLang: (l: Lang) => void, t: any }) {
  const toggleLang = () => {
     if (lang === 'en') setLang('pl');
     else if (lang === 'pl') setLang('vn');
     else setLang('en');
  }

  return (
    <nav className="absolute top-0 left-0 right-0 z-[1000] flex justify-between items-center px-8 py-8 bg-background/50 backdrop-blur-md border-b border-white/5 pointer-events-none">
      {/* Logo */}
      <div className="font-black italic tracking-tighter text-3xl cursor-default uppercase pointer-events-auto">
        SPROUTSLY<span className="text-primary">.</span>
      </div>

      {/* Funnel Actions */}
      <div className="flex items-center gap-8 pointer-events-auto">
        {/* Language Cycler */}
        <button 
          onClick={toggleLang}
          className="text-sm font-mono font-bold uppercase tracking-widest hover:text-primary transition-colors cursor-pointer w-12 text-center"
        >
          [{lang.toUpperCase()}]
        </button>

        <Link 
          href="/auth/sign-in" 
          className="text-sm font-bold uppercase tracking-[0.2em] hover:text-primary transition-colors px-2"
        >
          {t.bento.auth.signin}
        </Link>
        <Link
            href="/auth/sign-up"
            className="px-8 py-3 bg-primary text-white text-sm font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-xl shadow-primary/30"
        >
            {t.bento.auth.join}
        </Link>
      </div>
    </nav>
  )
}

// ----------------------------------------------------------------------
// PAGE 1: HERO
// ----------------------------------------------------------------------

function HeroSection({ t }: { t: typeof CONTENT.en.hero }) {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center relative snap-start snap-always">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-[12vw] font-black italic tracking-tighter text-foreground uppercase leading-none text-center z-10"
      >
        {t.title_1} <br/> <span className="text-primary text-[14vw]">{t.title_2}</span>
      </motion.h1>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-4"
      >
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-[0.5em]">{t.scroll}</p>
        <div className="h-12 w-px bg-linear-to-b from-primary to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}

// ----------------------------------------------------------------------
// PAGE 2: BENTO GRID
// ----------------------------------------------------------------------

function BentoSection({ t, onLevelSuccess }: { t: typeof CONTENT.en.bento, onLevelSuccess: () => void }) {
  // Added pt-24 to clear fixed navbar
  return (
    <section id="bento-section" className="h-screen w-full p-6 pt-24 lg:p-12 lg:pt-28 flex flex-col snap-start snap-always overflow-hidden relative">
        <div className="absolute inset-0 bg-linear-to-tr from-background via-background/95 to-primary/5 pointer-events-none -z-10" />

        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 h-full w-full max-w-400 mx-auto pb-4">
            
            {/* BIG BOX A: THE GAME DEMO (Hover to Activate) */}
            <BentoBox className="md:col-span-4 md:row-span-3 bg-white/2 border-white/5 relative group overflow-hidden flex flex-col items-center justify-center p-0 cursor-crosshair">
                 
                 {/* Hover Overlay State */}
                 <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-background/90 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-0 group-hover:pointer-events-none">
                     <div className="w-12 h-12 mb-4 border border-primary/30 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                     </div>
                     <p className="text-[10px] font-mono text-primary uppercase tracking-[0.4em]">
                        Hover to Activate Arena
                     </p>
                </div>
                
                {/* The Actual Game Component */}
                <div className="w-full h-full opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                    <Level4Demo /> 
                </div>
            </BentoBox>

            {/* BIG BOX B: MAIN MISSION EDITOR (Playable) */}
            <BentoBox className="md:col-span-8 md:row-span-4 bg-white/2 border-white/5 p-0 flex flex-col relative overflow-hidden group cursor-crosshair">
                 {/* Hover Overlay State */}
                 <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-background/90 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-0 group-hover:pointer-events-none">
                     <div className="w-12 h-12 mb-4 border border-primary/30 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                     </div>
                     <p className="text-[10px] font-mono text-primary uppercase tracking-[0.4em]">
                        Hover to Activate Mission
                     </p>
                </div>

                <div className="absolute top-6 left-8 z-10 flex items-center gap-3 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <h4 className="text-xs font-black italic uppercase text-muted-foreground flex items-center gap-2">
                        {t.mission.title} <span className="text-white/20">{'//'}</span> LIVE DEMO
                    </h4>
                </div>
                
                <div className="flex-1 w-full h-full opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                    <MiniDraggableMission onSuccess={onLevelSuccess} />
                </div>
            </BentoBox>

            {/* BIG BOX C: 80 LEVELS */}
            <BentoBox className="md:col-span-4 md:row-span-3 bg-primary/5 border-primary/20 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono text-primary uppercase tracking-widest">{t.levels.status}</span>
                    <span className="text-5xl font-black italic text-foreground/80">{t.levels.count}</span>
                </div>
                
                <p className="text-xs font-mono text-muted-foreground uppercase leading-relaxed max-w-50">
                    {t.levels.desc}
                </p>

                {/* Minimalist 80-dot progress bar */}
                <div className="flex flex-wrap gap-1 content-end opacity-30 mt-4">
                    {[...Array(80)].map((_, i) => (
                        <div 
                            key={i} 
                            className={`h-1 w-1 rounded-full shrink-0 ${i < 20 ? 'bg-primary shadow-[0_0_5px_rgba(99,102,241,0.5)]' : 'bg-muted-foreground/30'}`} 
                        />
                    ))}
                </div>
            </BentoBox>

             {/* STATS FILLER (bottom row) */}
            <BentoBox className="md:col-span-8 md:row-span-2 bg-white/2 border-white/5 p-8 flex items-center justify-between">
                <StatBit label="Students" value="1.2k" />
                <StatBit label="Uptime" value="99.9%" />
                <StatBit label="Global Rank" value="#42" />
            </BentoBox>

        </div>
    </section>
  );
}

function BentoBox({ children, className }: { children: React.ReactNode, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-[2.5rem] border hover:border-white/10 transition-colors duration-500 overflow-hidden ${className}`}
        >
            {children}
        </motion.div>
    )
}

function StatBit({ label, value }: { label: string, value: string }) {
    return (
        <div className="text-center px-10 border-r border-white/5 last:border-0 w-full">
            <div className="text-3xl font-black italic tracking-tighter text-foreground mb-1">{value}</div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{label}</div>
        </div>
    )
}
