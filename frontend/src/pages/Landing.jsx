import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import Logo from "../components/Logo";

function Landing() {
  const features = [
    { icon: "link", title: "URL Threat Analysis", text: "Detect malicious links and phishing attempts using structured security indicators." },
    { icon: "document", title: "Phishing Text Detection", text: "Analyze emails, SMS messages, and account alerts for social engineering tactics." },
    { icon: "key", title: "Password Strength Checker", text: "Evaluate password complexity without saving raw password values." },
    { icon: "brain", title: "AI Security Reports", text: "Generate readable security reports with risk explanation and recommended actions." },
  ];

  const steps = ["User Input", "Rule-Based Analysis", "AI Report", "Saved History"];

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-grid">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Logo />
          <div className="flex items-center gap-3">
            <Link to="/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-300 transition hover:text-cyan-300">Login</Link>
            <Link to="/register" className="rounded-xl bg-cyan-400 px-5 py-2 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300">Register</Link>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center md:py-32">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
            <Icon name="shield" className="h-4 w-4" />
            AI-Powered Cybersecurity
          </div>
          <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white md:text-6xl">
            Detect phishing, suspicious links, and weak passwords with AI
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 md:text-lg">
            Analyze URLs, messages, and passwords using security rules and AI-generated reports. Protect yourself from cyber threats with practical, real-time analysis.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/register" className="rounded-2xl bg-cyan-400 px-7 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:bg-cyan-300">Get Started →</Link>
            <Link to="/login" className="rounded-2xl border border-slate-700 px-7 py-3 font-bold text-white transition hover:border-cyan-400/50 hover:text-cyan-300">View Demo</Link>
          </div>
        </section>

        <section className="border-y border-slate-800 bg-slate-950/50 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className="text-2xl font-bold md:text-3xl">Comprehensive Security Analysis</h2>
              <p className="mt-3 text-slate-400">Powered by AI and battle-tested security rules</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} className="card-surface rounded-3xl p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-cyan-500/10">
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <Icon name={feature.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="text-2xl font-bold">How It Works</h2>
            <p className="mt-3 text-slate-400">Simple, fast, and accurate security analysis</p>
            <div className="mt-14 grid gap-6 md:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step} className="relative">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400 bg-cyan-400/10 text-cyan-300 shadow-lg shadow-cyan-500/10">
                    {index + 1}
                  </div>
                  <h3 className="mt-5 font-bold text-white">{step}</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    {index === 0 && "Submit URL, text, or password for analysis"}
                    {index === 1 && "Security rules detect suspicious indicators"}
                    {index === 2 && "AI explains risk and mitigation steps"}
                    {index === 3 && "Review previous results in history"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-800 px-6 py-20 text-center">
          <Icon name="shield" className="mx-auto h-16 w-16 text-cyan-300" />
          <h2 className="mt-6 text-2xl font-bold">Ready to enhance your security?</h2>
          <p className="mt-3 text-slate-400">Start analyzing threats with CyberGuard AI.</p>
          <Link to="/register" className="mt-8 inline-flex rounded-2xl bg-cyan-400 px-7 py-3 font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300">Create Free Account →</Link>
        </section>
      </main>
    </div>
  );
}

export default Landing;
