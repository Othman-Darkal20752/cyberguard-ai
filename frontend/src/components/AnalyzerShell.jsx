function AnalyzerShell({ icon, title, description, children }) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <span className="text-cyan-300">{icon}</span>
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">{title}</h1>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-400 md:text-base">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default AnalyzerShell;
