"use client";

import React, { useState, useEffect } from 'react';
import { useCurrentUser } from "@/hooks/use-current-user";
import { useI18n } from "@/providers/i18n-provider";
import { Locale, AVAILABLE_LOCALES } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Settings, User, Monitor, Globe, Volume2, Save, Terminal, Shield } from 'lucide-react';

const TRACK_PREFERENCE_KEY = "sproutly-track-preference";

export default function UnifiedSettings() {
  const { user, isLoading } = useCurrentUser();
  const { locale, setLocale, t } = useI18n();
  const [trackPreference, setTrackPreference] = useState<"python" | "sql" | "none">("none");
  const [neonVFX, setNeonVFX] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(TRACK_PREFERENCE_KEY);
      if (saved === 'python' || saved === 'sql') {
        setTrackPreference(saved);
      }
    }
  }, []);

  const handleTrackChange = (track: "python" | "sql" | "none") => {
    setTrackPreference(track);
    if (typeof window !== 'undefined') {
      track === "none" ? localStorage.removeItem(TRACK_PREFERENCE_KEY) : localStorage.setItem(TRACK_PREFERENCE_KEY, track);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <Settings className="w-6 h-6 text-purple-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full p-6 lg:p-10 flex flex-col gap-8">
      
      {/* Integrated Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-white/5 pb-6"
      >
        <div>
          <h1 className="text-3xl lg:text-4xl font-black italic tracking-tighter text-white uppercase">
            {t.sidebar.system} <span className="text-purple-500">Config</span>
          </h1>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] mt-1">
            Console_ID: {user?.username || 'agent'} // Status: Ready
          </p>
        </div>
        <button className="px-6 py-2.5 bg-purple-600 rounded-xl text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2 hover:bg-purple-500 transition-all shadow-lg shadow-purple-500/20">
          <Save size={14} /> {t.common.save}
        </button>
      </motion.header>

      {/* Unified Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Column: Identity & Language */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-12 lg:col-span-5 space-y-6"
        >
          {/* Neural Identity */}
          <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 lg:p-8 backdrop-blur-md">
            <SectionLabel title={t.sidebar.neuralData} icon={<User size={14}/>} />
            <div className="space-y-4 mt-5">
              <SimpleInput label="Email" value={user?.email || 'Not set'} />
              <SimpleInput label={t.profile.myProfile} value={user?.displayName || 'Agent'} />
              <SimpleInput label="Neural_ID" value={`@${user?.username || 'agent'}`} />
            </div>
          </div>

          {/* System Language */}
          <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 lg:p-8 backdrop-blur-md">
            <SectionLabel title={t.settings.interfaceLanguage} icon={<Globe size={14}/>} />
            <div className="flex flex-col sm:flex-row gap-2 mt-5">
              {AVAILABLE_LOCALES.map((lang) => (
                <button 
                  key={lang.code} 
                  onClick={() => setLocale(lang.code)}
                  className={`flex-1 py-3 px-4 rounded-xl text-[10px] font-bold uppercase border transition-all ${
                    locale === lang.code 
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-500/20' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {lang.flag} {lang.nativeName}
                </button>
              ))}
            </div>
          </div>

          {/* Learning Track */}
          <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 lg:p-8 backdrop-blur-md">
            <SectionLabel title={t.nav.learningTrack} icon={<Terminal size={14}/>} />
            <div className="flex gap-2 mt-5">
              {[
                { id: 'none', label: 'Auto', icon: '🎯' },
                { id: 'python', label: 'Python', icon: '🐍' },
                { id: 'sql', label: 'SQL', icon: '📊' },
              ].map((track) => (
                <button 
                  key={track.id} 
                  onClick={() => handleTrackChange(track.id as "python" | "sql" | "none")}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-bold uppercase border transition-all ${
                    trackPreference === track.id 
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-500/20' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {track.icon} {track.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interface & Audio */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-12 lg:col-span-7 space-y-6"
        >
          {/* Interface & Audio */}
          <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 lg:p-8 backdrop-blur-md">
            <SectionLabel title={t.settings.preferences} icon={<Monitor size={14}/>} />
            <div className="space-y-2 mt-5">
              <ToggleOption 
                label="Neon VFX" 
                desc="High-fidelity pulse and glow effects" 
                active={neonVFX} 
                onChange={setNeonVFX} 
              />
              <ToggleOption 
                label={t.settings.notifications} 
                desc={t.dashboard.keepItUp}
                active={notifications} 
                onChange={setNotifications} 
              />
              <ToggleOption 
                label={t.settings.dailyGoal} 
                desc={t.dashboard.startYourStreak}
                active={true} 
                onChange={() => {}} 
              />
              
              {/* Volume Slider */}
              <div className="p-4 bg-white/5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                <div className="flex items-center gap-3">
                  <Volume2 size={16} className="text-purple-400" />
                  <div>
                    <span className="text-xs font-black italic text-white uppercase">{t.settings.soundEffects}</span>
                    <p className="text-[9px] font-mono text-slate-500 uppercase">Neural feedback audio</p>
                  </div>
                </div>
                <input type="range" className="w-full sm:w-40 accent-purple-500" />
              </div>
            </div>
          </div>
          
          {/* Security Status */}
          <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-[2rem] p-6 lg:p-8 backdrop-blur-md">
            <SectionLabel title="Security Status" icon={<Shield size={14} className="text-emerald-400" />} color="emerald" />
            <p className="text-[10px] font-mono text-slate-400 leading-relaxed mt-4">
              All neural data transmissions encrypted. Identity matrix secured with biometric verification.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase">Systems Optimal</span>
            </div>
          </div>

          {/* Build Info */}
          <div className="p-5 border border-dashed border-white/10 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
             <span className="text-[9px] font-mono text-slate-500">BUILD_VERSION: 2.0.1-STABLE</span>
             <span className="text-[9px] font-mono text-slate-500 uppercase cursor-pointer hover:text-purple-400 transition-colors">Request Neural Support</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Sub-components
const SectionLabel = ({ title, icon, color = "purple" }: { title: string; icon: React.ReactNode; color?: string }) => (
  <div className={`flex items-center gap-3 ${color === "emerald" ? "text-emerald-400" : "text-purple-400"}`}>
    {icon}
    <h3 className="text-xs font-black italic uppercase tracking-widest">{title}</h3>
  </div>
);

const SimpleInput = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[9px] font-mono text-slate-500 uppercase ml-1">{label}</label>
    <div className="bg-white/5 border border-white/5 p-4 rounded-xl text-xs font-bold text-slate-300 italic truncate">
      {value}
    </div>
  </div>
);

const ToggleOption = ({ label, desc, active, onChange }: { label: string; desc: string; active: boolean; onChange: (val: boolean) => void }) => (
  <div className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all">
    <div>
      <p className="text-xs font-black italic text-white uppercase">{label}</p>
      <p className="text-[9px] font-mono text-slate-500 uppercase">{desc}</p>
    </div>
    <button 
      onClick={() => onChange(!active)}
      className={`w-10 h-5 rounded-full relative transition-all ${active ? 'bg-purple-600' : 'bg-slate-800'}`}
    >
      <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${active ? 'right-1' : 'left-1'}`} />
    </button>
  </div>
);
