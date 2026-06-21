import { cn } from '@/lib/utils';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
  variant?: 'accent' | 'secondary' | 'tertiary' | 'foreground';
  animate?: boolean;
}

export default function GlitchText({
  text,
  className,
  as: Tag = 'h1',
  variant = 'accent',
  animate = true,
}: GlitchTextProps) {
  const variantClasses = {
    accent: 'text-cyber-accent',
    secondary: 'text-cyber-accentSecondary',
    tertiary: 'text-cyber-accentTertiary',
    foreground: 'text-cyber-foreground',
  };

  const glowClasses = {
    accent: 'neon-text',
    secondary: 'neon-text-secondary',
    tertiary: 'neon-text-tertiary',
    foreground: '',
  };

  return (
    <Tag
      data-text={text}
      className={cn(
        'relative inline-block font-orbitron uppercase tracking-widest',
        variantClasses[variant],
        glowClasses[variant],
        animate && 'cyber-glitch',
        className
      )}
    >
      {text}
    </Tag>
  );
}
