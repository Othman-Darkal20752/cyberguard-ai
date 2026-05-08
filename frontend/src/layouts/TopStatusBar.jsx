import Icon from "../components/Icon";
import Logo from "../components/Logo";

function TopStatusBar({ username, onLogout }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/80 px-4 py-3 backdrop-blur-xl md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="lg:hidden">
          <Logo compact />
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300 lg:flex">
          <Icon name="pulse" className="h-4 w-4" />
          AI Engine Online
        </div>

        <div className="ml-auto flex items-center gap-3 text-sm text-slate-400">
          <div className="hidden items-center gap-2 md:flex">
            <Icon name="shield" className="h-4 w-4 text-emerald-300" />
            <span>System Secure</span>
          </div>
          <span className="hidden h-6 w-px bg-slate-800 md:block" />
          <span className="hidden md:inline">Analyst: <span className="text-slate-200">{username || "User"}</span></span>
          <button
            onClick={onLogout}
            className="rounded-xl border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300 lg:hidden"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default TopStatusBar;
