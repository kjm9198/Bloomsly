'use client';

import { TrackConfig } from '@/types/dashboard';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface HeroSummaryProps {
  activeTrack: TrackConfig;
  currentLevel: number;
  progressPercent: number;
}

export default function HeroSummary({ activeTrack, currentLevel, progressPercent }: HeroSummaryProps) {
  return (
    <div
      className="rounded-2xl p-8 text-white relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${activeTrack.gradientFrom} 0%, ${activeTrack.gradientTo} 100%)`,
      }}
    >
      <div className="relative z-10">
        <h2 className="text-3xl font-bold mb-2">Level {currentLevel}</h2>
        <p className="text-white/90 mb-6">Keep going! You&apos;re making great progress.</p>
        
        {/* Progress bar */}
        <div className="bg-white/20 rounded-full h-2 mb-4 overflow-hidden">
          <div
            className="bg-white h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        
        <p className="text-sm text-white/80 mb-6">{progressPercent}% to next level</p>
        
        <Link
          href="/progress"
          className="inline-flex items-center gap-2 bg-card text-foreground px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
        >
          View Progress
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-card rounded-full -translate-y-32 translate-x-32" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-card rounded-full translate-y-24 -translate-x-24" />
      </div>
    </div>
  );
}
