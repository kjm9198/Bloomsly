"use client";

import { UIProvider, useUI } from "@/context/UIContext";
import Sidebar from "@/components/layout/sidebar";
import { usePathname } from "next/navigation";
import { SproutBot } from "@/components/missions/interactive/sprout-bot";

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { isPinned } = useUI();
  const pathname = usePathname();

  // Show SproutBot ONLY on individual mission/game pages (not hub pages)
  const showBot = pathname?.startsWith('/missions/') || pathname?.startsWith('/game-hub/');

  return (
    <div className="flex min-h-screen w-full bg-slate-950">
      <Sidebar />
      <main
        className="flex-1 w-full transition-all duration-300 ease-in-out relative"
        style={{ paddingLeft: isPinned ? "280px" : "0px" }}
      >
        {children}
        {showBot && <SproutBot />}
      </main>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UIProvider>
      <DashboardContent>{children}</DashboardContent>
    </UIProvider>
  );
}
