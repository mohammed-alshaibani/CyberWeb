import { cn } from '@/lib/utils';
import type { InputHTMLAttributes } from 'react';

interface CyberInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function CyberInput({ className, label, ...props }: CyberInputProps) {
  return (
    <div className="relative w-full">
      {label && (
        <label className="block font-tech text-xs uppercase tracking-[0.2em] text-cyber-mutedForeground mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-cyber-accent select-none">
          &gt;
        </span>
        <input
          className={cn(
            'w-full bg-cyber-input border border-cyber-border pr-10 pl-4 py-3',
            'font-mono text-cyber-accent placeholder:text-cyber-mutedForeground',
            'cyber-chamfer-sm cyber-focus transition-all duration-200',
            'focus:border-cyber-accent focus:shadow-neon-sm',
            className
          )}
          {...props}
        />
      </div>
    </div>
  );
}
