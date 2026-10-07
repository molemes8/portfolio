import { useEffect, useRef } from "react";

/**
 * useInView — Intersection Observer hook
 * Adds `is-visible` class to the ref element when it enters the viewport.
 * @param threshold   Fraction of element visible before triggering (default 0.15)
 * @param rootMargin  IntersectionObserver rootMargin (default "-80px")
 */
export function useInView<T extends HTMLElement>(
  threshold = 0.15,
  rootMargin = "-80px"
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}
