import React from 'react';
import { cn } from '@/lib/utils';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  variant?: 'ghost' | 'outlined' | 'solid';
  size?: 'sm' | 'md' | 'lg';
}

export function IconButton({ 
  icon, 
  variant = 'ghost',
  size = 'md',
  className,
  ...props 
}: IconButtonProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-10 h-10 text-xl',
    lg: 'w-12 h-12 text-2xl',
  };

  const variantClasses = {
    ghost: 'hover:bg-muted text-muted-foreground hover:text-foreground',
    outlined: 'border border-border text-muted-foreground hover:bg-muted',
    solid: 'bg-muted text-muted-foreground hover:bg-accent',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg transition-all duration-200',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {icon}
    </button>
  );
}
