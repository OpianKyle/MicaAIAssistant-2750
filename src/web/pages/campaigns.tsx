import { useEffect, useState } from "react";
import { Shell } from "../components/layout/shell";
import { TopBar } from "../components/layout/topbar";
import { PlatformBadge, StatusBadge } from "../components/platform-badge";
import { useLocation } from "wouter";
import { Megaphone, Plus, Play, Pause, Target, Calendar } from "lucide-react";

interface Campaign {
  id: string;
  name: string;
  goal: string;
  platforms: string;
  status: string;
  startDate: string;
  endDate: string;
  budget: number;
  targetAudience: string;
  tone: string;
  notes: string;
  postsCreated: number;
  postsPublished: number;
  createdAt: string;
}

const GOAL_LABELS: Record<string, string> = {
  awareness: "🔊 Brand Awareness",
  leads: "🎯 Lead Generation",
  sales: "💰 Drive Sales",
  engagement: "💬 Engagement",
  followers: "👥 Grow Followers",
};

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [, navigate] = useLocation();

  const load = () => {
    setLoading(true);
    fetch("/api/data/campaigns").then(r => r.json()).then(data => {
      setCampaigns(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const toggleStatus = async (id: string, current: string) => {
    const next = current === "active" ? "paused" : "active";
    await fetch(`/api/data/campaigns/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    load();
  };

  return (
    <Shell>
      <TopBar
        title="Campaigns"
        subtitle="All campaigns managed by Mica"
        actions={
          <button
            onClick={() => { sessionStorage.setItem("mica_prompt", "Create a new social media campaign for Masakhe SMME Builder."); navigate("/mica"); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold hover:opacity-90 transition-all"
            style={{ background: "#118849", color: "white" }}>
            <Plus size={13} /> New
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: "#118849" }} />
          </div>
        ) : campaigns.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 px-4 text-center">
            <Megaphone size={36} className="mb-3 opacity-20" style={{ color: "#118849" }} />
            <p className="font-semibold text-white mb-1">No campaigns yet</p>
            <p className="text-sm mb-4" style={{ color: "#5e708d" }}>Ask Mica to create your first campaign</p>
            <button onClick={() => navigate("/mica")}
              className="px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-all"
              style={{ background: "#118849", color: "white" }}>
              Launch with Mica
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {campaigns.map(campaign => {
              const platforms = (() => { try { return JSON.parse(campaign.platforms); } catch { return []; } })();
              return (
                <div key={campaign.id} className="glass-card rounded-xl p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <h3 className="text-white font-bold text-sm">{campaign.name}</h3>
                        <StatusBadge status={campaign.status} />
                      </div>
                      <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                        <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>
                          {GOAL_LABELS[campaign.goal] || campaign.goal}
                        </span>
                        {platforms.slice(0, 3).map((p: string) => <PlatformBadge key={p} platform={p} />)}
                        {platforms.length > 3 && (
                          <span className="text-xs" style={{ color: "#5e708d" }}>+{platforms.length - 3}</span>
                        )}
                      </div>
                      {campaign.targetAudience && (
                        <p className="text-xs" style={{ color: "#5e708d" }}>
                          <span className="text-white/40 mr-1">Audience:</span>
                          <span className="line-clamp-1">{campaign.targetAudience}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-2 flex-shrink-0">
                      <button
                        onClick={() => toggleStatus(campaign.id, campaign.status)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium hover:opacity-80 transition-all"
                        style={{
                          background: campaign.status === "active" ? "rgba(245,158,11,0.15)" : "rgba(17,136,73,0.15)",
                          color: campaign.status === "active" ? "#f59e0b" : "#118849",
                          border: `1px solid ${campaign.status === "active" ? "rgba(245,158,11,0.3)" : "rgba(17,136,73,0.3)"}`,
                        }}>
                        {campaign.status === "active" ? <><Pause size={11} /> Pause</> : <><Play size={11} /> Activate</>}
                      </button>
                      {campaign.startDate && (
                        <div className="text-xs text-right" style={{ color: "#5e708d" }}>
                          <Calendar size={10} className="inline mr-1" />{campaign.startDate}
                        </div>
                      )}
                      {campaign.budget && (
                        <div className="text-xs font-semibold" style={{ color: "#f59e0b" }}>
                          R{campaign.budget.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>
                  {campaign.notes && (
                    <p className="text-xs mt-2 line-clamp-2" style={{ color: "rgba(255,255,255,0.4)" }}>{campaign.notes}</p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Shell>
  );
}
