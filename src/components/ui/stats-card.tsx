import React from 'react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  bgColor?: string;
  className?: string;
}

export function StatsCard({ 
  icon, 
  value, 
  label, 
  bgColor = 'bg-gradient-to-br from-blue-50 to-blue-100',
  className 
}: StatsCardProps) {
  return (
    <div
      className={cn(
        bgColor,
        'rounded-xl p-6 border border-blue-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200'
      )}
    >
      <div className="flex items-center gap-4">
        <span className="text-4xl">{icon}</span>
        <div className="flex-1">
          <p className="text-3xl font-bold text-foreground">{value}</p>
          <p className="text-sm text-muted-foreground mt-1">{label}</p>
        </div>
      </div>
    </div>
  );
}
