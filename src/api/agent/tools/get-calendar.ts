import { tool } from "ai";
import type { UIToolInvocation } from "ai";
import { z } from "zod";
import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import { posts, schedules } from "../../database/schema";

export const getCalendarTool = tool({
  description: "Get the current content calendar — all scheduled and published posts.",
  inputSchema: z.object({
    limit: z.number().optional().default(20).describe("Max number of items to return"),
  }),
  async execute({ limit }) {
    try {
      const db = drizzle(env.DB);
      const allPosts = await db.select().from(posts).limit(limit || 20);
      const allSchedules = await db.select().from(schedules).limit(limit || 20);

      return {
        success: true,
        posts: allPosts,
        schedules: allSchedules,
        totalPosts: allPosts.length,
        scheduled: allPosts.filter(p => p.status === "scheduled").length,
        published: allPosts.filter(p => p.status === "published").length,
        drafts: allPosts.filter(p => p.status === "draft").length,
        pendingApproval: allPosts.filter(p => p.status === "pending_approval").length,
      };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
});

export type GetCalendarToolResult = UIToolInvocation<typeof getCalendarTool>;
