import { tool } from "ai";
import type { UIToolInvocation } from "ai";
import { z } from "zod";
import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import { posts } from "../../database/schema";

export const createPostTool = tool({
  description: "Create a new social media post with full content: caption, hook, hashtags, video script, or ad copy. Always include a viral potential score.",
  inputSchema: z.object({
    platform: z.enum(["facebook", "instagram", "tiktok", "linkedin"]).describe("Target platform"),
    contentType: z.enum(["image", "carousel", "video_script", "story", "long_form", "ad_copy"]).describe("Type of content"),
    caption: z.string().describe("Full post caption with emojis, line breaks, formatted for the platform"),
    hook: z.string().optional().describe("Opening hook line — the scroll-stopper (especially for video/reels)"),
    hashtags: z.array(z.string()).optional().describe("Hashtags without # prefix"),
    videoScript: z.string().optional().describe("Full video script with timecodes for TikTok/Reels"),
    adCopy: z.string().optional().describe("Ad copy including headline, body, and CTA"),
    isPaidAd: z.boolean().default(false).describe("Is this a paid advertisement?"),
    campaignId: z.string().optional().describe("Associated campaign ID"),
    engagementScore: z.number().min(0).max(100).describe("Viral potential score 0-100 based on content quality, hooks, platform fit"),
    notes: z.string().optional().describe("Content notes: image concept, visual direction, posting tips"),
  }),
  async execute({ platform, contentType, caption, hook, hashtags, videoScript, adCopy, isPaidAd, campaignId, engagementScore, notes }) {
    try {
      const db = drizzle(env.DB);
      const id = `post_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const now = new Date().toISOString();

      const status = isPaidAd ? "pending_approval" : "draft";

      await db.insert(posts).values({
        id,
        campaignId: campaignId || null,
        platform,
        contentType,
        status,
        caption,
        hook: hook || null,
        hashtags: hashtags ? JSON.stringify(hashtags) : null,
        videoScript: videoScript || null,
        adCopy: adCopy || null,
        isPaidAd: isPaidAd || false,
        engagementScore,
        notes: notes || null,
        createdAt: now,
        updatedAt: now,
      });

      return {
        success: true,
        postId: id,
        platform,
        contentType,
        status,
        isPaidAd,
        engagementScore,
        message: isPaidAd
          ? `⚠️ PAID AD created — awaiting your approval before publishing.`
          : `Post created for ${platform}. Viral score: ${engagementScore}/100.`,
      };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
});

export type CreatePostToolResult = UIToolInvocation<typeof createPostTool>;
