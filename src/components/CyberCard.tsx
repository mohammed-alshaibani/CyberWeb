import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface CyberCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'terminal' | 'holographic';
  hoverEffect?: boolean;
}

export default function CyberCard({
  children,
  className,
  variant = 'default',
  hoverEffect = true,
}: CyberCardProps) {
  const baseClasses =
    'cyber-chamfer transition-all duration-300 relative overflow-hidden';

  const variantClasses = {
    default: cn(
      'bg-cyber-card border border-cyber-border',
      hoverEffect && 'hover:-translate-y-1 hover:border-cyber-accent hover:shadow-neon'
    ),
    terminal: cn(
      'bg-cyber-background border border-cyber-border',
      hoverEffect && 'hover:-translate-y-1 hover:border-cyber-accent hover:shadow-neon'
    ),
    holographic: cn(
      'bg-cyber-muted/30 border border-cyber-accent/30 backdrop-blur-sm shadow-neon-sm',
      hoverEffect && 'hover:shadow-neon-lg hover:border-cyber-accent/60'
    ),
  };

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      {variant === 'terminal' && (
        <div className="flex items-center gap-2 px-4 pt-3 pb-2 border-b border-cyber-border">
          <span className="w-3 h-3 rounded-full bg-[#ff3366]" />
          <span className="w-3 h-3 rounded-full bg-[#ffcc00]" />
          <span className="w-3 h-3 rounded-full bg-cyber-accent" />
          <span className="ml-auto font-tech text-xs text-cyber-mutedForeground uppercase tracking-widest">
            sys.term.v2
          </span>
        </div>
      )}
      {variant === 'holographic' && (
        <>
          <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyber-accent" />
          <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyber-accent" />
          <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyber-accent" />
          <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyber-accent" />
        </>
      )}
      <div className={variant === 'terminal' ? 'p-4 pt-4' : 'p-6'}>{children}</div>
    </div>
  );
}
