import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'right';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'right' && 'ml-auto text-right md:text-right',
        className,
      )}
    >
      <span className={cn('eyebrow', align === 'right' && 'flex-row-reverse')}>{eyebrow}</span>
      <h2 className="section-title display mt-7 text-ivory">{title}</h2>
      {description ? (
        <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/60 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
