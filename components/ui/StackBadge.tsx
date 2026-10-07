"use client";

interface StackBadgeProps {
  label: string;
  highlight?: boolean;
}

export default function StackBadge({ label, highlight = false }: StackBadgeProps) {
  return (
    <span className={`stack-badge ${highlight ? "stack-badge--highlight" : ""}`}>
      {highlight && (
        <span className="stack-badge__pulse" aria-hidden="true" />
      )}
      {label}
    </span>
  );
}
