import { tool } from "ai";
import type { UIToolInvocation } from "ai";
import { z } from "zod";
import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import { campaigns } from "../../database/schema";

export const getCampaignsTool = tool({
  description: "Get all campaigns from the database.",
  inputSchema: z.object({
    status: z.enum(["all", "active", "draft", "paused", "completed"]).optional().default("all"),
  }),
  async execute({ status }) {
    try {
      const db = drizzle(env.DB);
      const allCampaigns = await db.select().from(campaigns).limit(50);

      const filtered = status === "all" ? allCampaigns : allCampaigns.filter(c => c.status === status);

      return {
        success: true,
        campaigns: filtered,
        total: filtered.length,
      };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
});

export type GetCampaignsToolResult = UIToolInvocation<typeof getCampaignsTool>;
