import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  className?: string;
  barClassName?: string;
}

export function ProgressBar({ 
  value, 
  max = 100, 
  className,
  barClassName 
}: ProgressBarProps) {
  const percentage = (value / max) * 100;

  return (
    <div className={cn('w-full bg-muted rounded-full h-2 overflow-hidden', className)}>
      <div
        className={cn(
          'bg-blue-500 h-full rounded-full transition-all duration-500 ease-out',
          barClassName
        )}
        style={{ width: `${Math.min(percentage, 100)}%` }}
      />
    </div>
  );
}

interface ProgressWithLabelProps extends ProgressBarProps {
  label?: string;
  percentage?: boolean;
}

export function ProgressWithLabel({ 
  value, 
  max = 100, 
  label,
  percentage = true,
  className,
  barClassName 
}: ProgressWithLabelProps) {
  const percentValue = (value / max) * 100;

  return (
    <div className={className}>
      {(label || percentage) && (
        <div className="flex items-center justify-between mb-2">
          {label && <span className="text-sm font-medium text-card-foreground">{label}</span>}
          {percentage && <span className="text-sm text-muted-foreground">{Math.round(percentValue)}%</span>}
        </div>
      )}
      <ProgressBar value={value} max={max} barClassName={barClassName} />
    </div>
  );
}
