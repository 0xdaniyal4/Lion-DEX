import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-3xl border border-slate-800/60 bg-slate-900/50 backdrop-blur-xl shadow-xl text-slate-100',
        className
      )}
      {...props}
    />
  )
);
Card.displayName = 'Card';
