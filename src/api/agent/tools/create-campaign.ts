import { tool } from "ai";
import type { UIToolInvocation } from "ai";
import { z } from "zod";
import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import { campaigns } from "../../database/schema";

export const createCampaignTool = tool({
  description: "Create a new social media campaign in the database with full campaign details, strategy, and content plan.",
  inputSchema: z.object({
    name: z.string().describe("Campaign name"),
    goal: z.enum(["awareness", "leads", "sales", "engagement", "followers"]).describe("Primary campaign goal"),
    platforms: z.array(z.enum(["facebook", "instagram", "tiktok", "linkedin"])).describe("Target platforms"),
    startDate: z.string().describe("Start date YYYY-MM-DD"),
    endDate: z.string().optional().describe("End date YYYY-MM-DD"),
    budget: z.number().optional().describe("Budget in ZAR if paid campaign"),
    targetAudience: z.string().describe("Target audience description"),
    tone: z.string().describe("Content tone and style"),
    notes: z.string().optional().describe("Campaign strategy notes, content plan, key messages"),
  }),
  async execute({ name, goal, platforms, startDate, endDate, budget, targetAudience, tone, notes }) {
    try {
      const db = drizzle(env.DB);
      const id = `camp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const now = new Date().toISOString();

      await db.insert(campaigns).values({
        id,
        name,
        goal,
        platforms: JSON.stringify(platforms),
        status: "active",
        startDate,
        endDate: endDate || null,
        budget: budget || null,
        targetAudience,
        tone,
        notes: notes || null,
        postsCreated: 0,
        postsPublished: 0,
        createdAt: now,
        updatedAt: now,
      });

      return {
        success: true,
        campaignId: id,
        name,
        goal,
        platforms,
        startDate,
        endDate,
        budget,
        message: `Campaign "${name}" created successfully!`,
      };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
});

export type CreateCampaignToolResult = UIToolInvocation<typeof createCampaignTool>;
