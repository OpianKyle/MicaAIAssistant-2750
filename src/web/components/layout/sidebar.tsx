import { useLocation } from "wouter";
import {
  LayoutDashboard, MessageSquare, Megaphone,
  CalendarDays, FileStack, Lightbulb, Settings,
  Sparkles, ExternalLink, X,
} from "lucide-react";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/mica", label: "Chat with Mica", icon: MessageSquare, highlight: true },
  { path: "/campaigns", label: "Campaigns", icon: Megaphone },
  { path: "/calendar", label: "Content Calendar", icon: CalendarDays },
  { path: "/posts", label: "Posts Library", icon: FileStack },
  { path: "/ideas", label: "Content Ideas", icon: Lightbulb },
  { path: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const [location, navigate] = useLocation();

  const handleNav = (path: string) => {
    navigate(path);
    onClose?.();
  };

  return (
    <aside className="h-screen w-60 flex flex-col"
      style={{ background: "#0f326b", borderRight: "1px solid rgba(255,255,255,0.08)" }}>

      {/* Logo */}
      <div className="px-5 py-5 border-b flex items-start justify-between"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center mica-glow"
              style={{ background: "#118849" }}>
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-tight">Mica</div>
              <div className="text-xs" style={{ color: "#5e708d" }}>Social AI Agent</div>
            </div>
          </div>
          <div className="mt-3 text-xs px-2 py-1.5 rounded"
            style={{ background: "rgba(17,136,73,0.15)", color: "#118849", border: "1px solid rgba(17,136,73,0.25)" }}>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#118849] mr-1.5 mica-pulse" />
            Active & Autonomous
          </div>
        </div>
        {/* Close button — mobile only */}
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1 rounded hover:bg-white/10 transition-colors mt-1">
            <X size={16} style={{ color: "#5e708d" }} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ path, label, icon: Icon, highlight }) => {
          const isActive = location === path;
          return (
            <button
              key={path}
              onClick={() => handleNav(path)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all text-sm font-medium"
              style={{
                background: isActive
                  ? "rgba(17,136,73,0.2)"
                  : highlight && !isActive
                    ? "rgba(17,136,73,0.08)"
                    : "transparent",
                color: isActive
                  ? "#118849"
                  : highlight
                    ? "rgba(255,255,255,0.9)"
                    : "rgba(255,255,255,0.6)",
                border: isActive
                  ? "1px solid rgba(17,136,73,0.3)"
                  : highlight && !isActive
                    ? "1px solid rgba(17,136,73,0.15)"
                    : "1px solid transparent",
              }}>
              <Icon size={16} />
              <span>{label}</span>
              {highlight && !isActive && (
                <span className="ml-auto text-xs px-1.5 py-0.5 rounded"
                  style={{ background: "rgba(17,136,73,0.2)", color: "#118849" }}>AI</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Brand footer */}
      <div className="px-5 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="text-xs" style={{ color: "#5e708d" }}>Powered by</div>
        <a href="https://www.masakhegroup.co.za" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 mt-1 hover:opacity-80 transition-opacity">
          <span className="text-xs font-semibold text-white">Masakhe Group</span>
          <ExternalLink size={10} style={{ color: "#5e708d" }} />
        </a>
      </div>
    </aside>
  );
}
