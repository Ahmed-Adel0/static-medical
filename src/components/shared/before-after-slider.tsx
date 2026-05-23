'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel?: string;
  beforeFilter?: string;
  afterFilter?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  beforeFilter = 'none',
  afterFilter = 'none',
  className,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative w-full aspect-[4/3] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-border/50 group',
        className,
      )}
      onMouseDown={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* After Image (Background) */}
      <Image
        src={afterSrc}
        alt="After"
        fill
        sizes="(max-width: 768px) 100vw, 500px"
        className="object-cover"
        style={{ filter: afterFilter }}
        draggable={false}
      />
      {afterLabel ? (
        <span className="absolute bottom-3 end-3 z-10 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
          {afterLabel}
        </span>
      ) : null}

      {/* Before Image (Foreground overlay) */}
      <div
        className="absolute inset-y-0 start-0 right-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt="Before"
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover"
          style={{ filter: beforeFilter }}
          draggable={false}
        />
        <span className="absolute bottom-3 start-3 z-10 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
          {beforeLabel}
        </span>
      </div>

      {/* Divider line and handle */}
      <div
        className="absolute inset-y-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-primary flex items-center justify-center shadow-lg pointer-events-none transition-transform duration-200 group-hover:scale-110">
          <div className="flex gap-0.5 text-primary">
            <span className="w-1.5 h-1.5 border-l-2 border-b-2 border-primary rotate-45 transform translate-x-0.5" />
            <span className="w-1.5 h-1.5 border-r-2 border-t-2 border-primary rotate-45 transform -translate-x-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
