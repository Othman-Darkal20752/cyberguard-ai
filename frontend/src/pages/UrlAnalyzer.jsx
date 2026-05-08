import { useState } from "react";
import api from "../api/api";
import AnalysisResultPanel from "../components/AnalysisResultPanel";
import AnalyzerShell from "../components/AnalyzerShell";
import ExampleChip from "../components/ExampleChip";
import Icon from "../components/Icon";

const examples = {
  safe: "https://www.google.com",
  suspicious: "http://example.com/login",
  phishing: "http://fake-bank-login.com/verify",
};

function UrlAnalyzer() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await api.post("/scans/url/", { url });
      setResult(response.data);
    } catch (err) {
      setError("Failed to analyze URL.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnalyzerShell
      icon={<Icon name="globe" className="h-7 w-7" />}
      title="URL Intelligence Analyzer"
      description="Deep inspection of URLs for phishing, malware, and structural anomalies."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="card-surface rounded-3xl">
          <div className="border-b border-slate-800 px-6 py-5">
            <h2 className="flex items-center gap-2 font-bold text-white"><Icon name="search" className="h-4 w-4 text-cyan-300" /> Inspect a URL</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div>
              <label className="mb-3 block text-sm font-semibold text-slate-300">Target URL</label>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-950/50 px-4 py-3 transition focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/10">
                <Icon name="link" className="h-5 w-5 text-slate-500" />
                <input
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  className="w-full bg-transparent font-mono text-sm text-white outline-none placeholder:text-slate-600"
                  placeholder="https://example.com/..."
                  required
                />
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">Check for insecure protocols, phishing keywords, suspicious domains, and redirect indicators.</p>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold text-slate-500">Test with example data:</p>
              <div className="flex flex-wrap gap-2">
                <ExampleChip onClick={() => setUrl(examples.safe)}>Safe URL</ExampleChip>
                <ExampleChip onClick={() => setUrl(examples.suspicious)}>Suspicious URL</ExampleChip>
                <ExampleChip onClick={() => setUrl(examples.phishing)}>Phishing</ExampleChip>
              </div>
            </div>

            {error && <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">{error}</div>}

            <button disabled={loading} className="w-full rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Scanning URL..." : "Initiate Scan"}
            </button>
          </form>
        </section>

        <AnalysisResultPanel
          scan={result}
          emptyIcon="globe"
          emptyTitle="Ready for Scan"
          emptyDescription="Enter a URL to perform a comprehensive threat analysis."
          typeLabel="Analysis Result"
          indicatorTitle="Detected Indicators"
          aiTitle="AI Security Report"
        />
      </div>
    </AnalyzerShell>
  );
}

export default UrlAnalyzer;
