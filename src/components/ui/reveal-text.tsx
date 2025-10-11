import React from 'react';
import { cn } from '@/lib/utils';

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  revealLine?: boolean;
  trigger?: boolean;
}

export const RevealText: React.FC<RevealTextProps> = ({
  children,
  className,
  revealLine = true,
  trigger = true
}) => {
  return (
    <div className={cn('overflow-hidden', className)}>
      <div className={cn('line', revealLine ? 'block' : '')}>
        {children}
      </div>
    </div>
  );
};
