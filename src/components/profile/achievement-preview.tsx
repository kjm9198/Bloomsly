"use client";
import Link from "next/link";
import { ChevronRight, Shield } from "lucide-react";
import AchievementCard from "./achievement-card";
import { Button } from "@/components/ui/button";

// Achievement icon types
type AchievementIconType = 'star' | 'trophy' | 'target' | 'rocket' | 'flame' | 'crown' | 'zap' | 'gem' | 'sparkles' | 'shield';

// Helper component to render achievement icons (reused from page logic)
// In a full refactor, this should be its own exportable component
import { Trophy, Star, Target, Zap, Gem, Sparkles, Crown, Rocket, Flame } from "lucide-react";

function AchievementIcon({ type, className }: { type: AchievementIconType; className?: string }) {
  const iconMap = {
    star: Star,
    trophy: Trophy,
    target: Target,
    rocket: Rocket,
    flame: Flame,
    crown: Crown,
    zap: Zap,
    gem: Gem,
    sparkles: Sparkles,
    shield: Shield,
  };
  const IconComponent = iconMap[type] || Star;
  return <IconComponent className={className} />;
}

interface AchievementPreviewProps {
    badges: string[];
    achievementDisplay: Record<string, { iconType: AchievementIconType; name: string }>;
}

export default function AchievementPreview({ badges, achievementDisplay }: AchievementPreviewProps) {
  // Display more badges now, e.g., top 14
  const displayBadges = badges.slice(0, 14);
  const totalSlots = 14;

  return (
    <div className="bg-slate-900/30 rounded-2xl border border-white/5 p-3 backdrop-blur-md h-full flex flex-col">
      <div className="flex justify-between items-center mb-2 shrink-0">
        <h3 className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">Neural Trophies</h3>
        <Link href="/achievements">
            <Button variant="ghost" size="sm" className="h-5 px-2 text-[9px] font-bold text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 gap-1">
                FULL ARCHIVE <ChevronRight className="w-3 h-3" />
            </Button>
        </Link>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-7 gap-2">
            {/* Render unlocked badges */}
            {displayBadges.map((badgeId) => {
                const badgeDef = achievementDisplay[badgeId] || { name: 'Unknown', iconType: 'star' as AchievementIconType };
                return (
                    <div key={badgeId} className="aspect-square bg-slate-800/50 rounded-lg flex items-center justify-center border border-white/5 group relative cursor-help">
                        {/* Tooltip on hover */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 border border-purple-500/30 text-[9px] text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
                            {badgeDef.name}
                        </div>
                        <AchievementIcon type={badgeDef.iconType} className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                    </div>
                );
            })}

            {/* Render slots for remaining */}
            {Array.from({ length: Math.max(0, totalSlots - displayBadges.length) }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square bg-white/5 rounded-lg border border-white/5 flex items-center justify-center">
                    <Shield className="w-3 h-3 text-slate-800" />
                </div>
            ))}
          </div>
      </div>
    </div>
  );
}
