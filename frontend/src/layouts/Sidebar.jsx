import { NavLink } from "react-router-dom";
import Icon from "../components/Icon";
import Logo from "../components/Logo";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "grid" },
  { to: "/url-analyzer", label: "URL Analyzer", icon: "link" },
  { to: "/text-analyzer", label: "Text Analyzer", icon: "document" },
  { to: "/password-checker", label: "Password Checker", icon: "key" },
  { to: "/history", label: "Scan History", icon: "history" },
];

function Sidebar({ username, onLogout }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-800 bg-slate-950/80 lg:flex lg:flex-col">
      <div className="border-b border-slate-800 p-6">
        <Logo />
      </div>

      <div className="flex-1 p-4">
        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-600">Analysis Engine</p>
        <nav className="space-y-1">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-lg shadow-cyan-500/5"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                }`
              }
            >
              <Icon name={item.icon} className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-slate-800 p-4">
        <div className="mb-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
              <Icon name="user" className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Analyst</p>
              <p className="font-semibold text-white">{username || "User"}</p>
            </div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-slate-400 transition hover:bg-red-500/10 hover:text-red-300"
        >
          <Icon name="logout" className="h-5 w-5" />
          End Session
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
