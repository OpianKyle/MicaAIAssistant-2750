import { useEffect, useState } from "react";
import { Shell } from "../components/layout/shell";
import { TopBar } from "../components/layout/topbar";
import { PlatformBadge, StatusBadge } from "../components/platform-badge";
import { useLocation } from "wouter";
import { CalendarDays, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface Post {
  id: string;
  platform: string;
  contentType: string;
  status: string;
  caption: string;
  hook: string;
  engagementScore: number;
  scheduledAt: string;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function CalendarPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [date, setDate] = useState(new Date(2026, 4, 1));
  const [, navigate] = useLocation();

  useEffect(() => {
    fetch("/api/data/posts").then(r => r.json()).then(setPosts).catch(() => {});
  }, []);

  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });

  const getPostsForDay = (day: number | null) => {
    if (!day) return [];
    return posts.filter(p => {
      if (!p.scheduledAt) return false;
      const d = new Date(p.scheduledAt);
      return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
    });
  };

  const today = new Date();
  const isToday = (day: number | null) =>
    day !== null && today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

  const scheduledPosts = posts.filter(p => p.status === "scheduled" && p.scheduledAt);

  const platformColor: Record<string, string> = {
    tiktok: "#ff0050", instagram: "#e1306c", facebook: "#1877f2", linkedin: "#0077b5"
  };
  const platformEmoji: Record<string, string> = {
    tiktok: "🎵", instagram: "📸", facebook: "📘", linkedin: "💼"
  };

  return (
    <Shell>
      <TopBar
        title="Content Calendar"
        subtitle="Scheduled posts across all platforms"
        actions={
          <button
            onClick={() => { sessionStorage.setItem("mica_prompt", "Create and schedule a full week of content for Masakhe SMME Builder starting next Monday. Mix all platforms."); navigate("/mica"); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold hover:opacity-90 transition-all"
            style={{ background: "#118849", color: "white" }}>
            <Sparkles size={13} /> Schedule Week
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">

        <div className="glass-card rounded-xl overflow-hidden">
          {/* Month nav */}
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <button onClick={() => setDate(new Date(year, month - 1, 1))}
              className="p-2 rounded-lg hover:bg-white/5 transition-colors">
              <ChevronLeft size={16} style={{ color: "#5e708d" }} />
            </button>
            <h2 className="text-white font-bold text-sm sm:text-base">{MONTHS[month]} {year}</h2>
            <button onClick={() => setDate(new Date(year, month + 1, 1))}
              className="p-2 rounded-lg hover:bg-white/5 transition-colors">
              <ChevronRight size={16} style={{ color: "#5e708d" }} />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            {DAYS.map(d => (
              <div key={d} className="py-1.5 text-center text-xs font-bold uppercase tracking-wide" style={{ color: "#5e708d" }}>
                <span className="hidden sm:inline">{d}</span>
                <span className="sm:hidden">{d[0]}</span>
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-7">
            {days.map((day, i) => {
              const dayPosts = getPostsForDay(day);
              return (
                <div key={i}
                  className="min-h-[52px] sm:min-h-[72px] border-r border-b p-1 sm:p-1.5 transition-colors hover:bg-white/[0.02]"
                  style={{
                    borderColor: "rgba(255,255,255,0.05)",
                    background: isToday(day) ? "rgba(17,136,73,0.08)" : undefined,
                  }}>
                  {day && (
                    <>
                      <div className={`text-xs font-bold mb-1 w-5 h-5 flex items-center justify-center rounded-full ${isToday(day) ? "bg-[#118849] text-white" : "text-white/40"}`}>
                        {day}
                      </div>
                      <div className="space-y-0.5">
                        {dayPosts.slice(0, 2).map(post => (
                          <div key={post.id}
                            className="px-1 py-0.5 rounded text-xs truncate font-medium hidden sm:block"
                            style={{
                              background: `${platformColor[post.platform] || "#5e708d"}20`,
                              color: platformColor[post.platform] || "#5e708d",
                            }}>
                            {platformEmoji[post.platform]} {post.hook?.slice(0, 10) || "Post"}
                          </div>
                        ))}
                        {/* Mobile: just dots */}
                        {dayPosts.length > 0 && (
                          <div className="flex gap-0.5 sm:hidden flex-wrap">
                            {dayPosts.slice(0, 3).map(post => (
                              <div key={post.id} className="w-1.5 h-1.5 rounded-full"
                                style={{ background: platformColor[post.platform] || "#5e708d" }} />
                            ))}
                          </div>
                        )}
                        {dayPosts.length > 2 && (
                          <div className="text-xs hidden sm:block" style={{ color: "#5e708d" }}>+{dayPosts.length - 2}</div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming list */}
        <div className="glass-card rounded-xl">
          <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <h3 className="text-white font-bold text-sm">Upcoming Posts</h3>
            <p className="text-xs mt-0.5" style={{ color: "#5e708d" }}>{scheduledPosts.length} in queue</p>
          </div>
          {scheduledPosts.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <CalendarDays size={24} className="mx-auto mb-2 opacity-20" style={{ color: "#118849" }} />
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>No posts scheduled</p>
              <p className="text-xs mt-1" style={{ color: "#5e708d" }}>Ask Mica to build your content calendar</p>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
              {scheduledPosts.slice(0, 10).map(post => (
                <div key={post.id} className="px-4 py-3 flex items-center gap-3">
                  <div className="text-center min-w-[40px] flex-shrink-0">
                    <div className="text-xs font-bold text-white">
                      {new Date(post.scheduledAt).toLocaleDateString("en-ZA", { timeZone: "Africa/Johannesburg", day: "2-digit" })}
                    </div>
                    <div className="text-xs" style={{ color: "#5e708d" }}>
                      {new Date(post.scheduledAt).toLocaleDateString("en-ZA", { timeZone: "Africa/Johannesburg", month: "short" })}
                    </div>
                  </div>
                  <PlatformBadge platform={post.platform} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm text-white truncate font-medium">
                      {post.hook || post.caption?.slice(0, 50) || "Post"}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "#5e708d" }}>
                      {new Date(post.scheduledAt).toLocaleTimeString("en-ZA", { timeZone: "Africa/Johannesburg", hour: "2-digit", minute: "2-digit" })} SAST
                    </p>
                  </div>
                  <StatusBadge status={post.status} />
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </Shell>
  );
}
