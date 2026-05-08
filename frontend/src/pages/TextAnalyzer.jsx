import { useState } from "react";
import api from "../api/api";
import AnalysisResultPanel from "../components/AnalysisResultPanel";
import AnalyzerShell from "../components/AnalyzerShell";
import ExampleChip from "../components/ExampleChip";
import Icon from "../components/Icon";

const examples = {
  safe: "Hello, your monthly account statement is now available. Please log in through the official website when convenient.",
  phishing: "Urgent! Your account has been suspended. Click here to verify your password http://fake-login.com",
  ceo: "Please purchase gift cards immediately and send the codes to me. This is confidential and must be completed now.",
};

function TextAnalyzer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await api.post("/scans/text/", { text });
      setResult(response.data);
    } catch (err) {
      setError("Failed to analyze text.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnalyzerShell
      icon={<Icon name="message" className="h-7 w-7" />}
      title="Text & Communication Analyzer"
      description="AI-driven analysis of emails and messages to detect social engineering and phishing tactics."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="card-surface rounded-3xl">
          <div className="border-b border-slate-800 px-6 py-5">
            <h2 className="flex items-center gap-2 font-bold text-white"><Icon name="search" className="h-4 w-4 text-cyan-300" /> Inspect Communication</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div>
              <label className="mb-3 block text-sm font-semibold text-slate-300">Raw Text / Message Content</label>
              <textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                className="min-h-72 w-full resize-y rounded-2xl border border-slate-700 bg-slate-950/50 px-4 py-4 font-mono text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                placeholder="Paste suspicious emails, SMS messages, or account alerts here..."
                required
              />
              <p className="mt-3 text-xs leading-5 text-slate-500">Checks for artificial urgency, credential requests, suspicious links, and manipulative language.</p>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold text-slate-500">Load example payload:</p>
              <div className="flex flex-wrap gap-2">
                <ExampleChip onClick={() => setText(examples.safe)}>Safe Alert</ExampleChip>
                <ExampleChip onClick={() => setText(examples.phishing)}>Phishing SMS</ExampleChip>
                <ExampleChip onClick={() => setText(examples.ceo)}>CEO Fraud</ExampleChip>
              </div>
            </div>

            {error && <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">{error}</div>}

            <button disabled={loading} className="w-full rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Analyzing message..." : "Analyze Text Content"}
            </button>
          </form>
        </section>

        <AnalysisResultPanel
          scan={result}
          emptyIcon="document"
          emptyTitle="Awaiting Payload"
          emptyDescription="Provide a text payload to run natural language processing and threat analysis."
          typeLabel="Analysis Result"
          indicatorTitle="Linguistic Threat Indicators"
          aiTitle="AI Security Report"
        />
      </div>
    </AnalyzerShell>
  );
}

export default TextAnalyzer;
