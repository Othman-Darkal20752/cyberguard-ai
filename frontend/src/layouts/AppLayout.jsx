import Sidebar from "./Sidebar";
import TopStatusBar from "./TopStatusBar";

function AppLayout({ children, onLogout }) {
  const username = localStorage.getItem("username");

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        <Sidebar username={username} onLogout={onLogout} />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopStatusBar username={username} onLogout={onLogout} />
          <main className="cyber-grid flex-1 overflow-x-hidden px-4 py-8 md:px-8 lg:px-10">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
