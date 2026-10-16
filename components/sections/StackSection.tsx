"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { STACK_TICKER_ITEMS, STACK_CATEGORIES } from "@/lib/constants";
import { useMarquee } from "@/hooks/useMarquee";

/** Duplicate for seamless loop: track scrolls until -50% of its total width */
const TICKER_ITEMS = [...STACK_TICKER_ITEMS, ...STACK_TICKER_ITEMS];

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

function termName(str: string) {
  return str.toLowerCase().replace(/\s+/g, "-");
}

export default function StackSection() {
  const { trackRef, onMouseEnter, onMouseLeave, onTouchStart, onTouchEnd } = useMarquee({ speed: 0.6 });

  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <div className="section-inner">
        <ScrollReveal>
          <div className="section-label">
            <span className="section-label__path">~/stack</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <h2 id="stack-title" className="section-title">
            Stack
          </h2>
        </ScrollReveal>
      </div>

      {/* ── Icon ticker — RAF animated, no CSS animation ──────────── */}
      <div
        className="stack-ticker"
        aria-label="Tecnologias que utilizo"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* aria-hidden because icons are decorative; category list below is the real content */}
        <div ref={trackRef} className="stack-ticker__track" aria-hidden="true">
          {TICKER_ITEMS.map((item, i) => (
            <span key={i} className="stack-ticker__item" title={item.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.icon}
                alt={item.name}
                width={44}
                height={44}
                className="stack-ticker__icon"
                loading="eager"
              />
            </span>
          ))}
        </div>
      </div>

      {/* ── Terminal ls output — categories ──────────────────────── */}
      <div className="section-inner stack-ls-section">
        <div className="stack-ls-output">
          {STACK_CATEGORIES.map((cat, i) => {
            const isLearning = "highlight" in cat && !!cat.highlight;
            return (
              <ScrollReveal key={cat.label} delay={180 + i * 100}>
                <div className="stack-ls-block">
                  <div className="stack-ls-command">
                    <span className="stack-ls-prompt">$</span>
                    <span className="stack-ls-cmd-text">
                      {" ls ./stack/"}
                      <span className="stack-ls-path">{slugify(cat.label)}</span>
                      {isLearning && (
                        <span className="stack-ls-flag"> --em-progresso</span>
                      )}
                    </span>
                  </div>

                  <div className="stack-ls-items">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className={`stack-ls-item${isLearning ? " stack-ls-item--learning" : ""}`}
                      >
                        {termName(item)}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
