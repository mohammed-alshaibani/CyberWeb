import GlitchText from './GlitchText';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'start' | 'center';
  className?: string;
  titleVariant?: 'accent' | 'secondary' | 'tertiary' | 'foreground';
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
  titleVariant = 'accent',
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-16', align === 'center' ? 'text-center' : 'text-start', className)}>
      {eyebrow && (
        <span className="inline-block font-tech text-xs uppercase tracking-[0.3em] text-cyber-accentSecondary mb-4">
          [{eyebrow}]
        </span>
      )}
      <GlitchText
        text={title}
        as="h2"
        variant={titleVariant}
        className="text-4xl md:text-5xl font-black"
        animate={false}
      />
      {description && (
        <p className="mt-4 text-cyber-mutedForeground max-w-2xl mx-auto leading-relaxed tracking-wide">
          {description}
        </p>
      )}
    </div>
  );
}
