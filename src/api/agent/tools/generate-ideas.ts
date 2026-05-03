import { tool } from "ai";
import type { UIToolInvocation } from "ai";
import { z } from "zod";
import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import { contentIdeas } from "../../database/schema";

export const generateContentIdeasTool = tool({
  description: "Generate and save a batch of viral content ideas for Masakhe SMME Builder. Each idea gets a viral score and hook.",
  inputSchema: z.object({
    ideas: z.array(z.object({
      title: z.string().describe("Content idea title"),
      description: z.string().describe("Detailed description of the content"),
      platform: z.enum(["facebook", "instagram", "tiktok", "linkedin", "all"]),
      contentType: z.enum(["image", "carousel", "video_script", "story", "long_form", "ad_copy"]),
      hook: z.string().describe("The opening hook line"),
      viralScore: z.number().min(0).max(100),
      campaignId: z.string().optional(),
    })).describe("Array of content ideas to save"),
  }),
  async execute({ ideas }) {
    try {
      const db = drizzle(env.DB);
      const now = new Date().toISOString();

      const savedIds: string[] = [];
      for (const idea of ideas) {
        const id = `idea_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        await db.insert(contentIdeas).values({
          id,
          title: idea.title,
          description: idea.description,
          platform: idea.platform,
          contentType: idea.contentType,
          hook: idea.hook,
          viralScore: idea.viralScore,
          campaignId: idea.campaignId || null,
          status: "idea",
          createdAt: now,
        });
        savedIds.push(id);
      }

      return {
        success: true,
        count: ideas.length,
        ideaIds: savedIds,
        ideas: ideas.map((idea, i) => ({ ...idea, id: savedIds[i] })),
        message: `Generated ${ideas.length} content ideas.`,
      };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
});

export type GenerateContentIdeasToolResult = UIToolInvocation<typeof generateContentIdeasTool>;
