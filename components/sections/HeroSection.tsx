"use client";

import { useState, useCallback } from "react";
import BuildLog from "@/components/ui/BuildLog";
import MagneticButton from "@/components/ui/MagneticButton";
import AmbientGlow from "@/components/AmbientGlow";
import { CONTACT } from "@/lib/constants";

export default function HeroSection() {
  const [heroPhase, setHeroPhase] = useState<"log" | "headline" | "full">("log");

  const handleBuildComplete = useCallback(() => {
    // Small pause, then reveal headline
    setTimeout(() => {
      setHeroPhase("headline");
      // Then reveal tagline + buttons
      setTimeout(() => {
        setHeroPhase("full");
      }, 400);
    }, 100);
  }, []);

  return (
    <section
      id="hero"
      className="hero-section"
      aria-label="Apresentação"
    >
      <AmbientGlow />

      <div className="hero-inner">
        {/* Build Log Phase */}
        {heroPhase === "log" && (
          <BuildLog onComplete={handleBuildComplete} />
        )}

        {/* Headline + Content Phase */}
        <div
          className={`hero-content ${heroPhase !== "log" ? "hero-content--visible" : ""}`}
          aria-hidden={heroPhase === "log"}
        >
          <div className={`hero-headline-wrap ${heroPhase !== "log" ? "hero-headline-wrap--in" : ""}`}>
            <p className="hero-overline" aria-label="">
              <span className="hero-overline__prompt" aria-hidden="true">›</span>
              renderizando...
            </p>
            <h1 className="hero-h1">
              <span className="hero-h1__name">Matheus Lemes</span>
              <span className="hero-h1__role">Front-end Developer</span>
            </h1>
          </div>

          <p
            className={`hero-tagline ${heroPhase === "full" ? "hero-tagline--visible" : ""}`}
          >
            Construo interfaces que resolvem problema de negócio real —
            não só bonitas, mas pensadas pra operação por trás delas.
          </p>

          <div
            className={`hero-actions ${heroPhase === "full" ? "hero-actions--visible" : ""}`}
          >
            <MagneticButton
              href="#projetos"
              className="btn btn--primary"
              id="hero-cta-projetos"
            >
              Ver projetos
            </MagneticButton>

            <MagneticButton
              href={CONTACT.cv}
              download="cv-matheus-lemes.pdf"
              className="btn btn--secondary"
              id="hero-cta-cv"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Baixar currículo
            </MagneticButton>

            <MagneticButton
              href="#contato"
              className="btn btn--ghost"
              id="hero-cta-contato"
            >
              Contato
            </MagneticButton>
          </div>

        </div>
      </div>

      {/* Scroll hint — direct child of hero-section (positioned), not inside flex container */}
      <div
        className={`hero-scroll-hint ${heroPhase === "full" ? "hero-scroll-hint--visible" : ""}`}
        aria-hidden="true"
      >
        <div className="hero-scroll-hint__line" />
        <span className="hero-scroll-hint__label">scroll</span>
      </div>
    </section>
  );
}
