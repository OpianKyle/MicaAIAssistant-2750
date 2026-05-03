import { useEffect, useState } from "react";
import { Shell } from "../components/layout/shell";
import { TopBar } from "../components/layout/topbar";
import { PlatformBadge, StatusBadge, ViralScore } from "../components/platform-badge";
import { useLocation } from "wouter";
import {
  Megaphone, FileStack, CalendarDays, Lightbulb,
  TrendingUp, Zap, Clock, AlertCircle, ArrowRight, Sparkles
} from "lucide-react";

interface Stats {
  totalCampaigns: number;
  activeCampaigns: number;
  totalPosts: number;
  scheduledPosts: number;
  publishedPosts: number;
  draftPosts: number;
  pendingApproval: number;
  totalIdeas: number;
  avgViralScore: number;
}

interface Post {
  id: string;
  platform: string;
  contentType: string;
  status: string;
  caption: string;
  hook: string;
  engagementScore: number;
  isPaidAd: boolean;
  scheduledAt: string;
  createdAt: string;
}

const QUICK_COMMANDS = [
  { label: "Create May Campaign", prompt: "Create a full social media campaign for May 2026 across all platforms for Masakhe SMME Builder. Include awareness and lead generation goals." },
  { label: "5 TikTok Hooks", prompt: "Generate 5 high-viral TikTok hooks for Masakhe SMME Builder targeting SA small business owners." },
  { label: "LinkedIn Post", prompt: "Write a viral LinkedIn thought leadership post about the digital transformation of South African SMEs." },
  { label: "Instagram Carousel", prompt: "Create a viral Instagram carousel: '5 Business Hacks That Save SA SMEs R10,000 a Month'" },
];

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [, navigate] = useLocation();

  useEffect(() => {
    fetch("/api/data/stats").then(r => r.json()).then(setStats).catch(() => {});
    fetch("/api/data/posts").then(r => r.json()).then((data: Post[]) => setRecentPosts(data.slice(0, 5))).catch(() => {});
  }, []);

  const statCards = [
    { label: "Active Campaigns", value: stats?.activeCampaigns ?? "–", icon: Megaphone, color: "#118849", sub: `${stats?.totalCampaigns ?? 0} total` },
    { label: "Scheduled", value: stats?.scheduledPosts ?? "–", icon: CalendarDays, color: "#1877f2", sub: `${stats?.totalPosts ?? 0} posts` },
    { label: "Published", value: stats?.publishedPosts ?? "–", icon: TrendingUp, color: "#118849", sub: "all time" },
    { label: "Need Approval", value: stats?.pendingApproval ?? "–", icon: AlertCircle, color: stats?.pendingApproval ? "#ef4444" : "#5e708d", sub: "paid ads" },
    { label: "Viral Score", value: stats?.avgViralScore ?? "–", icon: Zap, color: "#f59e0b", sub: "avg quality" },
    { label: "Ideas Bank", value: stats?.totalIdeas ?? "–", icon: Lightbulb, color: "#a78bfa", sub: "ready" },
  ];

  return (
    <Shell>
      <TopBar
        title="Dashboard"
        subtitle="Masakhe SMME Builder — Command Centre"
        actions={
          <button
            onClick={() => navigate("/mica")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "#118849", color: "white" }}>
            <Sparkles size={13} />
            <span>Talk to Mica</span>
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4 lg:space-y-6">

        {/* Welcome banner */}
        <div className="rounded-xl p-4 lg:p-5 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #0f326b 0%, #192943 100%)", border: "1px solid rgba(17,136,73,0.3)" }}>
          <div className="absolute right-0 top-0 w-32 h-32 rounded-full opacity-10"
            style={{ background: "#118849", transform: "translate(20%, -30%)" }} />
          <div className="relative">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-[#118849] mica-pulse" />
              <span className="text-xs font-semibold" style={{ color: "#118849" }}>MICA IS ACTIVE</span>
            </div>
            <h2 className="text-white font-bold text-lg lg:text-xl mb-1">Good morning, Masakhe 👋</h2>
            <p className="text-xs lg:text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
              Organic posts go live automatically. Paid ads wait for your approval.
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd.label}
                  onClick={() => { sessionStorage.setItem("mica_prompt", cmd.prompt); navigate("/mica"); }}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all hover:opacity-80"
                  style={{ background: "rgba(17,136,73,0.2)", color: "#118849", border: "1px solid rgba(17,136,73,0.3)" }}>
                  <Zap size={10} />
                  {cmd.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats grid — 2 cols mobile, 3 cols desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {statCards.map(({ label, value, icon: Icon, color, sub }) => (
            <div key={label} className="glass-card rounded-xl p-3 lg:p-4">
              <div className="flex items-start justify-between mb-2 lg:mb-3">
                <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                  <Icon size={13} style={{ color }} />
                </div>
                {label === "Need Approval" && (value as number) > 0 && (
                  <span className="text-xs px-1.5 py-0.5 rounded animate-pulse"
                    style={{ background: "rgba(239,68,68,0.2)", color: "#ef4444" }}>!</span>
                )}
              </div>
              <div className="text-xl lg:text-2xl font-bold text-white mb-0.5">{value}</div>
              <div className="text-xs font-medium truncate" style={{ color }}>{label}</div>
              <div className="text-xs mt-0.5 hidden sm:block" style={{ color: "#5e708d" }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Recent posts */}
        <div className="glass-card rounded-xl">
          <div className="px-4 lg:px-5 py-3 lg:py-4 flex items-center justify-between border-b"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <div>
              <h3 className="text-white font-bold text-sm">Recent Content</h3>
              <p className="text-xs mt-0.5 hidden sm:block" style={{ color: "#5e708d" }}>Latest posts by Mica</p>
            </div>
            <button onClick={() => navigate("/posts")}
              className="flex items-center gap-1 text-xs hover:opacity-80 transition-opacity"
              style={{ color: "#118849" }}>
              View all <ArrowRight size={11} />
            </button>
          </div>

          {recentPosts.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <Sparkles size={28} className="mx-auto mb-3 opacity-20" style={{ color: "#118849" }} />
              <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>No posts yet</p>
              <p className="text-xs mt-1" style={{ color: "#5e708d" }}>Tell Mica to start creating content</p>
              <button onClick={() => navigate("/mica")}
                className="mt-4 px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-all"
                style={{ background: "#118849", color: "white" }}>
                Start with Mica →
              </button>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
              {recentPosts.map((post) => (
                <div key={post.id} className="px-4 lg:px-5 py-3 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                        <PlatformBadge platform={post.platform} />
                        <StatusBadge status={post.status} />
                        {post.isPaidAd && (
                          <span className="text-xs px-1.5 py-0.5 rounded font-semibold"
                            style={{ background: "rgba(239,68,68,0.15)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.25)" }}>
                            💰 Ad
                          </span>
                        )}
                      </div>
                      {post.hook && (
                        <p className="text-xs sm:text-sm font-semibold text-white truncate">"{post.hook}"</p>
                      )}
                    </div>
                    <div className="flex-shrink-0 w-20 lg:w-28">
                      {post.engagementScore != null && <ViralScore score={post.engagementScore} />}
                      {post.scheduledAt && (
                        <div className="flex items-center gap-1 mt-1">
                          <Clock size={9} style={{ color: "#f59e0b" }} />
                          <span className="text-xs" style={{ color: "#f59e0b" }}>
                            {new Date(post.scheduledAt).toLocaleDateString("en-ZA", { month: "short", day: "numeric" })}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Platforms overview — 2 cols mobile, 4 cols desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { platform: "TikTok", color: "#ff0050", desc: "Short hooks, trends", emoji: "🎵" },
            { platform: "Instagram", color: "#e1306c", desc: "Reels, Stories", emoji: "📸" },
            { platform: "Facebook", color: "#1877f2", desc: "Community & video", emoji: "📘" },
            { platform: "LinkedIn", color: "#0077b5", desc: "Thought leadership", emoji: "💼" },
          ].map(({ platform, color, desc, emoji }) => (
            <div key={platform} className="glass-card rounded-xl p-3 text-center">
              <div className="w-9 h-9 rounded-xl mx-auto mb-2 flex items-center justify-center text-lg"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                {emoji}
              </div>
              <div className="text-white font-bold text-xs lg:text-sm">{platform}</div>
              <div className="text-xs mt-0.5 hidden sm:block" style={{ color: "#5e708d" }}>{desc}</div>
            </div>
          ))}
        </div>

      </div>
    </Shell>
  );
}
