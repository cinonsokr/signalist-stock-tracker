"use client"
import React from 'react';
import { cn } from '@/lib/utils';

interface SlideNumberProps {
  data: any[];
  current: number;
  className?: string;
}

export const SlideNumber: React.FC<SlideNumberProps> = ({
  data,
  current,
  className
}) => {
  const totalSlides = data.length;
  const displayCurrent = Math.min(Math.max(current + 1, 1), totalSlides);

  return (
    <div className={cn('text-white font-caption1', className)}>
      {String(displayCurrent).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
    </div>
  );
};
