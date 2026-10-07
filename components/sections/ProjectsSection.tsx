"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import ProjectShowcase from "@/components/ui/ProjectShowcase";
import { PROJECTS } from "@/lib/constants";

export default function ProjectsSection() {
  return (
    <section id="projetos" className="section" aria-labelledby="projetos-title">
      <div className="section-inner">
        <ScrollReveal>
          <div className="section-label">
            <span className="section-label__path">~/projetos</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <h2 id="projetos-title" className="section-title">
            Projetos
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <p className="section-subtitle">
            Sistemas reais — em produção ou em uso ativo.
          </p>
        </ScrollReveal>
      </div>

      {/* Full-width editorial showcases (outside section-inner for full bleed) */}
      <div className="projects-list">
        {PROJECTS.map((project, i) => (
          <ProjectShowcase
            key={project.id}
            {...project}
            isFirst={i === 0}
          />
        ))}
      </div>
    </section>
  );
}
