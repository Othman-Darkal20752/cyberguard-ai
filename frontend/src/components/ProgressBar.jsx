import { riskTone } from "../utils/security";

function ProgressBar({ value = 0, level = "LOW", label = "Threat Score" }) {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
  const tone = riskTone(level);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-400">
        <span>{label}</span>
        <span className={tone.text}>{safeValue}/100</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full ${tone.accent} transition-all duration-500`}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
