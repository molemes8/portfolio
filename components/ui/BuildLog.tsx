"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { BUILD_LOG_LINES } from "@/lib/constants";

type Phase = "typing" | "done" | "revealed";

interface Line {
  text: string;
  typed: string;
  check: boolean;
  checkVisible: boolean;
  isLast: boolean;
}

interface BuildLogProps {
  onComplete: () => void;
}

/**
 * BuildLog — character-by-character terminal typing animation.
 *
 * Flow:
 * 1. Each line types out char by char at ~35ms/char
 * 2. Lines with check=true show a ✓ in aqua after typing
 * 3. Last line ("renderizando...") types out, then triggers FLIP morph:
 *    - We measure the last line's bounding rect (First)
 *    - Parent calls onComplete() → H1 mounts at final position (Last)
 *    - We animate the terminal line "flying" to H1 position via CSS transform (Invert-Play)
 *    - The terminal line fades out as H1 fades in — crossfade
 */
export default function BuildLog({ onComplete }: BuildLogProps) {
  const [lines, setLines] = useState<Line[]>([]);
  const [phase, setPhase] = useState<Phase>("typing");
  const lastLineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isAnimating = useRef(false);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  useEffect(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const logLines = BUILD_LOG_LINES.map((l, i) => ({
      text: l.text,
      typed: "",
      check: l.check,
      checkVisible: false,
      isLast: i === BUILD_LOG_LINES.length - 1,
    }));

    let lineIndex = 0;
    let charIndex = 0;
    let delay = 300;

    // Initialize with first line
    setLines(logLines.map((l, i) => (i === 0 ? { ...l, typed: "" } : l)));

    function typeNext() {
      if (lineIndex >= logLines.length) return;

      const currentLine = logLines[lineIndex];

      if (charIndex < currentLine.text.length) {
        charIndex++;
        const typed = currentLine.text.slice(0, charIndex);
        logLines[lineIndex] = { ...currentLine, typed };
        setLines([...logLines]);
        const t = setTimeout(typeNext, 35 + Math.random() * 15);
        timeoutsRef.current.push(t);
      } else {
        // Line done typing
        if (currentLine.check) {
          const t1 = setTimeout(() => {
            logLines[lineIndex] = { ...logLines[lineIndex], checkVisible: true };
            setLines([...logLines]);

            lineIndex++;
            charIndex = 0;
            if (lineIndex < logLines.length) {
              const t2 = setTimeout(typeNext, BUILD_LOG_LINES[lineIndex]?.delay ?? 600);
              timeoutsRef.current.push(t2);
            }
          }, 200);
          timeoutsRef.current.push(t1);
        } else if (currentLine.isLast) {
          // Last line typed — trigger morph after short pause
          const t = setTimeout(() => {
            setPhase("done");
            const t2 = setTimeout(() => {
              setPhase("revealed");
              onComplete();
            }, 50);
            timeoutsRef.current.push(t2);
          }, 600);
          timeoutsRef.current.push(t);
        } else {
          lineIndex++;
          charIndex = 0;
          if (lineIndex < logLines.length) {
            const t = setTimeout(typeNext, BUILD_LOG_LINES[lineIndex]?.delay ?? 600);
            timeoutsRef.current.push(t);
          }
        }
      }
    }

    const t = setTimeout(typeNext, delay);
    timeoutsRef.current.push(t);

    return () => {
      clearAllTimeouts();
      isAnimating.current = false;
    };
  }, [onComplete, clearAllTimeouts]);

  return (
    <div
      ref={containerRef}
      className={`build-log ${phase === "done" || phase === "revealed" ? "build-log--fading" : ""}`}
      aria-label="Terminal de inicialização"
      role="log"
      aria-live="polite"
    >
      <div className="build-log__window-bar" aria-hidden="true">
        <span className="build-log__dot build-log__dot--red" />
        <span className="build-log__dot build-log__dot--yellow" />
        <span className="build-log__dot build-log__dot--green" />
        <span className="build-log__window-title">init.sh</span>
      </div>
      <div className="build-log__body">
        {lines.map((line, i) => (
          <div
            key={i}
            ref={line.isLast ? lastLineRef : undefined}
            className={`build-log__line ${line.isLast ? "build-log__line--last" : ""} ${
              phase !== "typing" && line.isLast ? "build-log__line--morphing" : ""
            }`}
          >
            <span className="build-log__prompt" aria-hidden="true">
              {line.isLast ? "›" : "$"}
            </span>
            <span className="build-log__text">
              {line.typed}
              {!line.isLast || phase === "typing" ? (
                <span className="build-log__cursor" aria-hidden="true" />
              ) : null}
            </span>
            {line.check && line.checkVisible && (
              <span className="build-log__check" aria-label="concluído">✓</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
