import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  badge?: string;
  title: string | React.ReactNode;
  subtitle?: string;
  description?: string;
  theme?: 'dark' | 'light';
  as?: 'h1' | 'h2';
  className?: string;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  description,
  theme = 'light',
  as: Tag = 'h2',
  className,
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  const badgeText = isDark ? 'text-foreground' : 'text-foreground/70';
  const badgeBg = isDark
    ? 'bg-foreground/10 border border-foreground/20'
    : 'bg-primary/10 border border-primary/20';
  const subtitleColor = isDark ? 'text-foreground/90' : 'text-foreground/80';
  const descriptionColor = isDark ? 'text-foreground/70' : 'text-foreground/70';


  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center space-y-3',
        className
      )}
    >
      <Tag
        className={cn(
          'text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground',
        )}
      >
        {title}
      </Tag>

      {subtitle && (
        <p className={cn('text-base sm:text-lg font-medium max-w-xl mt-2', subtitleColor)}>
          {subtitle}
        </p>
      )}

      {/* Description */}
      {description && (
        <p className={cn('text-sm font-medium text-center max-w-xl px-4', descriptionColor)}>
          {description}
        </p>
      )}
    </div>
  );
}
