"use client";

import { useRef, useEffect } from "react";

interface UseMarqueeOptions {
  /** Pixels per frame — higher = faster (default: 0.5 = ~30px/s at 60fps) */
  speed?: number;
}

interface UseMarqueeReturn {
  trackRef: React.RefObject<HTMLDivElement | null>;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onTouchStart: () => void;
  onTouchEnd: () => void;
}

/**
 * useMarquee — RAF-based infinite horizontal scroll.
 *
 * Works by translating the track element in pixels per frame.
 * The track must contain content duplicated 2× side by side; when the
 * translate reaches -50% of scrollWidth the position resets to 0,
 * creating a seamless loop.
 *
 * Uses `requestAnimationFrame` (native browser API — no animation lib).
 * Respects `prefers-reduced-motion`: if active, the track stays static.
 */
export function useMarquee({
  speed = 0.5,
}: UseMarqueeOptions = {}): UseMarqueeReturn {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function tick() {
      if (!pausedRef.current) {
        posRef.current -= speed;

        // Reset when we've scrolled exactly half (the duplicate half)
        const halfWidth = track!.scrollWidth / 2;
        if (Math.abs(posRef.current) >= halfWidth) {
          posRef.current = 0;
        }

        track!.style.transform = `translateX(${posRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed]);

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  return {
    trackRef,
    onMouseEnter: pause,
    onMouseLeave: resume,
    onTouchStart: pause,
    onTouchEnd: resume,
  };
}
