import { Bell } from "lucide-react";

interface TopBarProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function TopBar({ title, subtitle, actions }: TopBarProps) {
  return (
    <header className="h-[56px] flex items-center justify-between px-4 lg:px-6 border-b flex-shrink-0"
      style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(13,31,53,0.8)", backdropFilter: "blur(12px)" }}>
      <div className="min-w-0">
        <h1 className="text-white font-bold text-sm lg:text-base leading-tight truncate">{title}</h1>
        {subtitle && <p className="text-xs mt-0.5 truncate hidden sm:block" style={{ color: "#5e708d" }}>{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {actions}
        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors">
          <Bell size={15} style={{ color: "#5e708d" }} />
        </button>
      </div>
    </header>
  );
}
