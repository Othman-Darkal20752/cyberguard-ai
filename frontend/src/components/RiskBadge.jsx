import { riskTone } from "../utils/security";

function RiskBadge({ level, className = "" }) {
  const tone = riskTone(level);

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${tone.bg} ${tone.text} ${tone.border} ${className}`}
    >
      {tone.label}
    </span>
  );
}

export default RiskBadge;
