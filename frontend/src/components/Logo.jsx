import Icon from "./Icon";

function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-lg shadow-cyan-500/10">
        <Icon name="shield" className="h-5 w-5" />
      </div>
      {!compact && (
        <div>
          <p className="font-semibold tracking-tight text-white">CyberGuard AI</p>
          <p className="text-[11px] uppercase tracking-[0.25em] text-cyan-300/70">Security Engine</p>
        </div>
      )}
    </div>
  );
}

export default Logo;
