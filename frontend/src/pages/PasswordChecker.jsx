import { useMemo, useState } from "react";
import api from "../api/api";
import AnalysisResultPanel from "../components/AnalysisResultPanel";
import AnalyzerShell from "../components/AnalyzerShell";
import Icon from "../components/Icon";
import { passwordChecklist, passwordStrength, riskTone } from "../utils/security";

function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const checks = useMemo(() => passwordChecklist(password), [password]);
  const strength = useMemo(() => passwordStrength(password), [password]);
  const tone = riskTone(strength.level);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await api.post("/scans/password/", { password });
      setResult(response.data);
      setPassword("");
    } catch (err) {
      setError("Failed to check password strength.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnalyzerShell
      icon={<Icon name="lock" className="h-7 w-7" />}
      title="Password Strength Check"
      description="Evaluate password security complexity without exposing your raw credentials in saved history."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <section className="card-surface rounded-3xl">
            <div className="border-b border-slate-800 px-6 py-5">
              <h2 className="flex items-center gap-2 font-bold text-white"><Icon name="key" className="h-4 w-4 text-cyan-300" /> Input Engine</h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6 p-6">
              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-300">Target Password</label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-950/50 px-4 py-3 transition focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/10">
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full bg-transparent font-mono text-sm text-white outline-none placeholder:text-slate-600"
                    placeholder="Enter password to analyze..."
                    required
                  />
                  <Icon name="lock" className="h-5 w-5 text-slate-500" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>Estimated Strength</span>
                  <span className={tone.text}>{strength.label} ({strength.score}%)</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div className={`h-full rounded-full ${tone.accent} transition-all`} style={{ width: `${strength.score}%` }} />
                </div>
                <div className="mt-4 grid gap-3 text-xs md:grid-cols-2">
                  {checks.map((check) => (
                    <div key={check.label} className={check.passed ? "flex items-center gap-2 text-emerald-300" : "flex items-center gap-2 text-slate-500"}>
                      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-current text-[10px]">{check.passed ? "✓" : "×"}</span>
                      {check.label}
                    </div>
                  ))}
                </div>
              </div>

              {error && <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">{error}</div>}

              <button disabled={loading} className="w-full rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? "Checking password..." : "Execute Full Analysis"}
              </button>
            </form>
          </section>

          <section className="rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-6">
            <div className="flex gap-3">
              <Icon name="shield" className="mt-1 h-5 w-5 text-emerald-300" />
              <div>
                <h3 className="font-bold text-emerald-300">Strict Privacy Mode Enforced</h3>
                <p className="mt-2 text-sm leading-6 text-emerald-100/80">
                  The raw password is analyzed temporarily and is never stored in the database or sent to the AI model. Only the aggregated risk score, weaknesses, and report are saved.
                </p>
              </div>
            </div>
          </section>
        </div>

        <AnalysisResultPanel
          scan={result}
          emptyIcon="lock"
          emptyTitle="Awaiting Input Data"
          emptyDescription="Enter a password in the input engine to generate a comprehensive AI security report."
          typeLabel="Analysis Report"
          indicatorTitle="Identified Weaknesses"
          aiTitle="AI Engine Output"
          hideInput
        />
      </div>
    </AnalyzerShell>
  );
}

export default PasswordChecker;
