"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUI } from "@/context/UIContext";
import { LayoutDashboard, Target, Settings, Pin, PinOff, LogOut, Gamepad2, ShieldAlert, Activity } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useClerk } from "@clerk/nextjs";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { useI18n } from "@/providers/i18n-provider";

// Group Component for Hierarchy
const SidebarGroup = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-2 pt-6 first:pt-2 flex flex-col gap-1">
    <p className="px-4 text-[10px] font-mono font-bold text-slate-600 tracking-[0.3em] uppercase mb-2">
      {label}
    </p>
    <div>{children}</div>
  </div>
);

// Individual Link Component
const SidebarLink = ({ icon: Icon, label, href, active }: { icon: React.ElementType, label: string, href: string, active: boolean }) => {
  return (
    <Link 
      href={href} 
      className={`
        relative flex items-center gap-4 px-4 py-3 mx-2 rounded-xl transition-all group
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
      
      <Icon size={18} className={`transition-all ${active ? 'text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' : 'group-hover:scale-110'}`} />
      
      <span className={`text-xs font-bold uppercase tracking-widest transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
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
        <div className="flex-1 overflow-y-auto py-8 px-3 space-y-8 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 flex flex-col justify-start">
            
            {/* Operation Hubs */}
            <SidebarGroup label={t.sidebar.operations}>
                <SidebarLink active={pathname === "/dashboard"} icon={LayoutDashboard} label={t.sidebar.commandCenter} href="/dashboard" />
                <SidebarLink active={pathname === "/missions"} icon={Target} label={t.sidebar.missionHub} href="/missions" />
                <SidebarLink active={pathname === "/game-hub"} icon={Gamepad2} label={t.sidebar.gameHub} href="/game-hub" />
            </SidebarGroup>

            {/* Scale spacing to fill middle */}
            <div className="flex-1 flex flex-col justify-center gap-8">
              {/* Personal Systems */}
              <SidebarGroup label={t.sidebar.neuralData}>
                  <SidebarLink active={pathname === "/profile"} icon={Activity} label={t.sidebar.skillMatrix} href="/profile" />
              </SidebarGroup>

              {/* System Configuration */}
              <SidebarGroup label={t.sidebar.system}>
                  <SidebarLink active={pathname === "/settings"} icon={Settings} label={t.sidebar.settings} href="/settings" />
                  <SidebarLink active={pathname === "/admin"} icon={ShieldAlert} label={t.sidebar.adminConsole} href="/admin" />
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

           <div className="p-4">
               <button 
                    onClick={() => signOut()}
                    className="flex items-center gap-3 w-full rounded-xl transition-all hover:bg-red-500/10 hover:text-red-400 group p-2 px-3"
                >
                    {user?.avatar ? (
                        <img src={user.avatar} alt="User Avatar" className="h-8 w-8 rounded-full border border-white/10 group-hover:border-red-500/30" />
                    ) : (
                        <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-xs text-white font-bold">
                             {user?.displayName?.[0] || "U"}
                        </div>
                    )}
                    
                    <div className="flex-1 text-left overflow-hidden">
                        <div className="text-[10px] font-bold text-white uppercase truncate">{user?.displayName || "User"}</div>
                        <div className="text-[9px] font-mono text-slate-500 flex items-center gap-1">
                            <LogOut size={10} /> {t.sidebar.disconnect.toUpperCase()}
                        </div>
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
