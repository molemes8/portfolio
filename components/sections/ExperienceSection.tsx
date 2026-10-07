"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import TimelineItem from "@/components/ui/TimelineItem";
import { EXPERIENCE } from "@/lib/constants";

export default function ExperienceSection() {
  return (
    <section id="experiencia" className="section" aria-labelledby="experiencia-title">
      <div className="section-inner">
        <ScrollReveal>
          <div className="section-label">
            <span className="section-label__path">~/experiencia</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <h2 id="experiencia-title" className="section-title">
            Experiência
          </h2>
        </ScrollReveal>

        <div className="timeline">
          {EXPERIENCE.map((exp, i) => (
            <ScrollReveal key={exp.id} delay={160 + i * 100}>
              <TimelineItem
                {...exp}
                isLast={i === EXPERIENCE.length - 1}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
