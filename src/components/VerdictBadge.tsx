import { VERDICT_META } from '../data/knowledge';
import type { VerdictType } from '../types/app';

interface VerdictBadgeProps {
  verdict: VerdictType;
  label?: string;
}

export function VerdictBadge({ verdict, label }: VerdictBadgeProps) {
  const text = label ?? VERDICT_META[verdict].shortLabel;
  return (
    <span className={`verdict-badge verdict-${verdict}`}>
      <span className="verdict-dot" aria-hidden="true" />
      {text}
    </span>
  );
}
