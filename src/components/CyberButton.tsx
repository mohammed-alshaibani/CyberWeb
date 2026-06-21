import { cn } from '@/lib/utils';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface CyberButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'glitch';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export default function CyberButton({
  variant = 'default',
  size = 'md',
  className,
  children,
  ...props
}: CyberButtonProps) {
  const baseClasses =
    'font-mono uppercase tracking-wider transition-all duration-150 cyber-focus cyber-chamfer-sm relative inline-flex items-center justify-center';

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const variantClasses = {
    default:
      'border-2 border-cyber-accent text-cyber-accent bg-transparent hover:bg-cyber-accent hover:text-cyber-background hover:shadow-neon',
    secondary:
      'border-2 border-cyber-accentSecondary text-cyber-accentSecondary bg-transparent hover:bg-cyber-accentSecondary hover:text-cyber-background hover:shadow-neon-secondary',
    outline:
      'border border-cyber-border text-cyber-foreground bg-transparent hover:border-cyber-accent hover:text-cyber-accent hover:shadow-neon-sm',
    ghost:
      'border-0 text-cyber-foreground bg-transparent hover:bg-cyber-accent/10 hover:text-cyber-accent',
    glitch:
      'border-0 bg-cyber-accent text-cyber-background cyber-glitch hover:brightness-110',
  };

  return (
    <button
      className={cn(baseClasses, sizeClasses[size], variantClasses[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
