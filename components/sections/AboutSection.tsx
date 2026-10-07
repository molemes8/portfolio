"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";

export default function AboutSection() {
  return (
    <section id="sobre" className="section" aria-labelledby="sobre-title">
      <div className="section-inner">
        <ScrollReveal>
          <div className="section-label">
            <span className="section-label__path">~/sobre</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <h2 id="sobre-title" className="section-title">
            Sobre mim
          </h2>
        </ScrollReveal>

        <div className="about-grid">
          <ScrollReveal delay={160} className="about-text-col">
            <p className="about-p">
              Desenvolvedor front-end focado em{" "}
              <strong>React, Next.js e TypeScript</strong>, graduando em Análise
              e Desenvolvimento de Sistemas (Universidade Cruzeiro do Sul, desde
              maio de 2025).
            </p>
            <p className="about-p">
              Antes de código, anos em gestão administrativa e auditoria de
              processos — análise de planilhas financeiras, controle de estoque
              e logística.
            </p>
            <p className="about-p about-p--highlight">
              Essa bagagem muda como penso interface: construo sistemas que fazem
              sentido pra quem opera o negócio, não só telas bonitas.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={260} className="about-cards-col">
            <div className="about-stat-card">
              <span className="about-stat-card__num">2+</span>
              <span className="about-stat-card__label">anos em dev</span>
            </div>
            <div className="about-stat-card">
              <span className="about-stat-card__num">6+</span>
              <span className="about-stat-card__label">anos em gestão</span>
            </div>
            <div className="about-stat-card">
              <span className="about-stat-card__num">2</span>
              <span className="about-stat-card__label">projetos em produção</span>
            </div>
            <div className="about-stat-card about-stat-card--accent">
              <span className="about-stat-card__icon" aria-hidden="true">🎓</span>
              <span className="about-stat-card__label">ADS · Cruzeiro do Sul</span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
