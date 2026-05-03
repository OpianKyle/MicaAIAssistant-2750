interface PlatformBadgeProps {
  platform: string;
  size?: "sm" | "md";
}

const PLATFORMS: Record<string, { label: string; className: string; emoji: string }> = {
  facebook: { label: "Facebook", className: "badge-facebook", emoji: "📘" },
  instagram: { label: "Instagram", className: "badge-instagram", emoji: "📸" },
  tiktok: { label: "TikTok", className: "badge-tiktok", emoji: "🎵" },
  linkedin: { label: "LinkedIn", className: "badge-linkedin", emoji: "💼" },
};

export function PlatformBadge({ platform, size = "sm" }: PlatformBadgeProps) {
  const config = PLATFORMS[platform.toLowerCase()] || { label: platform, className: "", emoji: "📱" };
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1";

  return (
    <span className={`inline-flex items-center gap-1 rounded font-medium border ${config.className} ${sizeClass}`}>
      <span>{config.emoji}</span>
      <span>{config.label}</span>
    </span>
  );
}

export function ContentTypeBadge({ type }: { type: string }) {
  const labels: Record<string, string> = {
    image: "📷 Image",
    carousel: "🎠 Carousel",
    video_script: "🎬 Video Script",
    story: "⚡ Story",
    long_form: "📝 Long Form",
    ad_copy: "💰 Ad Copy",
  };
  return (
    <span className="inline-flex items-center text-xs px-2 py-0.5 rounded font-medium"
      style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.1)" }}>
      {labels[type] || type}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const configs: Record<string, { label: string; color: string; bg: string }> = {
    draft: { label: "Draft", color: "#5e708d", bg: "rgba(94,112,141,0.15)" },
    scheduled: { label: "Scheduled", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
    published: { label: "Published", color: "#118849", bg: "rgba(17,136,73,0.15)" },
    pending_approval: { label: "Needs Approval", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
    active: { label: "Active", color: "#118849", bg: "rgba(17,136,73,0.15)" },
    paused: { label: "Paused", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
    completed: { label: "Completed", color: "#5e708d", bg: "rgba(94,112,141,0.15)" },
    rejected: { label: "Rejected", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
  };

  const config = configs[status] || { label: status, color: "#5e708d", bg: "rgba(94,112,141,0.15)" };
  return (
    <span className="inline-flex items-center text-xs px-2 py-0.5 rounded font-semibold"
      style={{ color: config.color, background: config.bg, border: `1px solid ${config.color}30` }}>
      {config.label}
    </span>
  );
}

export function ViralScore({ score }: { score: number }) {
  const color = score >= 80 ? "#118849" : score >= 60 ? "#f59e0b" : "#ef4444";
  const label = score >= 80 ? "🔥 High Viral" : score >= 60 ? "⚡ Good" : "📊 Low";

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: color }} />
      </div>
      <span className="text-xs font-bold" style={{ color }}>{score}</span>
      <span className="text-xs" style={{ color: "#5e708d" }}>{label}</span>
    </div>
  );
}
