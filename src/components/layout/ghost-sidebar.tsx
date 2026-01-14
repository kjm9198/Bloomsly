"use client";
import { motion } from "framer-motion";
import { LayoutDashboard, Target, Trophy, Settings, LogOut } from "lucide-react";
import Link from "next/link";

export default function GhostSidebar() {
  return (
    <>
      {/* Invisible Trigger Zone: Hovering here reveals the menu */}
      <div className="fixed left-0 top-0 bottom-0 w-4 z-[60] group" />

      <motion.aside
        initial={{ x: -280 }}
        whileHover={{ x: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="fixed left-0 top-0 bottom-0 w-64 z-[70] bg-slate-950/80 backdrop-blur-2xl border-r border-white/10 p-6 flex flex-col shadow-[20px_0_50px_rgba(0,0,0,0.5)]"
      >
        <div className="mb-10 px-2">
          <h2 className="text-xl font-black tracking-tighter text-white italic">SPROUTSLY</h2>
        </div>

        <nav className="flex-1 space-y-4">
          {[
            { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
            { icon: Target, label: "Missions", href: "/missions" },
            { icon: Trophy, label: "Profile", href: "/profile" },
            { icon: Settings, label: "Settings", href: "/settings" },
          ].map((item) => (
            <Link key={item.label} href={item.href} className="flex items-center gap-4 text-slate-400 hover:text-purple-400 transition-colors group">
              <item.icon size={20} className="group-hover:drop-shadow-[0_0_8px_#a855f7]" />
              <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
            </Link>
          ))}
        </nav>

        <button className="flex items-center gap-4 text-slate-500 hover:text-red-400 mt-auto pt-6 border-t border-white/5 transition-colors">
          <LogOut size={20} />
          <span className="text-xs font-bold uppercase tracking-widest">Sign Out</span>
        </button>
      </motion.aside>
    </>
  );
}
