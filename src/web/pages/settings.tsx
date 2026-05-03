import { Shell } from "../components/layout/shell";
import { TopBar } from "../components/layout/topbar";
import { ExternalLink, Check, AlertCircle } from "lucide-react";

const PLATFORMS_CONFIG = [
  { platform: "TikTok", emoji: "🎵", color: "#ff0050", description: "Short-form video, trends", connected: false, connectUrl: "https://www.tiktok.com/" },
  { platform: "Facebook", emoji: "📘", color: "#1877f2", description: "Posts, ads, stories", connected: false, connectUrl: "https://www.facebook.com/" },
  { platform: "Instagram", emoji: "📸", color: "#e1306c", description: "Feed, Reels, Stories", connected: false, connectUrl: "https://www.instagram.com/" },
  { platform: "LinkedIn", emoji: "💼", color: "#0077b5", description: "Professional posts", connected: false, connectUrl: "https://www.linkedin.com/" },
];

const BRAND_CONFIG = [
  { label: "Brand Name", value: "Masakhe SMME Builder" },
  { label: "Website", value: "www.masakhegroup.co.za" },
  { label: "Portal", value: "www.masakheportal.co.za" },
  { label: "Promo Code", value: "WELCOME50" },
  { label: "Contact", value: "hello@masakhegroup.co.za" },
];

const MICA_CONFIG = [
  { label: "Autonomy", value: "Full Auto (organic) + Approval for Paid Ads" },
  { label: "Target Market", value: "South African SMEs, 22–55" },
  { label: "AI Model", value: "Claude Sonnet 4.5" },
  { label: "Tone", value: "Bold, Inspirational, Professional" },
  { label: "Goal", value: "Awareness, Leads, Sales, Engagement" },
];

export default function SettingsPage() {
  return (
    <Shell>
      <TopBar title="Settings" subtitle="Mica configuration & platform connections" />

      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">

        {/* Platform Connections */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <h3 className="text-white font-bold text-sm">Platform Connections</h3>
            <p className="text-xs mt-0.5" style={{ color: "#5e708d" }}>Connect accounts so Mica can publish directly</p>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            {PLATFORMS_CONFIG.map(({ platform, emoji, color, description, connected, connectUrl }) => (
              <div key={platform} className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                    {emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="text-white font-semibold text-sm">{platform}</div>
                    <div className="text-xs hidden sm:block" style={{ color: "#5e708d" }}>{description}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {connected ? (
                    <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#118849" }}>
                      <Check size={11} /> Connected
                    </span>
                  ) : (
                    <span className="hidden sm:flex items-center gap-1 text-xs" style={{ color: "#f59e0b" }}>
                      <AlertCircle size={11} /> Not connected
                    </span>
                  )}
                  <a href={connectUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:opacity-80 transition-all"
                    style={{
                      background: `${color}15`,
                      color: color,
                      border: `1px solid ${color}30`,
                    }}>
                    Connect <ExternalLink size={9} />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="px-4 py-2.5 text-xs border-t" style={{ borderColor: "rgba(255,255,255,0.04)", color: "#5e708d" }}>
            💡 Use the <strong className="text-white/50">Connectors</strong> button in Runable chat to authenticate each platform.
          </div>
        </div>

        {/* Brand + Mica config — side by side on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Brand */}
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <h3 className="text-white font-bold text-sm">Brand Config</h3>
            </div>
            <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
              {BRAND_CONFIG.map(({ label, value }) => (
                <div key={label} className="px-4 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-xs flex-shrink-0" style={{ color: "#5e708d" }}>{label}</span>
                  <span className="text-xs font-medium text-white text-right truncate">{value}</span>
                </div>
              ))}
            </div>
            <div className="px-4 py-3 border-t flex items-center gap-2" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
              {["#192943", "#0f326b", "#118849", "#ffffff"].map(color => (
                <div key={color} className="w-5 h-5 rounded" style={{ background: color, border: "1px solid rgba(255,255,255,0.1)" }} title={color} />
              ))}
              <span className="text-xs" style={{ color: "#5e708d" }}>Open Sans</span>
            </div>
          </div>

          {/* Mica */}
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              <h3 className="text-white font-bold text-sm">Mica Config</h3>
            </div>
            <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
              {MICA_CONFIG.map(({ label, value }) => (
                <div key={label} className="px-4 py-2.5 flex items-start justify-between gap-2">
                  <span className="text-xs flex-shrink-0" style={{ color: "#5e708d" }}>{label}</span>
                  <span className="text-xs font-medium text-white text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-xl p-4 text-center"
          style={{ background: "linear-gradient(135deg, #0f326b 0%, #192943 100%)", border: "1px solid rgba(17,136,73,0.2)" }}>
          <div className="text-white font-bold mb-1">Masakhe SMME Builder</div>
          <p className="text-xs sm:text-sm mb-3" style={{ color: "rgba(255,255,255,0.6)" }}>The all-in-one platform for SA small businesses</p>
          <div className="flex gap-2 justify-center">
            <a href="https://www.masakhegroup.co.za" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold hover:opacity-80 transition-all"
              style={{ background: "#118849", color: "white" }}>
              Website <ExternalLink size={11} />
            </a>
            <a href="https://www.masakheportal.co.za" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold hover:opacity-80 transition-all"
              style={{ background: "rgba(255,255,255,0.08)", color: "white", border: "1px solid rgba(255,255,255,0.12)" }}>
              Portal <ExternalLink size={11} />
            </a>
          </div>
        </div>

      </div>
    </Shell>
  );
}
