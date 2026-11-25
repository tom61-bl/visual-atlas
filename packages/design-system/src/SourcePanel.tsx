import type { SourceRef } from "@visual-atlas/content-schema";

export interface SourcePanelProps {
  chapter: string;
  updated: string;
  sources: SourceRef[];
  className?: string;
}

export function SourcePanel({
  chapter,
  updated,
  sources,
  className = "",
}: SourcePanelProps) {
  return (
    <section
      id="sources"
      className={`va-source-panel ${className}`.trim()}
      aria-label={`${chapter} 参考来源`}
    >
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
        <strong>{chapter} · 参考依据</strong>
        <span style={{ opacity: 0.7 }}>更新于 {updated}</span>
      </div>
      <ul>
        {sources.map((src) => (
          <li key={src.href}>
            <a href={src.href} target="_blank" rel="noreferrer">
              {src.label}
            </a>
            {src.license ? ` (${src.license})` : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
