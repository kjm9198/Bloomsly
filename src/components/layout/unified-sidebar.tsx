'use client';

import { motion } from "framer-motion";
import { Compass, Gamepad2, User, LayoutDashboard, ShieldAlert, ChevronLeft, ChevronRight, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GlitchBrandLogo from "@/components/layout/glitch-brand-logo";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useSidebar } from "@/providers/sidebar-provider";

export function UnifiedSidebar() {
  const pathname = usePathname();
  const { user } = useCurrentUser();
  const { isCollapsed, setIsCollapsed, toggle } = useSidebar();
  
  const navItems = [
    { 
      icon: LayoutDashboard, 
      label: "Dashboard", 
      href: "/dashboard" 
    },
    { 
      icon: Compass, 
      label: "Missions", 
      href: "/missions" 
    },
    { 
      icon: Gamepad2, 
      label: "Game Hub", 
      href: "/game-hub" 
    },
    { 
      icon: User, 
      label: "Profile", 
      href: "/profile" 
    },
  ];

  // Add Admin link if user is admin
  if (user?.role === 'admin') {
    navItems.push({
      icon: ShieldAlert,
      label: "Admin",
      href: "/admin"
    });
  }

  return (
    <motion.aside 
      initial={false}
      animate={{ 
        width: isCollapsed ? 80 : 256,
        transition: { type: "spring", stiffness: 300, damping: 30 }
      }}
      className="fixed left-4 top-4 bottom-4 z-50 flex flex-col rounded-3xl border border-white/10 bg-slate-950/60 backdrop-blur-2xl shadow-2xl overflow-hidden"
    >
      {/* 1. Brand Section */}
      <div className="p-6 pb-2 relative flex items-center h-20 overflow-hidden">
        {isCollapsed ? (
             <div className="min-w-[40px] h-10 w-10 bg-purple-600 rounded-lg flex items-center justify-center font-black text-white shadow-[0_0_15px_rgba(147,51,234,0.5)] text-xl border border-white/20">S</div>
        ) : (
             <GlitchBrandLogo />
        )}
      </div>
      
      {/* Retract Toggle Button */}
      <button 
        onClick={toggle}
        className="absolute -right-0 top-[4.5rem] bg-purple-600/20 hover:bg-purple-600/40 p-1 rounded-l-md border-y border-l border-white/10 transition-colors z-50 text-purple-200"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* 2. Main Navigation */}
      <nav className="flex-1 space-y-2 px-3 mt-4">
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.href) || (item.href === '/dashboard' && pathname === '/');
          return (
            <Link key={item.href} href={item.href}>
              <div 
                className={`group relative flex items-center p-3 rounded-2xl cursor-pointer transition-all overflow-hidden
                ${isActive ? 'bg-purple-600/20 text-white shadow-[inset_0_0_10px_rgba(147,51,234,0.2)] border border-purple-500/20' : 'text-slate-500 hover:bg-white/5 hover:text-white border border-transparent'}`}
              >
                {isActive && !isCollapsed && (
                  <motion.div 
                    layoutId="activeSideGlow" 
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-purple-500 shadow-[0_0_15px_#a855f7]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
                
                <item.icon className={`relative z-10 h-5 w-5 shrink-0 transition-colors ${isActive ? 'text-purple-400' : 'text-slate-500 group-hover:text-white'}`} />
                
                {!isCollapsed && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`relative z-10 ml-4 text-xs font-bold uppercase tracking-widest whitespace-nowrap overflow-hidden ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`}
                  >
                    {item.label}
                  </motion.span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* 3. Decoupled ID Card Section */}
      <div className="m-3 mt-auto">
        <Link href="/profile">
          <div className={`
             rounded-2xl border border-white/5 bg-white/5 p-3 backdrop-blur-md hover:bg-white/10 transition-all cursor-pointer group relative overflow-hidden
             ${isCollapsed ? 'justify-center flex' : ''}
          `}>
             {!isCollapsed && (
                <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-purple-500/20 blur-xl rounded-full group-hover:bg-purple-500/30 transition-all" />
             )}
            
            <div className="flex items-center gap-3 relative z-10">
              <div className="h-10 w-10 shrink-0 rounded-full bg-linear-to-br from-purple-500 to-blue-500 p-0.5 group-hover:shadow-[0_0_10px_rgba(168,85,247,0.5)] transition-shadow">
                 <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                    <span className="text-white font-bold text-xs">
                        {user?.displayName?.charAt(0).toUpperCase() || 'S'}
                    </span>
                 </div>
              </div>
              
              {!isCollapsed && (
                  <div className="overflow-hidden min-w-0 flex-1">
                    <p className="text-xs font-bold text-white uppercase tracking-tighter truncate">
                        {user?.displayName || 'Student'}
                    </p>
                    <p className="text-[10px] text-purple-400 font-mono flex items-center gap-1">
                       <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                       SEC_LVL_{Math.floor((user?.progress?.totalXP || 0) / 1000) + 1 || '01'}
                    </p>
                  </div>
              )}
            </div>
          </div>
        </Link>
      </div>
    </motion.aside>
  );
}
