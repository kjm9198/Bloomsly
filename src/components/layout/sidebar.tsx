"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUI } from "@/context/UIContext";
import { LayoutDashboard, Target, Settings, Pin, PinOff, LogOut, Gamepad2, ShieldAlert, Activity, Terminal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useClerk } from "@clerk/nextjs";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { useI18n } from "@/providers/i18n-provider";
import { SproutEIcon } from "@/components/game/SproutEIcon";

// Group Component for Hierarchy
const SidebarGroup = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-2 pt-6 first:pt-2 flex flex-col gap-1">
    <p className="px-4 text-[10px] font-mono font-bold text-slate-600 tracking-[0.3em] uppercase mb-2">
      {label}
    </p>
    <div>{children}</div>
  </div>
);

type SidebarIcon = React.ComponentType<{ size?: number; className?: string }>;

// Individual Link Component
const SidebarLink = ({ icon: Icon, label, href, active, sm = false }: { icon: SidebarIcon; label: string; href: string; active: boolean; sm?: boolean }) => {
  return (
    <Link 
      href={href} 
      className={`
        relative flex items-center gap-4 px-4 ${sm ? "py-1.5" : "py-3"} mx-2 rounded-xl transition-all group
        ${active ? 'bg-purple-500/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}
      `}
    >
      {/* Active Glow Bar (Left Edge) */}
      {active && (
          <motion.div 
            layoutId="activeNav" 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-purple-500 rounded-r-full shadow-[0_0_10px_#a855f7]" 
          />
      )}
      
      {active && (
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
      )}

      <Icon size={sm ? 14 : 18} className={`transition-all ${active ? 'text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' : 'group-hover:scale-110'}`} />
      
      <span className={`${sm ? "text-[10px]" : "text-xs font-bold"} uppercase tracking-widest transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
        {label}
      </span>
    </Link>
  );
};

export default function Sidebar() {
  const [isHovered, setIsHovered] = useState(false);
  const { isPinned, setIsPinned } = useUI();
  const { signOut } = useClerk();
  const { user } = useCurrentUser();
  const { t } = useI18n();
  const pathname = usePathname();
  
  // Fetch real game stats for sector progress
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });

  // Calculate real sector progress (same as dashboard)
  const completedLevels = gameStats?.stats?.completedLevels ?? 0;
  const sectorProgress = Math.min(Math.round((completedLevels / 30) * 100), 100);

  const isAdmin = user?.role === "admin";

  const logicProgress = Math.min(100, 35 + completedLevels * 2);
  const syntaxProgress = Math.min(100, 20 + completedLevels * 1.5);
  const loopsProgress = Math.min(100, 10 + completedLevels * 1.2);

  // The sidebar is "active" (visible) if it's either hovered OR pinned
  const isVisible = isHovered || isPinned;

  return (
    <>
      {/* 1. Invisible Trigger Zone (Left edge 20px) to show sidebar on hover if not pinned */}
      {!isPinned && (
        <div 
          onMouseEnter={() => setIsHovered(true)}
          className="fixed left-0 top-0 bottom-0 w-5 z-50"
        />
      )}

      {/* 2. Main Sidebar - Off-Canvas Logic */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ 
          x: isVisible ? 0 : -280,
        }}
        onMouseLeave={() => setIsHovered(false)}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed left-0 top-0 bottom-0 w-[280px] z-50 flex flex-col border-r border-white/5 shadow-2xl overflow-hidden
          ${isPinned ? "bg-slate-950" : "bg-slate-950/80 backdrop-blur-2xl"}`}
      >
        {/* Brand & Pin Toggle */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-white/5 shrink-0">
           <h2 className="text-xl font-black italic tracking-tighter text-white">SPROUTSLY</h2>
          
           <button 
                onClick={() => setIsPinned(!isPinned)}
                className={`p-1.5 rounded-md border transition-colors ${isPinned ? "bg-purple-600/20 border-purple-500/50 text-purple-400" : "border-white/10 text-slate-500 hover:text-white"}`}
            >
                {isPinned ? <Pin size={14} /> : <PinOff size={14} />}
            </button>
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-6 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 flex flex-col">
            
            {/* Operation Hubs */}
            <SidebarGroup label={t.sidebar.operations}>
                <SidebarLink active={pathname === "/dashboard"} icon={LayoutDashboard} label={t.sidebar.commandCenter} href="/dashboard" />
                <SidebarLink active={pathname === "/missions"} icon={Target} label={t.sidebar.missionHub} href="/missions" />
                <SidebarLink active={pathname === "/game-hub"} icon={Gamepad2} label={t.sidebar.gameHub} href="/game-hub" />
              <SidebarLink active={pathname === "/playground"} icon={Terminal} label={t.sidebar.playground} href="/playground" sm />
                <SidebarLink active={pathname === "/profile"} icon={Activity} label={t.sidebar.profile} href="/profile" />
            </SidebarGroup>

            {/* Sprout-E Home Base */}
            <div className="px-3 space-y-3">
              <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 group hover:border-indigo-500/50 transition-colors cursor-help">
                <SproutEIcon size="sm" isThinking={false} />
                <div>
                  <p className="text-[10px] font-black text-indigo-400 uppercase">Sprout-e v1.0</p>
                  <p className="text-[9px] text-slate-400 leading-tight">"Ready for mission deployment, Cadet."</p>
                </div>
              </div>

              <SidebarGroup label={t.sidebar.system}>
                <SidebarLink active={pathname === "/settings"} icon={Settings} label={t.sidebar.settings} href="/settings" sm />
                {isAdmin && (
                  <SidebarLink active={pathname === "/admin"} icon={ShieldAlert} label={t.sidebar.adminConsole} href="/admin" sm />
                )}
              </SidebarGroup>
            </div>
        </div>

        {/* Profile/Logout Section */}
        <div className="border-t border-white/5 bg-black/20 shrink-0 pb-8">
           {/* Mini Progress HUD */}
           {user && (
               <div className="px-6 pt-4 pb-2">
                   <div className="flex justify-between text-[10px] font-bold uppercase mb-1 text-slate-500">
                      <span>{t.sidebar.sectorProgress}</span>
                      <span className="text-purple-400">{sectorProgress}%</span>
                   </div>
                   <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-purple-500 transition-all duration-500" style={{ width: `${sectorProgress}%` }} />
                   </div>
               </div>
           )}

             <div className="px-4 pt-2 space-y-4">
               {/* Live Diagnostics (Neural Sync) */}
               <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 space-y-4 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 pointer-events-none" />

                 <div className="flex justify-between items-end">
                   <p className="text-[10px] font-mono text-indigo-400">NEURAL_SYNC</p>
                   <p className="text-lg font-black text-white">{Math.max(72, sectorProgress)}%</p>
                 </div>

                 <div className="space-y-2">
                   <SkillBar label="LOGIC" progress={logicProgress} color="bg-emerald-500" />
                   <SkillBar label="SYNTAX" progress={syntaxProgress} color="bg-indigo-500" />
                   <SkillBar label="LOOPS" progress={loopsProgress} color="bg-amber-500" />
                 </div>

                 <div className="pt-2 border-t border-white/5 flex gap-4">
                   <div className="text-center">
                     <p className="text-[8px] text-slate-500">STREAK</p>
                     <p className="text-xs font-bold text-orange-400">{user?.progress?.currentStreak ?? 0}D</p>
                   </div>
                   <div className="text-center">
                     <p className="text-[8px] text-slate-500">RANK</p>
                     <p className="text-xs font-bold text-blue-400">#42</p>
                   </div>
                 </div>
               </div>

               {/* Profile Link */}
               <Link
                 href="/profile"
                 className="w-full pt-4 border-t border-white/10 flex items-center justify-between hover:bg-white/5 transition-colors p-2 rounded-xl"
               >
                 <div className="flex items-center gap-3">
                   {user?.avatar ? (
                     <img src={user.avatar} alt="User Avatar" className="h-8 w-8 rounded-full border border-white/10" />
                   ) : (
                     <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-xs text-white font-bold">
                       {user?.displayName?.[0] || "U"}
                     </div>
                   )}
                   <div>
                     <p className="text-xs font-bold text-white uppercase">{user?.displayName || "User"}</p>
                     <p className="text-[9px] text-emerald-500 font-mono italic">VIEW CADET FILE</p>
                   </div>
                 </div>
               </Link>

               {/* Disconnect */}
               <button 
                 onClick={() => signOut()}
                 className="flex items-center gap-3 w-full rounded-xl transition-all hover:bg-red-500/10 hover:text-red-400 group p-2 px-3"
               >
                 <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-xs text-white font-bold">
                   <LogOut size={12} />
                 </div>
               
                 <div className="flex-1 text-left overflow-hidden">
                   <div className="text-[10px] font-bold text-white uppercase truncate">{t.sidebar.disconnect.toUpperCase()}</div>
                   <div className="text-[9px] font-mono text-slate-500">SESSION_END</div>
                 </div>
               </button>
             </div>
        </div>
      </motion.aside>

      {/* 3. Backdrop (Optional): Darkens screen slightly when sidebar is expanded but NOT pinned */}
      <AnimatePresence>
        {isVisible && !isPinned && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </>
  );
}

const SkillBar = ({ label, progress, color }: { label: string; progress: number; color: string }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[8px] font-mono text-slate-500 uppercase">
      <span>{label}</span>
      <span>{progress}%</span>
    </div>
    <div className="h-1 w-full bg-white/5 overflow-hidden">
      <div className={`h-full ${color} transition-all duration-1000`} style={{ width: `${progress}%` }} />
    </div>
  </div>
);
