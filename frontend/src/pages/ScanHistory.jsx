import { useEffect, useMemo, useState } from "react";
import api from "../api/api";
import AiReport from "../components/AiReport";
import Icon from "../components/Icon";
import RiskBadge from "../components/RiskBadge";
import ProgressBar from "../components/ProgressBar";
import { formatDate, getRecommendedAction, previewInput, truncateText } from "../utils/security";

const filters = ["ALL", "URL", "TEXT", "PASSWORD"];

function ScanHistory() {
  const [scans, setScans] = useState([]);
  const [selectedScan, setSelectedScan] = useState(null);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchScans();
  }, []);

  async function fetchScans() {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/scans/");
      setScans(response.data);
      setSelectedScan(response.data[0] || null);
    } catch (err) {
      setError("Failed to load scan history.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(scanId) {
    const confirmed = window.confirm("Delete this scan from history?");
    if (!confirmed) return;

    try {
      await api.delete(`/scans/${scanId}/`);
      const remaining = scans.filter((scan) => scan.id !== scanId);
      setScans(remaining);
      if (selectedScan && selectedScan.id === scanId) setSelectedScan(remaining[0] || null);
    } catch (err) {
      alert("Failed to delete scan.");
    }
  }

  const filteredScans = useMemo(() => {
    if (filter === "ALL") return scans;
    return scans.filter((scan) => String(scan.scan_type).toUpperCase() === filter);
  }, [filter, scans]);

  if (loading) return <div className="card-surface rounded-3xl p-5 text-slate-300">Loading investigation console...</div>;
  if (error) return <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-red-300">{error}</div>;

  return (
    <div className="mx-auto grid max-w-7xl gap-0 overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/40 xl:grid-cols-[440px_1fr]">
      <aside className="border-b border-slate-800 bg-slate-950/50 xl:border-b-0 xl:border-r">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <Icon name="history" className="h-5 w-5 text-cyan-300" />
            <div>
              <h1 className="text-xl font-bold text-white">Investigation Console</h1>
              <p className="mt-1 text-sm text-slate-500">Historical scan logs and threat reports</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full border px-4 py-2 text-xs font-bold transition ${filter === item ? "border-cyan-400/30 bg-cyan-400/15 text-cyan-300" : "border-slate-700 bg-slate-900 text-slate-400 hover:border-cyan-400/30 hover:text-cyan-300"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-[calc(100vh-260px)] overflow-y-auto cyber-scrollbar">
          {filteredScans.length === 0 ? (
            <div className="p-6 text-sm text-slate-500">No scans match this filter.</div>
          ) : (
            filteredScans.map((scan) => (
              <button
                key={scan.id}
                onClick={() => setSelectedScan(scan)}
                className={`block w-full border-t border-slate-800 p-5 text-left transition hover:bg-slate-900/70 ${selectedScan?.id === scan.id ? "border-l-2 border-l-cyan-400 bg-cyan-400/5" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-full bg-slate-800 p-2 text-cyan-300"><Icon name={iconForType(scan.scan_type)} className="h-4 w-4" /></div>
                    <div className="min-w-0">
                      <p className="font-bold text-white">{scan.scan_type}</p>
                      <p className="mt-2 truncate rounded-lg border border-slate-800 bg-slate-950/70 px-2 py-1 font-mono text-xs text-slate-400">
                        {truncateText(previewInput(scan), 46)}
                      </p>
                    </div>
                  </div>
                  <RiskBadge level={scan.risk_level} />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span>Score: <span className="text-cyan-300">{scan.risk_score}</span></span>
                  <span>{new Date(scan.created_at).toLocaleDateString()}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </aside>

      <section className="min-h-[calc(100vh-150px)] bg-slate-900/30 p-6 md:p-8">
        {!selectedScan ? (
          <div className="flex h-full items-center justify-center text-center text-slate-500">Select a scan to view the detailed investigation report.</div>
        ) : (
          <ReportDetails scan={selectedScan} onDelete={() => handleDelete(selectedScan.id)} />
        )}
      </section>
    </div>
  );
}

function ReportDetails({ scan, onDelete }) {
  const isPassword = String(scan.scan_type).toUpperCase() === "PASSWORD";

  function handleExport() {
    window.print();
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300"><Icon name={iconForType(scan.scan_type)} className="h-6 w-6" /></div>
          <div>
            <h2 className="text-2xl font-black text-white">Threat Analysis Report</h2>
            <p className="mt-1 text-sm text-slate-400">ID: scan-{scan.id} • {formatDate(scan.created_at)}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExport} className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"><Icon name="download" className="h-4 w-4" /> Export PDF</button>
          <button onClick={onDelete} className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"><Icon name="trash" className="h-4 w-4" /> Purge Log</button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <InfoCard label="Risk Level"><RiskBadge level={scan.risk_level} className="text-sm" /></InfoCard>
        <InfoCard label="Confidence Score"><span className="text-2xl font-black text-white">{scan.risk_score}<span className="text-sm text-slate-500">/100</span></span></InfoCard>
        <InfoCard label="Analysis Type"><span className="text-lg font-black text-white">{scan.scan_type}</span></InfoCard>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-950/40">
        <div className="border-b border-slate-800 px-4 py-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Analyzed Payload</div>
        <div className="p-4 font-mono text-sm leading-6 text-slate-300">
          {isPassword ? <span className="italic text-slate-500">Content hidden for privacy and security</span> : scan.input_text || "No input stored"}
        </div>
      </div>

      <ProgressBar value={scan.risk_score} level={scan.risk_level} />

      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Executive Summary</p>
        <p className="text-sm leading-6 text-slate-300">{scan.result_summary}</p>
      </div>

      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">{isPassword ? "Identified Vulnerabilities" : "Threat Indicators Detected"}</p>
        <div className="space-y-2">
          {scan.reasons && scan.reasons.length > 0 ? (
            scan.reasons.map((reason, index) => (
              <div key={index} className="flex gap-3 rounded-xl border border-slate-700 bg-slate-950/45 p-3 text-sm text-slate-300">
                <Icon name="warning" className="mt-0.5 h-4 w-4 text-slate-500" />
                <span>{reason}</span>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-slate-700 bg-slate-950/45 p-3 text-sm text-slate-300">No obvious indicators detected.</div>
          )}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-6">
        <div className="absolute -right-8 -bottom-8 text-cyan-500/10"><Icon name="brain" className="h-36 w-36" strokeWidth={1.1} /></div>
        <div className="relative">
          <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-cyan-300"><Icon name="brain" className="h-4 w-4" /> Detailed AI Engine Report</p>
          <AiReport content={scan.ai_report} />
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Recommended Actions</p>
        <p className="text-sm leading-6 text-slate-300">→ {getRecommendedAction(scan.risk_level, scan.scan_type)}</p>
      </div>
    </div>
  );
}

function InfoCard({ label, children }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/35 p-5">
      <p className="mb-3 text-xs font-semibold text-slate-500">{label}</p>
      {children}
    </div>
  );
}

function iconForType(type) {
  const normalized = String(type || "").toUpperCase();
  if (normalized === "URL") return "link";
  if (normalized === "TEXT") return "document";
  if (normalized === "PASSWORD") return "key";
  return "shield";
}

export default ScanHistory;
