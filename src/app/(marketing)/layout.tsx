"use client";

import { UIProvider } from "@/context/UIContext";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UIProvider>
      <div className="min-h-screen w-full bg-[#020205]">
        {children}
      </div>
    </UIProvider>
  );
}
