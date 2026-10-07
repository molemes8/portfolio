"use client";

interface TimelineItemProps {
  role: string;
  company: string;
  period: string;
  current: boolean;
  highlight: string | null;
  bullets: readonly string[];
  isLast?: boolean;
}

export default function TimelineItem({
  role,
  company,
  period,
  current,
  highlight,
  bullets,
  isLast = false,
}: TimelineItemProps) {
  return (
    <div className={`timeline-item ${isLast ? "timeline-item--last" : ""}`}>
      {/* Connector line + dot */}
      <div className="timeline-connector" aria-hidden="true">
        <div className={`timeline-dot ${current ? "timeline-dot--active" : ""}`} />
        {!isLast && <div className="timeline-line" />}
      </div>

      {/* Content */}
      <div className="timeline-content">
        <div className="timeline-header">
          <div>
            <h3 className="timeline-role">{role}</h3>
            <p className="timeline-company">{company}</p>
          </div>
          <div className="timeline-meta">
            <span className="timeline-period">{period}</span>
            {current && (
              <span className="timeline-badge">atual</span>
            )}
          </div>
        </div>

        {highlight && (
          <p className="timeline-highlight">
            <span className="timeline-highlight-label">Projeto: </span>
            {highlight}
          </p>
        )}

        <ul className="timeline-bullets">
          {bullets.map((bullet, i) => (
            <li key={i} className="timeline-bullet">
              <span className="timeline-bullet-dot" aria-hidden="true">▸</span>
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
