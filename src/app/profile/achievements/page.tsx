"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UnifiedSidebar } from "@/components/layout/unified-sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { useCurrentUser, useProgress } from "@/hooks/use-current-user";
import { Trophy, Star, Target, Zap, Gem, Sparkles, Crown, Rocket, Flame, ArrowLeft, Lock } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useI18n } from "@/providers/i18n-provider";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useRef } from "react";

// Achievement icon types
type AchievementIconType = 'star' | 'trophy' | 'target' | 'rocket' | 'flame' | 'crown' | 'zap' | 'gem' | 'sparkles';

// Achievement definitions
const ACHIEVEMENT_DISPLAY: Record<string, { iconType: AchievementIconType; name: string; description: string; requirement: string }> = {
  "first-star": { iconType: "star", name: "First Star", description: "Earn your first star", requirement: "Complete any level with 1 star" },
  "10-stars": { iconType: "star", name: "Star Collector", description: "Collect 10 stars", requirement: "Earn 10 stars total" },
  "25-stars": { iconType: "star", name: "Star Master", description: "Collect 25 stars", requirement: "Earn 25 stars total" },
  "50-stars": { iconType: "sparkles", name: "Star Legend", description: "Collect 50 stars", requirement: "Earn 50 stars total" },
  "100-stars": { iconType: "trophy", name: "Star Champion", description: "Collect 100 stars", requirement: "Earn 100 stars total" },
  "first-level": { iconType: "target", name: "First Steps", description: "Complete your first level", requirement: "Complete 1 level" },
  "5-levels": { iconType: "rocket", name: "Getting Started", description: "Complete 5 levels", requirement: "Complete 5 levels total" },
  "10-levels": { iconType: "flame", name: "On a Roll", description: "Complete 10 levels", requirement: "Complete 10 levels total" },
  "25-levels": { iconType: "crown", name: "Level Master", description: "Complete 25 levels", requirement: "Complete 25 levels total" },
  "first-optimal": { iconType: "zap", name: "Efficiency Expert", description: "Complete a level with optimal moves", requirement: "Beat a level in minimum moves" },
  "5-optimal": { iconType: "gem", name: "Optimization Pro", description: "Complete 5 levels with optimal moves", requirement: "Get optimal on 5 levels" },
  "first-perfect": { iconType: "sparkles", name: "Perfect Score", description: "Get 3 stars with optimal moves", requirement: "3★ + Optimal on 1 level" },
};

// Helper component to render achievement icons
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
  };
  const IconComponent = iconMap[type] || Star;
  return <IconComponent className={className} />;
}

// Magnetic hover effect hook
function useMagneticHover() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.1);
    y.set((e.clientY - centerY) * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, springX, springY, handleMouseMove, handleMouseLeave };
}

export default function AchievementsPage() {
  const { user, isLoading } = useCurrentUser();
  const progress = useProgress();
  const { t } = useI18n();
  
  // Fetch real game stats from Convex
  const gameStats = useQuery(api.functions.getUserGameStats, { gameId: "code-playground" });

  const userBadges = gameStats?.achievements?.map(a => a.achievementId) || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
          <p className="text-slate-400">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <UnifiedSidebar />
      </div>
      
      {/* Mobile Navigation */}
      <MobileNav />
      
      <main className="flex-1 overflow-y-auto pt-16 pb-20 lg:pt-0 lg:pb-0">
        <div className="p-4 lg:p-6 max-w-[1600px] mx-auto">
          
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="sm" asChild className="text-slate-400 hover:text-white hover:bg-white/10">
              <Link href="/profile" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                {t.achievements.backToProfile}
              </Link>
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-black text-white flex items-center gap-3">
                <Trophy className="w-8 h-8 text-amber-500" />
                {t.achievements.allAchievements}
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                {userBadges.length} {t.common.of} {Object.keys(ACHIEVEMENT_DISPLAY).length} {t.achievements.unlocked}
              </p>
            </div>
            <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-300 border-0 px-4 py-2">
              {Math.round((userBadges.length / Object.keys(ACHIEVEMENT_DISPLAY).length) * 100)}% {t.lessons.completed}
            </Badge>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {Object.entries(ACHIEVEMENT_DISPLAY).map(([id, achievement]) => {
              const isUnlocked = userBadges.includes(id);
              return (
                <AchievementCard
                  key={id}
                  achievementId={id}
                  achievement={achievement}
                  isUnlocked={isUnlocked}
                  t={t}
                />
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

// Achievement Card Component
function AchievementCard({ achievementId, achievement, isUnlocked, t }: { achievementId: string; achievement: { iconType: AchievementIconType; name: string; description: string; requirement: string }; isUnlocked: boolean; t: any }) {
  const magnetic = useMagneticHover();
  
  // Map achievement IDs to translation keys
  const achievementTranslations: Record<string, { name: string; description: string; requirement: string }> = {
    "first-star": t.achievements.firstStar,
    "10-stars": t.achievements.starCollector,
    "25-stars": t.achievements.starMaster,
    "50-stars": t.achievements.starLegend,
    "100-stars": t.achievements.starChampion,
    "first-level": t.achievements.firstSteps,
    "5-levels": t.achievements.gettingStarted,
    "10-levels": t.achievements.onARoll,
    "25-levels": t.achievements.levelMaster,
    "first-optimal": t.achievements.efficiencyExpert,
    "5-optimal": t.achievements.optimizationPro,
    "first-perfect": t.achievements.perfectScore,
  };
  
  const localizedAchievement = achievementTranslations[achievementId] || achievement;
  
  return (
    <motion.div
      ref={magnetic.ref}
      onMouseMove={magnetic.handleMouseMove}
      onMouseLeave={magnetic.handleMouseLeave}
      style={{ x: magnetic.springX, y: magnetic.springY }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, y: -4 }}
      className={`backdrop-blur-md border rounded-2xl p-4 transition-all cursor-pointer ${
        isUnlocked 
          ? 'bg-linear-to-br from-yellow-400/10 to-amber-400/10 border-yellow-500/30' 
          : 'bg-white/5 border-white/10'
      }`}
    >
      <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl flex items-center justify-center ${
        isUnlocked
          ? 'bg-linear-to-br from-yellow-400 to-amber-500'
          : 'bg-slate-700/50'
      }`}>
        {isUnlocked ? (
          <AchievementIcon type={achievement.iconType} className="w-8 h-8 text-white" />
        ) : (
          <Lock className="w-8 h-8 text-slate-500" />
        )}
      </div>
      
      <h3 className={`font-black text-sm text-center mb-1 ${
        isUnlocked ? 'text-yellow-400' : 'text-slate-500'
      }`}>
        {localizedAchievement.name}
      </h3>
      
      <p className={`text-xs text-center mb-2 ${
        isUnlocked ? 'text-slate-300' : 'text-slate-600'
      }`}>
        {localizedAchievement.description}
      </p>
      
      <div className={`text-[10px] text-center px-2 py-1 rounded-lg ${
        isUnlocked 
          ? 'bg-yellow-500/20 text-yellow-300' 
          : 'bg-slate-800/50 text-slate-500'
      }`}>
        {localizedAchievement.requirement}
      </div>
      
      {isUnlocked && (
        <motion.div
          className="absolute top-2 right-2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
            <Trophy className="w-3 h-3 text-white" />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
