import { evaluateContrast } from "@visual-atlas/visual-engine";

export interface ContrastBadgeProps {
  foreground: string;
  background: string;
  showApca?: boolean;
  className?: string;
}

export function ContrastBadge({
  foreground,
  background,
  showApca = true,
  className = "",
}: ContrastBadgeProps) {
  const report = evaluateContrast(foreground, background);
  return (
    <span
      className={`va-contrast-badge ${className}`.trim()}
      data-pass={String(report.passesAA)}
      title={`WCAG 2.2 ${report.ratio.toFixed(2)}:1 (${report.level}) · APCA Lc ${report.apcaLc}`}
    >
      <strong>{report.level}</strong>
      <span>{report.ratio.toFixed(2)}:1</span>
      {showApca && <span>Lc {report.apcaLc}</span>}
    </span>
  );
}
