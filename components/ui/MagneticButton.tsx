"use client";

import { useRef, useCallback } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  id?: string;
}

/**
 * MagneticButton — button that drifts toward the cursor within a radius.
 * Uses CSS custom props (--tx, --ty) — zero useState, zero re-renders.
 */
export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  download,
  target,
  rel,
  type = "button",
  id,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const RADIUS = 80;
  const STRENGTH = 0.35;

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < RADIUS) {
      const tx = dx * STRENGTH;
      const ty = dy * STRENGTH;
      el.style.setProperty("--tx", `${tx}px`);
      el.style.setProperty("--ty", `${ty}px`);
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = btnRef.current;
    if (!el) return;
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
  }, []);

  const commonProps = {
    ref: btnRef,
    className: `magnetic-btn ${className}`,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    id,
  };

  if (href) {
    return (
      <a
        {...(commonProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        ref={btnRef as React.Ref<HTMLAnchorElement>}
        href={href}
        download={download}
        target={target}
        rel={rel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      {...(commonProps as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      ref={btnRef as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
