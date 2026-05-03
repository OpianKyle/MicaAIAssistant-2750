import { useState } from "react";
import { Sidebar } from "./sidebar";
import { Menu, X } from "lucide-react";

interface ShellProps {
  children: React.ReactNode;
}

export function Shell({ children }: ShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#0d1f35" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — hidden on mobile unless open */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40 transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      <main className="flex-1 flex flex-col overflow-hidden w-full lg:ml-0">
        {/* Mobile top bar */}
        <div className="flex items-center gap-3 px-4 py-3 lg:hidden border-b"
          style={{ borderColor: "rgba(255,255,255,0.08)", background: "#0f326b" }}>
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
            <Menu size={20} className="text-white" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: "#118849" }}>
              <span className="text-white text-xs">✦</span>
            </div>
            <span className="text-white font-bold text-sm">Mica</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#118849] ml-1" style={{ animation: "pulse 2s infinite" }} />
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
