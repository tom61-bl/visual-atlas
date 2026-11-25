import type { ReactNode } from "react";

export interface ComparisonStageProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function ComparisonStage({
  title,
  subtitle,
  children,
  className = "",
}: ComparisonStageProps) {
  return (
    <section
      className={`va-comparison-stage ${className}`.trim()}
      aria-label={title}
    >
      <header>
        <h3 style={{ margin: 0, fontSize: "1rem", fontWeight: 600 }}>{title}</h3>
        {subtitle && (
          <p style={{ margin: "0.25rem 0 0", opacity: 0.75, fontSize: "0.85rem" }}>
            {subtitle}
          </p>
        )}
      </header>
      <div className="va-comparison-grid">{children}</div>
    </section>
  );
}
