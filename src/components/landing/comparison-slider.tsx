"use client";

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronsLeftRight } from 'lucide-react';

export function ComparisonSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const exteriorImage = PlaceHolderImages.find((img) => img.id === 'slider-exterior');
  const interiorImage = PlaceHolderImages.find((img) => img.id === 'slider-interior');

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(false);
  };
  
  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };
  
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsDragging(false);
  };
  
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };


  if (!exteriorImage || !interiorImage) return null;

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">
            Un'Eleganza Nascosta
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Trascina per scoprire la trasformazione dalla bellezza rustica del nostro esterno al lusso raffinato delle nostre suite.
          </p>
        </div>
        <div
          ref={containerRef}
          className="relative w-full max-w-4xl mx-auto aspect-[16/9] rounded-lg overflow-hidden select-none cursor-e-resize"
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchMove={handleTouchMove}
        >
          <Image
            src={exteriorImage.imageUrl}
            alt={exteriorImage.description}
            fill
            className="object-cover"
            data-ai-hint={exteriorImage.imageHint}
            priority
          />
          <div
            className="absolute top-0 left-0 right-0 bottom-0 w-full h-full overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <Image
              src={interiorImage.imageUrl}
              alt={interiorImage.description}
              fill
              className="object-cover"
              data-ai-hint={interiorImage.imageHint}
              priority
            />
          </div>
          <div
            className="absolute top-0 bottom-0 w-1 bg-primary-foreground/80 cursor-ew-resize"
            style={{ left: `calc(${sliderPosition}% - 2px)` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-primary-foreground/80 text-primary flex items-center justify-center pointer-events-none">
              <ChevronsLeftRight />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
