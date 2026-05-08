import AiReport from "./AiReport";
import EmptyState from "./EmptyState";
import Icon from "./Icon";
import ProgressBar from "./ProgressBar";
import RiskBadge from "./RiskBadge";
import { getRecommendedAction, previewInput } from "../utils/security";

function AnalysisResultPanel({ scan, emptyIcon = "shield", emptyTitle = "Ready for Scan", emptyDescription = "Submit input to generate a comprehensive AI security report.", typeLabel = "Analysis Result", indicatorTitle = "Detected Indicators", aiTitle = "AI Security Report", hideInput = false }) {
  if (!scan) {
    return <EmptyState icon={emptyIcon} title={emptyTitle} description={emptyDescription} />;
  }

  const scanType = scan.scan_type || typeLabel;
  const shouldHideInput = hideInput || String(scanType).toUpperCase() === "PASSWORD";

  return (
    <section className="card-surface rounded-3xl">
      <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="text-cyan-300"><Icon name="shield" className="h-4 w-4" /></span>
          <h2 className="font-semibold text-white">{typeLabel}</h2>
        </div>
        <RiskBadge level={scan.risk_level} />
      </div>

      <div className="space-y-6 p-6">
        <div className="rounded-2xl border border-slate-700/70 bg-slate-950/35 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Analyzed Payload</p>
          <p className="break-words font-mono text-sm leading-6 text-cyan-200">
            {shouldHideInput ? "Content hidden for privacy and security" : previewInput(scan)}
          </p>
        </div>

        <ProgressBar value={scan.risk_score} level={scan.risk_level} />

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Executive Summary</p>
          <p className="text-sm leading-6 text-slate-300">{scan.result_summary}</p>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">{indicatorTitle}</p>
          <div className="space-y-2">
            {scan.reasons && scan.reasons.length > 0 ? (
              scan.reasons.map((reason, index) => (
                <div key={index} className="flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-sm text-amber-100">
                  <span className="mt-0.5 text-amber-300"><Icon name="warning" className="h-4 w-4" /></span>
                  <span>{reason}</span>
                </div>
              ))
            ) : (
              <div className="flex gap-3 rounded-xl border border-slate-700 bg-slate-950/50 p-3 text-sm text-slate-300">
                <span className="mt-0.5 text-slate-500"><Icon name="warning" className="h-4 w-4" /></span>
                <span>No obvious indicators detected.</span>
              </div>
            )}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
          <div className="absolute -right-8 -top-8 text-cyan-500/10"><Icon name="brain" className="h-32 w-32" strokeWidth={1.2} /></div>
          <div className="relative">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-cyan-300">
              <Icon name="brain" className="h-4 w-4" />
              {aiTitle}
            </div>
            <AiReport content={scan.ai_report} />
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Recommended Actions</p>
          <div className="flex gap-3 text-sm leading-6 text-slate-300">
            <span className="text-cyan-300">→</span>
            <p>{getRecommendedAction(scan.risk_level, scan.scan_type)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnalysisResultPanel;
