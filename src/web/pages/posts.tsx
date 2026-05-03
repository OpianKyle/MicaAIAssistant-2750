import { useEffect, useState } from "react";
import { Shell } from "../components/layout/shell";
import { TopBar } from "../components/layout/topbar";
import { PlatformBadge, ContentTypeBadge, StatusBadge, ViralScore } from "../components/platform-badge";
import { useLocation } from "wouter";
import { FileStack, CheckCircle, XCircle, Trash2, ChevronDown, ChevronUp, Plus } from "lucide-react";

interface Post {
  id: string;
  platform: string;
  contentType: string;
  status: string;
  caption: string;
  hook: string;
  hashtags: string;
  videoScript: string;
  adCopy: string;
  isPaidAd: boolean;
  scheduledAt: string;
  publishedAt: string;
  engagementScore: number;
  notes: string;
  createdAt: string;
}

const FILTER_STATUSES = ["all", "draft", "scheduled", "published", "pending_approval"];
const FILTER_PLATFORMS = ["all", "facebook", "instagram", "tiktok", "linkedin"];

function PostCard({ post, onApprove, onReject, onDelete }: {
  post: Post;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const hashtags = (() => { try { return JSON.parse(post.hashtags || "[]"); } catch { return []; } })();

  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <div className="p-3 lg:p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
              <PlatformBadge platform={post.platform} />
              <ContentTypeBadge type={post.contentType} />
              <StatusBadge status={post.status} />
              {post.isPaidAd && (
                <span className="text-xs px-1.5 py-0.5 rounded font-semibold"
                  style={{ background: "rgba(239,68,68,0.15)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.25)" }}>
                  💰 Ad
                </span>
              )}
            </div>
            {post.hook && (
              <p className="text-xs sm:text-sm font-bold text-white truncate">"{post.hook}"</p>
            )}
            {post.caption && !post.hook && (
              <p className="text-xs text-white/50 truncate">{post.caption.slice(0, 80)}...</p>
            )}
            {post.engagementScore != null && (
              <div className="mt-1.5 max-w-40">
                <ViralScore score={post.engagementScore} />
              </div>
            )}
          </div>

          <div className="flex items-center gap-1 flex-shrink-0 ml-1">
            {post.status === "pending_approval" && (
              <>
                <button onClick={() => onApprove(post.id)}
                  className="p-1.5 rounded-lg hover:bg-green-500/10 transition-colors" title="Approve">
                  <CheckCircle size={16} style={{ color: "#118849" }} />
                </button>
                <button onClick={() => onReject(post.id)}
                  className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors" title="Reject">
                  <XCircle size={16} style={{ color: "#ef4444" }} />
                </button>
              </>
            )}
            <button onClick={() => setExpanded(!expanded)}
              className="p-1.5 rounded-lg hover:bg-white/5 transition-colors">
              {expanded ? <ChevronUp size={14} style={{ color: "#5e708d" }} /> : <ChevronDown size={14} style={{ color: "#5e708d" }} />}
            </button>
            <button onClick={() => onDelete(post.id)}
              className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors">
              <Trash2 size={13} style={{ color: "#5e708d" }} />
            </button>
          </div>
        </div>

        {post.scheduledAt && (
          <div className="mt-1.5 text-xs" style={{ color: "#f59e0b" }}>
            🕐 {new Date(post.scheduledAt).toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg", weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })} SAST
          </div>
        )}
      </div>

      {expanded && (
        <div className="border-t px-3 lg:px-4 py-3 space-y-3" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.15)" }}>
          {post.caption && (
            <div>
              <div className="text-xs font-bold mb-1" style={{ color: "#5e708d" }}>CAPTION</div>
              <p className="text-xs sm:text-sm whitespace-pre-wrap" style={{ color: "rgba(255,255,255,0.8)" }}>{post.caption}</p>
            </div>
          )}
          {post.videoScript && (
            <div>
              <div className="text-xs font-bold mb-1" style={{ color: "#5e708d" }}>VIDEO SCRIPT</div>
              <pre className="text-xs whitespace-pre-wrap p-2.5 rounded-lg overflow-x-auto"
                style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.7)", fontFamily: "monospace" }}>
                {post.videoScript}
              </pre>
            </div>
          )}
          {post.adCopy && (
            <div>
              <div className="text-xs font-bold mb-1" style={{ color: "#ef4444" }}>AD COPY</div>
              <p className="text-xs sm:text-sm whitespace-pre-wrap" style={{ color: "rgba(255,255,255,0.8)" }}>{post.adCopy}</p>
            </div>
          )}
          {hashtags.length > 0 && (
            <div>
              <div className="text-xs font-bold mb-1.5" style={{ color: "#5e708d" }}>HASHTAGS</div>
              <div className="flex flex-wrap gap-1.5">
                {hashtags.map((tag: string) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded"
                    style={{ background: "rgba(17,136,73,0.15)", color: "#118849", border: "1px solid rgba(17,136,73,0.2)" }}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
          {post.notes && (
            <div>
              <div className="text-xs font-bold mb-1" style={{ color: "#5e708d" }}>NOTES</div>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{post.notes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [platformFilter, setPlatformFilter] = useState("all");
  const [, navigate] = useLocation();

  const load = () => {
    setLoading(true);
    fetch("/api/data/posts").then(r => r.json()).then(data => {
      setPosts(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/data/posts/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  };

  const deletePost = async (id: string) => {
    await fetch(`/api/data/posts/${id}`, { method: "DELETE" });
    load();
  };

  const filtered = posts.filter(p => {
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    if (platformFilter !== "all" && p.platform !== platformFilter) return false;
    return true;
  });

  const pendingApproval = posts.filter(p => p.status === "pending_approval");

  return (
    <Shell>
      <TopBar
        title="Posts Library"
        subtitle={`${posts.length} posts by Mica`}
        actions={
          <button
            onClick={() => { sessionStorage.setItem("mica_prompt", "Create a viral post for Masakhe SMME Builder."); navigate("/mica"); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold hover:opacity-90 transition-all"
            style={{ background: "#118849", color: "white" }}>
            <Plus size={13} /> Create
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-3">
        {pendingApproval.length > 0 && (
          <div className="rounded-xl p-3 flex items-center gap-3"
            style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
            <span className="text-xl">⚠️</span>
            <div>
              <div className="text-sm font-bold text-white">{pendingApproval.length} paid ad{pendingApproval.length > 1 ? "s" : ""} need approval</div>
              <div className="text-xs mt-0.5" style={{ color: "#5e708d" }}>Review and approve or reject below</div>
            </div>
          </div>
        )}

        {/* Filters — horizontal scroll on mobile */}
        <div className="space-y-2">
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {FILTER_STATUSES.map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-all flex-shrink-0"
                style={{
                  background: statusFilter === s ? "rgba(17,136,73,0.2)" : "rgba(255,255,255,0.05)",
                  color: statusFilter === s ? "#118849" : "rgba(255,255,255,0.5)",
                  border: `1px solid ${statusFilter === s ? "rgba(17,136,73,0.3)" : "rgba(255,255,255,0.08)"}`,
                }}>
                {s.replace("_", " ")}
              </button>
            ))}
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {FILTER_PLATFORMS.map(p => (
              <button key={p} onClick={() => setPlatformFilter(p)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-all flex-shrink-0"
                style={{
                  background: platformFilter === p ? "rgba(17,136,73,0.2)" : "rgba(255,255,255,0.05)",
                  color: platformFilter === p ? "#118849" : "rgba(255,255,255,0.5)",
                  border: `1px solid ${platformFilter === p ? "rgba(17,136,73,0.3)" : "rgba(255,255,255,0.08)"}`,
                }}>
                {p}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: "#118849" }} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <FileStack size={32} className="mb-3 opacity-20" style={{ color: "#118849" }} />
            <p className="font-semibold text-white text-sm mb-1">No posts found</p>
            <p className="text-xs" style={{ color: "#5e708d" }}>Ask Mica to start creating content</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onApprove={(id) => updateStatus(id, "scheduled")}
                onReject={(id) => updateStatus(id, "rejected")}
                onDelete={deletePost}
              />
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}
