import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import Icon from "../components/Icon";
import RiskBadge from "../components/RiskBadge";
import { previewInput, safeStats, truncateText } from "../utils/security";

const scanActions = [
  {
    title: "URL Scanner",
    description: "Analyze suspicious links and websites",
    path: "/url-analyzer",
    icon: "link",
    tone: "cyan",
  },
  {
    title: "Text Analyzer",
    description: "Check messages, emails, and suspicious text",
    path: "/text-analyzer",
    icon: "document",
    tone: "violet",
  },
  {
    title: "Password Checker",
    description: "Test password strength and exposure risk",
    path: "/password-checker",
    icon: "key",
    tone: "amber",
  },
];

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentScans, setRecentScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      setLoading(true);
      setError("");

      const statsResponse = await api.get("/scans/stats/");
      const scansResponse = await api.get("/scans/");

      setStats(statsResponse.data);
      setRecentScans(scansResponse.data.slice(0, 5));
    } catch (err) {
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <StatusCard message="Loading dashboard telemetry..." />;
  if (error) return <StatusCard message={error} error />;

  const data = safeStats(stats);
  const highRisk = data.risk_levels.high;
  const posture = highRisk > 0 ? "Moderate" : "Stable";

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-cyan-300">
              <Icon name="shield" className="h-6 w-6" />
            </span>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Security Overview
            </h1>
          </div>

          <p className="mt-2 text-slate-400">
            Real-time scan analytics and AI-assisted threat insights
          </p>
        </div>

        <span className="rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-slate-500">
          Last updated: Just now
        </span>
      </div>

      <section className="mb-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">Start a Security Scan</h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose what you want to analyze.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {scanActions.map((action) => (
            <ScanActionCard key={action.path} action={action} />
          ))}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon="pulse"
          title="Total Scans"
          value={data.total_scans}
          trend="+12%"
          tone="cyan"
        />

        <StatCard
          icon="warning"
          title="High Risk"
          value={data.risk_levels.high}
          trend="-2%"
          tone="red"
        />

        <StatCard
          icon="warning"
          title="Medium Risk"
          value={data.risk_levels.medium}
          trend="+5%"
          tone="amber"
        />

        <StatCard
          icon="check"
          title="Low Risk"
          value={data.risk_levels.low}
          trend="+8%"
          tone="green"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="card-surface rounded-3xl">
          <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">
            <div className="flex items-center gap-3">
              <Icon name="grid" className="h-4 w-4 text-cyan-300" />
              <h2 className="font-bold text-white">Recent Scans</h2>
            </div>

            <Link
              to="/history"
              className="text-sm font-semibold text-cyan-300 hover:text-cyan-200"
            >
              View all ›
            </Link>
          </div>

          {recentScans.length === 0 ? (
            <div className="flex min-h-72 items-center justify-center p-8 text-center">
              <div>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-500">
                  <Icon name="shield" className="h-8 w-8" />
                </div>

                <h3 className="font-semibold text-slate-200">No scans yet</h3>

                <p className="mt-2 text-sm text-slate-500">
                  Start by analyzing a URL, text, or password to see security
                  insights here.
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Link
                    to="/url-analyzer"
                    className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-200 hover:bg-cyan-400/20"
                  >
                    Scan URL
                  </Link>

                  <Link
                    to="/text-analyzer"
                    className="rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-bold text-slate-200 hover:border-cyan-400/30"
                  >
                    Analyze Text
                  </Link>

                  <Link
                    to="/password-checker"
                    className="rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-bold text-slate-200 hover:border-cyan-400/30"
                  >
                    Check Password
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto p-2">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  <tr>
                    <th className="px-4 py-4">Type</th>
                    <th className="px-4 py-4">Target Preview</th>
                    <th className="px-4 py-4">Risk</th>
                    <th className="px-4 py-4">Score</th>
                    <th className="px-4 py-4">Created</th>
                  </tr>
                </thead>

                <tbody>
                  {recentScans.map((scan) => (
                    <tr
                      key={scan.id}
                      className="border-t border-slate-800/80 transition hover:bg-slate-900/50"
                    >
                      <td className="px-4 py-4 font-semibold text-slate-200">
                        {scan.scan_type}
                      </td>

                      <td className="max-w-xs px-4 py-4 font-mono text-xs text-slate-400">
                        {truncateText(previewInput(scan), 64)}
                      </td>

                      <td className="px-4 py-4">
                        <RiskBadge level={scan.risk_level} />
                      </td>

                      <td className="px-4 py-4 text-slate-300">
                        {scan.risk_score}/100
                      </td>

                      <td className="px-4 py-4 text-slate-500">
                        {new Date(scan.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="space-y-6">
          <section className="card-surface relative overflow-hidden rounded-3xl p-6">
            <div className="absolute -right-8 -top-8 text-cyan-500/10">
              <Icon name="brain" className="h-36 w-36" strokeWidth={1.1} />
            </div>

            <div className="relative">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-2xl bg-cyan-400/10 p-2 text-cyan-300">
                  <Icon name="brain" className="h-5 w-5" />
                </div>

                <h2 className="font-bold text-white">AI Security Insights</h2>
              </div>

              <p className="text-sm leading-6 text-slate-300">
                Your overall security posture is{" "}
                <span
                  className={
                    highRisk > 0
                      ? "font-bold text-amber-300"
                      : "font-bold text-emerald-300"
                  }
                >
                  {posture}
                </span>
                . The AI engine detected {highRisk} high-risk result
                {highRisk === 1 ? "" : "s"} in your saved scan history.
              </p>

              <div className="mt-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                <p className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-300">
                  <Icon name="warning" className="h-4 w-4" />
                  Recommendation
                </p>

                <p className="text-xs leading-5 text-slate-400">
                  Review HIGH and MEDIUM items first, then use the analyzer
                  pages to validate suspicious content before interacting.
                </p>
              </div>
            </div>
          </section>

          <section className="card-surface rounded-3xl p-6">
            <h2 className="mb-5 font-bold text-white">Activity Breakdown</h2>

            <BreakdownRow
              icon="link"
              label="URL Scans"
              value={data.scan_types.url}
              total={data.total_scans}
              color="bg-cyan-400"
            />

            <BreakdownRow
              icon="document"
              label="Text Scans"
              value={data.scan_types.text}
              total={data.total_scans}
              color="bg-violet-400"
            />

            <BreakdownRow
              icon="key"
              label="Password Checks"
              value={data.scan_types.password}
              total={data.total_scans}
              color="bg-amber-400"
            />
          </section>
        </aside>
      </div>
    </div>
  );
}

function ScanActionCard({ action }) {
  const tones = {
    cyan: "text-cyan-300 bg-cyan-400/10 border-cyan-400/20",
    violet: "text-violet-300 bg-violet-400/10 border-violet-400/20",
    amber: "text-amber-300 bg-amber-400/10 border-amber-400/20",
  };

  return (
    <Link
      to={action.path}
      className="card-surface group rounded-3xl p-5 transition hover:-translate-y-1 hover:border-cyan-400/30"
    >
      <div className="flex items-center gap-4">
        <div className={`rounded-2xl border p-3 ${tones[action.tone]}`}>
          <Icon name={action.icon} className="h-6 w-6" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-white group-hover:text-cyan-200">
            {action.title}
          </h3>

          <p className="mt-1 text-sm leading-5 text-slate-500">
            {action.description}
          </p>
        </div>

        <span className="text-xl text-slate-600 group-hover:text-cyan-300">
          ›
        </span>
      </div>
    </Link>
  );
}

function StatusCard({ message, error = false }) {
  return (
    <div
      className={`card-surface rounded-3xl p-5 ${
        error ? "text-red-300" : "text-slate-300"
      }`}
    >
      {message}
    </div>
  );
}

function StatCard({ icon, title, value, trend, tone }) {
  const tones = {
    cyan: "text-cyan-300 bg-cyan-400/10 border-cyan-400/20",
    red: "text-red-300 bg-red-500/10 border-red-500/20",
    amber: "text-amber-300 bg-amber-500/10 border-amber-500/20",
    green: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
  };

  return (
    <div className="card-surface rounded-3xl p-6 transition hover:-translate-y-1 hover:border-cyan-400/20">
      <div className="flex items-start justify-between">
        <div className={`rounded-2xl border p-3 ${tones[tone]}`}>
          <Icon name={icon} className="h-6 w-6" />
        </div>

        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-300">
          {trend}
        </span>
      </div>

      <p className="mt-7 text-4xl font-black text-white">{value}</p>
      <p className="mt-1 font-medium text-slate-400">{title}</p>
    </div>
  );
}

function BreakdownRow({ icon, label, value, total, color }) {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <div className="mb-5 last:mb-0">
      <div className="mb-2 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-slate-300">
          <Icon name={icon} className="h-4 w-4 text-cyan-300" />
          {label}
        </div>

        <span className="text-slate-500">
          {value} ({percent}%)
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default Dashboard;