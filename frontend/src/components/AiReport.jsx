import ReactMarkdown from "react-markdown";

function AiReport({ content }) {
  if (!content) {
    return <p className="text-sm text-slate-400">No AI report available.</p>;
  }

  return (
    <div className="report-markdown text-sm leading-7 text-slate-300">
      <ReactMarkdown
        components={{
          h1: ({ children }) => <h1 className="mb-3 mt-2 text-xl font-bold text-white">{children}</h1>,
          h2: ({ children }) => <h2 className="mb-3 mt-4 text-lg font-bold text-white">{children}</h2>,
          h3: ({ children }) => <h3 className="mb-2 mt-4 text-sm font-bold uppercase tracking-[0.16em] text-cyan-300">{children}</h3>,
          p: ({ children }) => <p className="mb-3 text-slate-300">{children}</p>,
          ul: ({ children }) => <ul className="mb-3 list-disc space-y-1 pl-5 text-slate-300">{children}</ul>,
          ol: ({ children }) => <ol className="mb-3 list-decimal space-y-1 pl-5 text-slate-300">{children}</ol>,
          li: ({ children }) => <li className="text-slate-300">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
          code: ({ children }) => <code className="rounded bg-slate-900 px-1 py-0.5 text-cyan-300">{children}</code>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default AiReport;
