import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useState, useRef, useEffect } from "react";
import { Shell } from "../components/layout/shell";
import { TopBar } from "../components/layout/topbar";
import { PlatformBadge, ContentTypeBadge, ViralScore, StatusBadge } from "../components/platform-badge";
import { Send, Sparkles, Zap, RefreshCw } from "lucide-react";

const STARTER_PROMPTS = [
  "Create a full May 2026 campaign across all 4 platforms",
  "Write 3 viral TikTok hooks for SA SMEs",
  "LinkedIn carousel: '5 Reasons SA SMEs Fail'",
  "Facebook ad campaign for SA entrepreneurs",
  "Full week of Instagram content with calendar",
  "Instagram story sequence for the free trial",
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: "rgba(17,136,73,0.2)", border: "1px solid rgba(17,136,73,0.3)" }}>
        <Sparkles size={13} style={{ color: "#118849" }} />
      </div>
      <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="w-1.5 h-1.5 rounded-full bg-[#118849] typing-dot" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#118849] typing-dot" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#118849] typing-dot" />
        <span className="text-xs ml-1" style={{ color: "#5e708d" }}>Mica is working...</span>
      </div>
    </div>
  );
}

function ToolCard({ type, data }: { type: string; data: Record<string, unknown> }) {
  if (type === "createCampaign") {
    const result = (data as { output?: Record<string, unknown> }).output as Record<string, unknown> | undefined;
    if (!result?.success) return null;
    return (
      <div className="rounded-xl p-3 my-2" style={{ background: "rgba(17,136,73,0.1)", border: "1px solid rgba(17,136,73,0.25)" }}>
        <div className="text-xs font-bold uppercase tracking-wide mb-1.5" style={{ color: "#118849" }}>📣 Campaign Created</div>
        <div className="text-white font-bold text-sm">{result.name as string}</div>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.7)" }}>
            {result.goal as string}
          </span>
          {(result.platforms as string[])?.map(p => <PlatformBadge key={p} platform={p} />)}
        </div>
      </div>
    );
  }

  if (type === "createPost") {
    const result = (data as { output?: Record<string, unknown> }).output as Record<string, unknown> | undefined;
    if (!result?.success) return null;
    return (
      <div className="rounded-xl p-3 my-2" style={{
        background: result.isPaidAd ? "rgba(239,68,68,0.08)" : "rgba(17,136,73,0.08)",
        border: `1px solid ${result.isPaidAd ? "rgba(239,68,68,0.25)" : "rgba(17,136,73,0.2)"}`
      }}>
        <div className="text-xs font-bold uppercase tracking-wide mb-1.5"
          style={{ color: result.isPaidAd ? "#ef4444" : "#118849" }}>
          {result.isPaidAd ? "⚠️ Paid Ad — Awaiting Approval" : "✅ Post Created"}
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <PlatformBadge platform={result.platform as string} />
          <ContentTypeBadge type={result.contentType as string} />
          <StatusBadge status={result.status as string} />
        </div>
        {result.engagementScore != null && (
          <div className="mt-2 max-w-48">
            <ViralScore score={result.engagementScore as number} />
          </div>
        )}
      </div>
    );
  }

  if (type === "schedulePost") {
    const result = (data as { output?: Record<string, unknown> }).output as Record<string, unknown> | undefined;
    if (!result?.success) return null;
    return (
      <div className="rounded-xl p-3 my-2" style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
        <span className="text-xs font-bold" style={{ color: "#f59e0b" }}>🕐 Scheduled</span>
        <div className="text-sm text-white mt-0.5">{result.formattedTime as string} SAST</div>
        {result.reason && <div className="text-xs mt-0.5" style={{ color: "#5e708d" }}>{result.reason as string}</div>}
      </div>
    );
  }

  if (type === "generateContentIdeas") {
    const result = (data as { output?: Record<string, unknown> }).output as Record<string, unknown> | undefined;
    if (!result?.success) return null;
    const ideas = result.ideas as Array<{ title: string; platform: string; viralScore: number; hook: string }>;
    return (
      <div className="rounded-xl p-3 my-2" style={{ background: "rgba(167,139,250,0.08)", border: "1px solid rgba(167,139,250,0.2)" }}>
        <div className="text-xs font-bold mb-2" style={{ color: "#a78bfa" }}>💡 {result.count as number} Ideas Generated</div>
        <div className="space-y-2">
          {ideas?.slice(0, 4).map((idea, i) => (
            <div key={i} className="flex items-start gap-2">
              <PlatformBadge platform={idea.platform === "all" ? "tiktok" : idea.platform} />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-white truncate">{idea.title}</div>
                <div className="text-xs truncate" style={{ color: "#5e708d" }}>"{idea.hook}"</div>
              </div>
              <span className="text-xs font-bold flex-shrink-0" style={{ color: idea.viralScore >= 80 ? "#118849" : "#f59e0b" }}>
                {idea.viralScore}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "analyzeViralPotential") {
    const result = (data as { output?: Record<string, unknown> }).output as Record<string, unknown> | undefined;
    if (!result?.success) return null;
    const factors = result.viralFactors as Record<string, number>;
    return (
      <div className="rounded-xl p-3 my-2" style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
        <div className="text-xs font-bold mb-2" style={{ color: "#f59e0b" }}>⚡ Viral Analysis</div>
        <div className="mb-2"><ViralScore score={result.viralScore as number} /></div>
        {factors && (
          <div className="grid grid-cols-2 gap-1 mt-2">
            {Object.entries(factors).map(([key, val]) => (
              <div key={key} className="flex justify-between text-xs">
                <span style={{ color: "#5e708d" }}>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="font-bold" style={{ color: val >= 8 ? "#118849" : val >= 6 ? "#f59e0b" : "#ef4444" }}>{val}/10</span>
              </div>
            ))}
          </div>
        )}
        <div className="text-xs mt-1.5" style={{ color: "#5e708d" }}>Est. reach: {result.estimatedReach as string}</div>
      </div>
    );
  }

  return null;
}

function MessageBubble({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-2 lg:gap-3 px-3 lg:px-4 py-2.5 ${isUser ? "flex-row-reverse" : ""}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1 mica-glow"
          style={{ background: "rgba(17,136,73,0.2)", border: "1px solid rgba(17,136,73,0.4)" }}>
          <Sparkles size={13} style={{ color: "#118849" }} />
        </div>
      )}

      <div className={`flex-1 max-w-[90%] lg:max-w-[85%] ${isUser ? "items-end flex flex-col" : ""}`}>
        {message.parts.map((part, i) => {
          if (part.type === "text") {
            return (
              <div key={i} className={`px-3 lg:px-4 py-2.5 rounded-xl text-sm leading-relaxed ${isUser ? "rounded-tr-sm" : "rounded-tl-sm"}`}
                style={{
                  background: isUser ? "#118849" : "rgba(255,255,255,0.05)",
                  color: isUser ? "white" : "rgba(255,255,255,0.9)",
                  border: isUser ? "none" : "1px solid rgba(255,255,255,0.08)",
                  borderLeft: !isUser ? "2px solid #118849" : undefined,
                  whiteSpace: "pre-wrap",
                }}>
                {part.text}
              </div>
            );
          }

          if (part.type?.startsWith("tool-")) {
            const toolName = part.type.replace("tool-", "");
            return <ToolCard key={i} type={toolName} data={part as Record<string, unknown>} />;
          }

          return null;
        })}
      </div>
    </div>
  );
}

export default function MicaChat() {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/agent/messages" }),
  });

  const isLoading = status === "streaming" || status === "submitted";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    const savedPrompt = sessionStorage.getItem("mica_prompt");
    if (savedPrompt) {
      sessionStorage.removeItem("mica_prompt");
      setInput(savedPrompt);
      setTimeout(() => textareaRef.current?.focus(), 100);
    }
  }, []);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Shell>
      <TopBar
        title="Chat with Mica"
        subtitle="Your autonomous AI social media agent"
        actions={
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#118849] mica-pulse" />
            <span className="text-xs font-semibold hidden sm:inline" style={{ color: "#118849" }}>Active</span>
          </div>
        }
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-4 py-8">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 mica-glow"
                style={{ background: "rgba(17,136,73,0.15)", border: "1px solid rgba(17,136,73,0.3)" }}>
                <Sparkles size={24} style={{ color: "#118849" }} />
              </div>
              <h2 className="text-white font-bold text-lg mb-1">Hi, I'm Mica</h2>
              <p className="text-center text-xs sm:text-sm max-w-sm" style={{ color: "#5e708d" }}>
                Your autonomous social media agent for Masakhe SMME Builder. I create viral content, manage campaigns, and schedule posts — zero friction.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-xl">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => { setInput(prompt); textareaRef.current?.focus(); }}
                    className="text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm transition-all hover:border-[#118849]/40"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      color: "rgba(255,255,255,0.7)",
                    }}>
                    <Zap size={11} className="inline mr-1.5" style={{ color: "#118849" }} />
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-3">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t px-3 lg:px-4 py-3" style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(13,31,53,0.9)" }}>
          <form onSubmit={handleSubmit} className="flex gap-2 items-end">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Tell Mica what to create..."
              rows={1}
              disabled={isLoading}
              className="flex-1 resize-none px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "white",
                maxHeight: "100px",
                fontFamily: "'Open Sans', sans-serif",
              }}
              onInput={(e) => {
                const t = e.target as HTMLTextAreaElement;
                t.style.height = "auto";
                t.style.height = Math.min(t.scrollHeight, 100) + "px";
              }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0 transition-all disabled:opacity-40"
              style={{ background: "#118849", color: "white" }}>
              {isLoading ? <RefreshCw size={15} className="animate-spin" /> : <Send size={15} />}
            </button>
          </form>
          <p className="text-xs mt-1.5 text-center hidden sm:block" style={{ color: "#5e708d" }}>
            Organic posts auto-publish · Paid ads need approval · Enter to send
          </p>
        </div>
      </div>
    </Shell>
  );
}
