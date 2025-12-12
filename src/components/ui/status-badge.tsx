import React from 'react';
import { cn } from '@/lib/utils';

type StatusType = 'available' | 'in-progress' | 'completed' | 'locked';

const statusStyles: Record<StatusType, string> = {
  available: 'bg-blue-50 text-blue-700 border border-blue-200',
  'in-progress': 'bg-amber-50 text-amber-700 border border-amber-200',
  completed: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  locked: 'bg-muted text-muted-foreground border border-border',
};

interface StatusBadgeProps {
  status: StatusType;
  label: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
        statusStyles[status],
        className
      )}
    >
      {label}
    </span>
  );
}

interface StatusIndicatorProps {
  status: StatusType;
  size?: 'sm' | 'md' | 'lg';
}

export function StatusIndicator({ status, size = 'md' }: StatusIndicatorProps) {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const colorClasses = {
    available: 'bg-blue-500',
    'in-progress': 'bg-amber-500',
    completed: 'bg-emerald-500',
    locked: 'bg-muted',
  };

  return (
    <div className={cn('rounded-full', sizeClasses[size], colorClasses[status])} />
  );
}
