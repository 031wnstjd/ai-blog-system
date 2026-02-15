'use client';

/**
 * Reading Progress Indicator
 *
 * A smooth, GPU-accelerated scroll progress bar that tracks reading position.
 * Features dual-layer design with gradient fill and passive scroll listeners.
 *
 * Performance optimizations:
 * - Passive scroll event listener for better scrolling performance
 * - GPU-accelerated CSS transforms (scaleX) instead of width changes
 * - Transform-origin left for smooth left-to-right animation
 * - Will-change hint for browser optimization
 * - Cleanup on unmount to prevent memory leaks
 *
 * Design features:
 * - Dual-layer: subtle track + vibrant gradient progress
 * - Blue to cyan gradient for visual depth
 * - Fixed position below header (z-40)
 * - 3px height for visibility without distraction
 * - Smooth transitions with cubic-bezier easing
 */

import { useEffect, useState, useRef } from 'react';

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  useEffect(() => {
    const calculateProgress = () => {
      // Get scroll position and document height
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;

      // Calculate progress: how far user has scrolled (0-100%)
      const scrollableDistance = documentHeight - windowHeight;

      if (scrollableDistance <= 0) {
        setProgress(0);
        return;
      }

      const currentProgress = (scrollTop / scrollableDistance) * 100;
      setProgress(Math.min(Math.max(currentProgress, 0), 100));

      // Set scrolling state for micro-animation
      setIsScrolling(true);

      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // Reset scrolling state after user stops scrolling
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    };

    // Calculate initial progress
    calculateProgress();

    // Add passive scroll listener for better performance
    // Passive listeners allow browser to scroll immediately without waiting for JS
    window.addEventListener('scroll', calculateProgress, { passive: true });

    // Cleanup: remove listener and clear timeout
    return () => {
      window.removeEventListener('scroll', calculateProgress);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      className="fixed left-0 right-0 top-[73px] z-40 h-[3px]"
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
    >
      {/* Background track - subtle, refined */}
      <div className="absolute inset-0 bg-zinc-200/50 dark:bg-zinc-800/50" />

      {/* Progress bar - vibrant gradient with smooth animation */}
      <div
        className={`
          h-full origin-left bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500
          transition-all duration-200 ease-out
          dark:from-blue-500 dark:via-blue-400 dark:to-cyan-400
          ${isScrolling ? 'shadow-[0_0_12px_rgba(59,130,246,0.5)]' : 'shadow-none'}
        `}
        style={{
          // Use transform instead of width for GPU acceleration
          transform: `scaleX(${progress / 100})`,
          // Hint to browser to optimize this property
          willChange: 'transform',
        }}
      />

      {/* Glow effect on active scroll - adds visual feedback */}
      {isScrolling && (
        <div
          className="absolute top-0 h-full origin-left bg-gradient-to-r from-blue-400/30 to-cyan-400/30 blur-sm transition-opacity duration-300"
          style={{
            transform: `scaleX(${progress / 100})`,
            willChange: 'transform',
          }}
        />
      )}
    </div>
  );
}
