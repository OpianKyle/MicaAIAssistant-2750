import { useEffect, useState } from "react";
import { Shell } from "../components/layout/shell";
import { TopBar } from "../components/layout/topbar";
import { PlatformBadge, ContentTypeBadge, ViralScore } from "../components/platform-badge";
import { useLocation } from "wouter";
import { Lightbulb, Sparkles, ArrowRight } from "lucide-react";

interface Idea {
  id: string;
  title: string;
  description: string;
  platform: string;
  contentType: string;
  hook: string;
  viralScore: number;
  status: string;
  createdAt: string;
}

export default function IdeasPage() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);
  const [, navigate] = useLocation();

  useEffect(() => {
    fetch("/api/data/ideas").then(r => r.json()).then(data => {
      setIdeas(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const sortedIdeas = [...ideas].sort((a, b) => (b.viralScore || 0) - (a.viralScore || 0));

  return (
    <Shell>
      <TopBar
        title="Content Ideas"
        subtitle="Mica's viral idea bank"
        actions={
          <button
            onClick={() => { sessionStorage.setItem("mica_prompt", "Generate 10 high-viral content ideas for Masakhe SMME Builder across all platforms. Include a hook, platform, and viral score for each."); navigate("/mica"); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold hover:opacity-90 transition-all"
            style={{ background: "#118849", color: "white" }}>
            <Sparkles size={13} /> Generate
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: "#118849" }} />
          </div>
        ) : ideas.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center px-4">
            <Lightbulb size={36} className="mb-3 opacity-20" style={{ color: "#a78bfa" }} />
            <p className="font-semibold text-white mb-1">Ideas bank is empty</p>
            <p className="text-sm mb-4" style={{ color: "#5e708d" }}>Ask Mica to brainstorm viral content ideas</p>
            <button onClick={() => navigate("/mica")}
              className="px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-all"
              style={{ background: "#118849", color: "white" }}>
              Brainstorm with Mica
            </button>
          </div>
        ) : (
          /* Single column on mobile, 2 cols on desktop */
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sortedIdeas.map(idea => (
              <div key={idea.id} className="glass-card rounded-xl p-3 lg:p-4 group">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {idea.platform && idea.platform !== "all" && <PlatformBadge platform={idea.platform} />}
                    {idea.platform === "all" && (
                      <span className="text-xs px-2 py-0.5 rounded font-medium"
                        style={{ background: "rgba(167,139,250,0.15)", color: "#a78bfa", border: "1px solid rgba(167,139,250,0.25)" }}>
                        🌐 All
                      </span>
                    )}
                    {idea.contentType && <ContentTypeBadge type={idea.contentType} />}
                  </div>
                  {idea.viralScore != null && (
                    <span className="text-sm font-bold flex-shrink-0"
                      style={{ color: idea.viralScore >= 80 ? "#118849" : idea.viralScore >= 60 ? "#f59e0b" : "#ef4444" }}>
                      {idea.viralScore}🔥
                    </span>
                  )}
                </div>

                <h3 className="text-white font-bold text-xs sm:text-sm mb-1.5 leading-snug">{idea.title}</h3>

                {idea.hook && (
                  <div className="text-xs px-2.5 py-1.5 rounded-lg mb-2"
                    style={{ background: "rgba(17,136,73,0.1)", color: "#118849", border: "1px solid rgba(17,136,73,0.15)" }}>
                    "{idea.hook}"
                  </div>
                )}

                {idea.description && (
                  <p className="text-xs line-clamp-2 mb-2" style={{ color: "rgba(255,255,255,0.5)" }}>{idea.description}</p>
                )}

                {idea.viralScore != null && <ViralScore score={idea.viralScore} />}

                <button
                  onClick={() => {
                    sessionStorage.setItem("mica_prompt", `Create a full post based on this idea: "${idea.title}". Hook: "${idea.hook}". Platform: ${idea.platform}. Content type: ${idea.contentType}.`);
                    navigate("/mica");
                  }}
                  className="mt-2.5 flex items-center gap-1 text-xs font-semibold hover:opacity-80 transition-opacity"
                  style={{ color: "#118849" }}>
                  Create post <ArrowRight size={10} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}
