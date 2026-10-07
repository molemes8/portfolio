"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import BrowserFrame from "@/components/ui/BrowserFrame";
import type { StaticImageData } from "next/image";

interface TerminalLine {
  text: string;
  check: boolean;
}

interface ProjectShowcaseProps {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  align: "left" | "right";
  mockupUrl: string;
  mockupColor: string;
  image: string | StaticImageData;
  terminalLines: readonly TerminalLine[];
  description: string;
  bullets: readonly string[];
  stack: readonly string[];
  links: { code: string; demo: string | null };
  isFirst?: boolean;
}

/**
 * ProjectShowcase — full-width editorial project layout.
 * Alternates text/mockup position via `align` prop.
 * Mobile: always text first, mockup second.
 */
export default function ProjectShowcase({
  id,
  title,
  subtitle,
  badge,
  align,
  mockupUrl,
  mockupColor,
  image,
  terminalLines,
  description,
  bullets,
  stack,
  links,
  isFirst = false,
}: ProjectShowcaseProps) {
  const isReversed = align === "right";

  return (
    <article
      id={id}
      className={`project-showcase ${isFirst ? "" : "project-showcase--bordered"} ${isReversed ? "project-showcase--reversed" : ""}`}
      aria-labelledby={`project-title-${id}`}
    >
      {/* Text column */}
      <div className="project-showcase__text">
        {/* Mini terminal */}
        <ScrollReveal>
          <div className="project-mini-terminal" aria-label="Log de deploy">
            {terminalLines.map((line, i) => (
              <div key={i} className="project-mini-terminal__line">
                <span className="project-mini-terminal__prompt" aria-hidden="true">
                  {line.text.startsWith("$") ? "" : "›"}
                </span>
                <span className="project-mini-terminal__text">{line.text}</span>
                {line.check && (
                  <span className="project-mini-terminal__check" aria-label="concluído">✓</span>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Title block */}
        <ScrollReveal delay={60}>
          <div className="project-showcase__header">
            <span className="project-showcase__badge">{badge}</span>
            <h3 id={`project-title-${id}`} className="project-showcase__title">
              {title}
            </h3>
            <p className="project-showcase__subtitle">{subtitle}</p>
          </div>
        </ScrollReveal>

        {/* Description */}
        <ScrollReveal delay={120}>
          <p className="project-showcase__desc">{description}</p>
        </ScrollReveal>

        {/* Bullets */}
        <ScrollReveal delay={160}>
          <ul className="project-showcase__bullets">
            {bullets.map((b, i) => (
              <li key={i} className="project-showcase__bullet">
                <span className="project-showcase__bullet-dot" aria-hidden="true">▸</span>
                {b}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        {/* Links */}
        <ScrollReveal delay={200}>
          <div className="project-showcase__links">
            <a
              href={links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="project-showcase__link"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Ver código
            </a>
            {links.demo && (
              <a
                href={links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-showcase__link project-showcase__link--primary"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Abrir projeto
              </a>
            )}
          </div>
        </ScrollReveal>

        {/* Stack tags */}
        <ScrollReveal delay={240}>
          <div className="project-showcase__stack">
            {stack.map((s) => (
              <span key={s} className="stack-tag">{s}</span>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Mockup column */}
      <ScrollReveal delay={80} className="project-showcase__mockup">
        <BrowserFrame
          url={mockupUrl}
          accentColor={mockupColor}
          projectTitle={title}
          projectSubtitle={subtitle}
          image={image}
        />
      </ScrollReveal>
    </article>
  );
}
